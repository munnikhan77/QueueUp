<?php

namespace App\Http\Controllers;

use App\Models\MatchRequest;
use App\Notifications\MatchRequestJoined;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class MatchRequestController extends Controller
{
    /**
     * List open match requests for users.
     */
    public function index(Request $request): JsonResponse
    {
        $query = MatchRequest::with(['user.profile', 'members.profile'])->withCount('comments')
            ->where('status', 'open');

        if ($request->filled('game') && $request->game !== 'All Games') {
            $query->where('game', $request->game);
        }

        if ($request->filled('region')) {
            $query->where('region', 'like', "%{$request->region}%");
        }

        $matches = $query->latest()->get();

        return response()->json($matches);
    }

    /**
     * Store a new match request / LFG post.
     * After saving, calls the Discord bot to create a temp voice channel.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'game'         => 'required|string|max:255',
            'game_mode'    => 'required|string|max:255',
            'role_needed'  => 'required|string|max:255',
            'message'      => 'nullable|string',
            'mic_required' => 'nullable|boolean',
            'region'       => 'nullable|string|max:255',
            'platform'     => 'nullable|string|max:255',
            'rank'         => 'nullable|string|max:255',
            'skill_level'  => 'nullable|string|max:255',
        ]);

        $match = MatchRequest::create([
            'user_id'      => $request->user()->id,
            'game'         => $validated['game'],
            'game_mode'    => $validated['game_mode'],
            'role_needed'  => $validated['role_needed'],
            'message'      => $validated['message'] ?? null,
            'mic_required' => $validated['mic_required'] ?? false,
            'region'       => $validated['region'] ?? 'NA',
            'platform'     => $validated['platform'] ?? null,
            'rank'         => $validated['rank'] ?? null,
            'skill_level'  => $validated['skill_level'] ?? null,
            'status'       => 'open',
            'max_players'  => 3,
        ]);

        // Host is automatically the first member of their own squad.
        $match->members()->attach($request->user()->id, [
            'is_host'   => true,
            'joined_at' => now(),
        ]);

        // ── Call Discord bot to create a temp voice channel ────────────────
        $this->createDiscordChannel($match);

        return response()->json([
            'message' => 'Match request created successfully',
            'match'   => $match->load(['user.profile', 'members.profile'])->loadCount('comments'),
        ], 201);
    }

    /**
     * Join a match request's squad. Adds the user to the roster and marks
     * the squad 'filled' once it reaches capacity.
     */
    public function join(Request $request, int $id): JsonResponse
    {
        $match = MatchRequest::with(['user.profile', 'members.profile'])->withCount('comments')->findOrFail($id);
        $user = $request->user();

        if ($match->status !== 'open') {
            return response()->json(['message' => 'This squad is already full.'], 422);
        }

        if ($match->members->contains('id', $user->id)) {
            return response()->json([
                'message' => 'You have already joined this squad.',
                'match'   => $match,
            ]);
        }

        if ($match->members->count() >= $match->max_players) {
            $match->update(['status' => 'filled']);
            return response()->json(['message' => 'This squad is already full.'], 422);
        }

        $match->members()->attach($user->id, [
            'is_host'   => false,
            'joined_at' => now(),
        ]);

        if ($match->user_id !== $user->id) {
            $match->user->notify(new MatchRequestJoined($match, $user));
        }

        $match->refresh()->load(['user.profile', 'members.profile'])->loadCount('comments');

        if ($match->members->count() >= $match->max_players) {
            $match->update(['status' => 'filled']);
        }

        return response()->json([
            'message' => 'You joined the squad!',
            'match'   => $match,
        ]);
    }

    /**
     * Leave a match request's squad. The host cannot leave their own squad
     * (they should delete the post instead).
     */
    public function leave(Request $request, int $id): JsonResponse
    {
        $match = MatchRequest::with(['user.profile', 'members.profile'])->withCount('comments')->findOrFail($id);
        $user = $request->user();

        if ($match->user_id === $user->id) {
            return response()->json(['message' => 'The host cannot leave their own squad.'], 422);
        }

        if (!$match->members->contains('id', $user->id)) {
            return response()->json(['message' => 'You are not part of this squad.'], 422);
        }

        $match->members()->detach($user->id);

        if ($match->status === 'filled') {
            $match->update(['status' => 'open']);
        }

        $match->refresh()->load(['user.profile', 'members.profile'])->loadCount('comments');

        return response()->json([
            'message' => 'You left the squad.',
            'match'   => $match,
        ]);
    }

    /**
     * Call the Discord bot HTTP webhook to create a temporary voice channel.
     * Stores the returned channel_id and invite_url on the match request.
     */
    private function createDiscordChannel(MatchRequest $match): void
    {
        $botUrl    = config('services.discord_bot.url', 'http://localhost:3001');
        $secret    = config('services.discord_bot.secret', '');
        $gameName  = preg_replace('/[^a-zA-Z0-9\-]/', '', str_replace(' ', '-', $match->game));
        $chanName  = "LFG-{$gameName}-{$match->id}";

        try {
            $response = Http::timeout(8)
                ->withHeaders(['X-Bot-Secret' => $secret])
                ->post("{$botUrl}/create-channel", [
                    'match_request_id' => $match->id,
                    'channel_name'     => $chanName,
                ]);

            if ($response->successful()) {
                $data = $response->json();

                $match->update([
                    'discord_channel_id' => $data['channel_id'] ?? null,
                    'discord_invite_url' => $data['invite_url'] ?? null,
                ]);

                Log::info("[QueueUp] Discord channel created for match #{$match->id}: {$data['invite_url']}");
            } else {
                Log::warning("[QueueUp] Discord bot returned {$response->status()} for match #{$match->id}");
            }
        } catch (\Throwable $e) {
            // Never block the LFG post from being created just because the bot is down
            Log::error("[QueueUp] Discord bot unreachable: " . $e->getMessage());
        }
    }
}
