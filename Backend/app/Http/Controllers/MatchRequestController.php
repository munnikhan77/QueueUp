<?php

namespace App\Http\Controllers;

use App\Models\MatchRequest;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class MatchRequestController extends Controller
{
    /**
     * List open match requests for users.
     */
    public function index(Request $request): JsonResponse
    {
        $query = MatchRequest::with(['user.profile'])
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
     * Store a new match request / scrim challenge.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'game'        => 'required|string|max:255',
            'game_mode'   => 'required|string|max:255',
            'role_needed' => 'required|string|max:255',
            'message'     => 'nullable|string',
            'mic_required'=> 'nullable|boolean',
            'region'      => 'nullable|string|max:255',
        ]);

        $match = MatchRequest::create([
            'user_id'      => $request->user()->id,
            'game'         => $validated['game'],
            'game_mode'    => $validated['game_mode'],
            'role_needed'  => $validated['role_needed'],
            'message'      => $validated['message'] ?? null,
            'mic_required' => $validated['mic_required'] ?? false,
            'region'       => $validated['region'] ?? 'NA',
            'status'       => 'open',
        ]);

        return response()->json([
            'message' => 'Match request created successfully',
            'match'   => $match->load('user.profile'),
        ], 201);
    }

    /**
     * Join / accept a match request.
     */
    public function join(Request $request, int $id): JsonResponse
    {
        $match = MatchRequest::findOrFail($id);

        if ($match->status !== 'open') {
            return response()->json(['message' => 'This match is no longer open.'], 422);
        }

        if ($match->user_id === $request->user()->id) {
            return response()->json(['message' => 'You cannot join your own match request.'], 422);
        }

        $match->update(['status' => 'filled']);

        return response()->json([
            'message' => 'You have joined the match request!',
            'match'   => $match->load('user.profile'),
        ]);
    }
}
