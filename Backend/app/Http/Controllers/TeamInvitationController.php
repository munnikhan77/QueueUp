<?php

namespace App\Http\Controllers;

use App\Models\TeamInvitation;
use App\Notifications\TeamInvitationReceived;
use App\Notifications\TeamInvitationResponded;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class TeamInvitationController extends Controller
{
    /**
     * Display a listing of invitations.
     */
    public function index(Request $request): JsonResponse
    {
        $userId = $request->user()->id;

        // Fetch received invitations
        $received = TeamInvitation::with('sender.profile')
            ->where('recipient_id', $userId)
            ->where('status', 'pending')
            ->orderBy('created_at', 'desc')
            ->get();

        // Fetch sent invitations
        $sent = TeamInvitation::with('recipient.profile')
            ->where('sender_id', $userId)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'received' => $received,
            'sent' => $sent,
        ]);
    }

    /**
     * Store a newly created team invitation.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'recipientId'  => 'required|exists:users,id',
            'game'         => 'required|string',
            'roleNeeded'   => 'required|string',
            'gameMode'     => 'required|string',
            'message'      => 'nullable|string',
            'micRequired'  => 'boolean',
        ]);

        if ($request->user()->id == $validated['recipientId']) {
            return response()->json(['message' => 'You cannot invite yourself.'], 422);
        }

        $invitation = TeamInvitation::create([
            'sender_id'    => $request->user()->id,
            'recipient_id' => $validated['recipientId'],
            'game'         => $validated['game'],
            'role_needed'  => $validated['roleNeeded'],
            'game_mode'    => $validated['gameMode'],
            'message'      => $validated['message'] ?? null,
            'mic_required' => $validated['micRequired'] ?? false,
            'status'       => 'pending',
        ]);

        $invitation->recipient->notify(new TeamInvitationReceived($invitation));

        return response()->json([
            'message' => 'Team invitation sent successfully!',
            'invitation' => $invitation,
        ], 201);
    }

    /**
     * Update the specified invitation (accept/decline).
     */
    public function update(Request $request, TeamInvitation $teamInvitation): JsonResponse
    {
        // Only recipient can accept/decline
        if ($teamInvitation->recipient_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $validated = $request->validate([
            'status' => 'required|in:accepted,declined',
        ]);

        $teamInvitation->update(['status' => $validated['status']]);

        $teamInvitation->sender->notify(new TeamInvitationResponded($teamInvitation));

        return response()->json([
            'message' => 'Invitation updated.',
            'invitation' => $teamInvitation,
        ]);
    }

    public function destroy(TeamInvitation $teamInvitation)
    {
        if ($teamInvitation->sender_id !== request()->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $teamInvitation->delete();
        return response()->json(['message' => 'Invitation canceled.']);
    }
}
