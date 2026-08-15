<?php

namespace App\Http\Controllers;

use App\Events\CallAccepted;
use App\Events\CallEnded;
use App\Events\CallRinging;
use App\Events\CallSignal;
use App\Models\Call;
use App\Models\Conversation;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CallController extends Controller
{
    /**
     * Start a call — creates the call record (status: ringing) and rings
     * the other participant. The caller still has to set up local media
     * and send the SDP offer separately via signal().
     */
    public function store(Request $request, int $conversationId): JsonResponse
    {
        $conversation = Conversation::with('participants')->findOrFail($conversationId);
        $userId = $request->user()->id;
        $this->authorizeParticipant($conversation, $userId);

        $other = $conversation->participants->firstWhere('id', '!=', $userId);
        abort_unless($other, 422, 'This conversation has no one to call.');

        // A "ringing" call that's outlived the client's own ring timeout
        // (45s, see RING_TIMEOUT_MS in call.ts) is orphaned, not active —
        // the caller's tab closed, crashed, or lost network before it could
        // report the timeout via end(). Without this, an orphaned ringing
        // call blocks every future call attempt on the conversation forever.
        $ongoing = Call::where('conversation_id', $conversation->id)
            ->where(function ($query) {
                $query->where('status', 'ongoing')
                    ->orWhere(function ($query) {
                        $query->where('status', 'ringing')
                            ->where('created_at', '>=', now()->subSeconds(60));
                    });
            })
            ->exists();
        abort_if($ongoing, 422, 'There is already an active call in this conversation.');

        $call = Call::create([
            'conversation_id' => $conversation->id,
            'caller_id'       => $userId,
            'callee_id'       => $other->id,
            'status'          => 'ringing',
        ]);

        broadcast(new CallRinging($call))->toOthers();

        return response()->json($call->toApiArray(), 201);
    }

    /**
     * Relay WebRTC handshake data (SDP offer, or trickled ICE candidates)
     * to the other participant. Pure passthrough — no state change.
     */
    public function signal(Request $request, int $conversationId, int $callId): JsonResponse
    {
        $conversation = Conversation::findOrFail($conversationId);
        $userId = $request->user()->id;
        $this->authorizeParticipant($conversation, $userId);

        $call = Call::where('conversation_id', $conversation->id)->findOrFail($callId);
        abort_if(in_array($call->status, ['completed', 'missed', 'declined', 'cancelled']), 422, 'This call has ended.');

        $validated = $request->validate([
            'type'    => 'required|in:offer,candidate',
            'payload' => 'required|array',
        ]);

        broadcast(new CallSignal(
            $conversation->id,
            $call->id,
            $userId,
            $validated['type'],
            $validated['payload'],
        ))->toOthers();

        return response()->json(['message' => 'ok']);
    }

    /**
     * The callee accepts — moves the call to ongoing and relays their SDP
     * answer back to the caller in one round trip.
     */
    public function answer(Request $request, int $conversationId, int $callId): JsonResponse
    {
        $conversation = Conversation::findOrFail($conversationId);
        $userId = $request->user()->id;
        $this->authorizeParticipant($conversation, $userId);

        $call = Call::where('conversation_id', $conversation->id)->findOrFail($callId);
        abort_unless($call->callee_id === $userId, 403, 'Only the callee can answer this call.');
        abort_unless($call->status === 'ringing', 422, 'This call is no longer ringing.');

        $validated = $request->validate([
            'sdp' => 'required|array',
        ]);

        $call->update(['status' => 'ongoing', 'started_at' => now()]);

        broadcast(new CallAccepted($conversation->id, $call->id, $validated['sdp']))->toOthers();

        return response()->json($call->toApiArray());
    }

    /**
     * End a call — hangup (either side, mid-call or before answer), reject
     * (callee declines), or a client-detected timeout/busy signal.
     */
    public function end(Request $request, int $conversationId, int $callId): JsonResponse
    {
        $conversation = Conversation::findOrFail($conversationId);
        $userId = $request->user()->id;
        $this->authorizeParticipant($conversation, $userId);

        $call = Call::where('conversation_id', $conversation->id)->findOrFail($callId);

        // Already resolved (e.g. both sides hung up at once) — idempotent, no re-broadcast.
        if (in_array($call->status, ['completed', 'missed', 'declined', 'cancelled'])) {
            return response()->json($call->toApiArray());
        }

        $validated = $request->validate([
            'reason' => 'required|in:hangup,reject,cancelled,busy,timeout',
        ]);

        if ($call->status === 'ongoing') {
            $call->update(['status' => 'completed', 'ended_at' => now()]);
        } else {
            $status = match ($validated['reason']) {
                'reject' => 'declined',
                'cancelled' => 'cancelled',
                default => 'missed', // timeout, busy, or a hangup before anyone answered
            };
            $call->update(['status' => $status, 'ended_at' => now()]);
        }

        broadcast(new CallEnded($call))->toOthers();

        return response()->json($call->toApiArray());
    }

    private function authorizeParticipant(Conversation $conversation, int $userId): void
    {
        abort_unless(
            $conversation->participants()->where('users.id', $userId)->exists(),
            403,
            'You are not part of this conversation.'
        );
    }
}
