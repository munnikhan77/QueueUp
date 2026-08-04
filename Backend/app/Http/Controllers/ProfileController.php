<?php

namespace App\Http\Controllers;

use App\Models\PlayerProfile;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProfileController extends Controller
{
    /**
     * Get authenticated user's player profile.
     */
    public function show(Request $request): JsonResponse
    {
        $user = $request->user()->load('profile');

        return response()->json([
            'user'    => $user,
            'profile' => $user->profile,
        ]);
    }

    /**
     * Create or update authenticated user's player profile.
     */
    public function update(Request $request): JsonResponse
    {
        $user = $request->user();

        $validated = $request->validate([
            'gamerTag'       => 'nullable|string|max:255',
            'title'          => 'nullable|string|max:255',
            'bio'            => 'nullable|string',
            'primaryGame'    => 'nullable|string|max:255',
            'secondaryGame'  => 'nullable|string|max:255',
            'region'         => 'nullable|string|max:255',
            'rank'           => 'nullable|string|max:255',
            'rankColor'      => 'nullable|string|max:50',
            'primaryRole'    => 'nullable|string|max:255',
            'secondaryRole'  => 'nullable|string|max:255',
            'playstyleTags'  => 'nullable|array',
            'micRequired'    => 'nullable|boolean',
            'availableHours' => 'nullable|string|max:255',
            'discordTag'     => 'nullable|string|max:255',
            'riotId'         => 'nullable|string|max:255',
            'steamId'        => 'nullable|string|max:255',
            'avatarColor'    => 'nullable|string|max:50',
            'bannerGradient' => 'nullable|string|max:500',
            'status'         => 'nullable|in:Online,Looking for Squad,In Game,Offline',
        ]);

        // Map camelCase frontend fields to snake_case backend model columns
        $profileData = [
          'gamer_tag'       => $validated['gamerTag'] ?? $user->username,
          'title'          => $validated['title'] ?? null,
          'bio'            => $validated['bio'] ?? null,
          'primary_game'    => $validated['primaryGame'] ?? null,
          'secondary_game'  => $validated['secondaryGame'] ?? null,
          'region'         => $validated['region'] ?? null,
          'rank'           => $validated['rank'] ?? null,
          'rank_color'      => $validated['rankColor'] ?? null,
          'primary_role'    => $validated['primaryRole'] ?? null,
          'secondary_role'  => $validated['secondaryRole'] ?? null,
          'playstyle_tags'  => $validated['playstyleTags'] ?? [],
          'mic_required'    => $validated['micRequired'] ?? false,
          'available_hours' => $validated['availableHours'] ?? null,
          'discord_tag'     => $validated['discordTag'] ?? null,
          'riot_id'         => $validated['riotId'] ?? null,
          'steam_id'        => $validated['steamId'] ?? null,
          'avatar_color'    => $validated['avatarColor'] ?? '#7c3aed',
          'banner_gradient' => $validated['bannerGradient'] ?? null,
          'status'         => $validated['status'] ?? 'Looking for Squad',
        ];

        $profile = PlayerProfile::updateOrCreate(
            ['user_id' => $user->id],
            $profileData
        );

        return response()->json([
            'message' => 'Profile saved successfully',
            'profile' => $profile,
        ]);
    }

    /**
     * Get list of public player profiles for Find Teammates tab.
     */
    public function publicProfiles(Request $request): JsonResponse
    {
        $query = PlayerProfile::with('user')
            ->whereHas('user', function ($q) {
                $q->where('status', 'active');
            });

        if ($request->filled('game') && $request->game !== 'All Games') {
            $query->where('primary_game', $request->game);
        }

        if ($request->filled('search')) {
            $s = $request->search;
            $query->where(function ($q) use ($s) {
                $q->where('gamer_tag', 'like', "%{$s}%")
                  ->orWhere('primary_role', 'like', "%{$s}%")
                  ->orWhere('rank', 'like', "%{$s}%");
            });
        }

        $profiles = $query->latest()->take(20)->get();

        return response()->json($profiles);
    }
}
