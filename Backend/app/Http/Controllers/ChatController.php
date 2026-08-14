<?php

namespace App\Http\Controllers;

use App\Events\MessageSent;
use App\Models\Conversation;
use App\Models\Message;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ChatController extends Controller
{
    /**
     * List the authenticated user's conversations, newest activity first.
     */
    public function index(Request $request): JsonResponse
    {
        $userId = $request->user()->id;

        $conversations = Conversation::whereHas('participants', fn ($q) => $q->where('users.id', $userId))
            ->with(['participants.profile', 'latestMessage'])
            ->orderByDesc('last_message_at')
            ->get();

        return response()->json($conversations->map(fn ($c) => $this->formatConversation($c, $userId)));
    }

    /**
     * Find or create a 1:1 conversation with another user.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'user_id' => 'required|integer|exists:users,id',
        ]);

        $userId = $request->user()->id;
        $otherUserId = (int) $validated['user_id'];

        if ($otherUserId === $userId) {
            return response()->json(['message' => 'You cannot start a conversation with yourself.'], 422);
        }

        $conversation = Conversation::whereHas('participants', fn ($q) => $q->where('users.id', $userId))
            ->whereHas('participants', fn ($q) => $q->where('users.id', $otherUserId))
            ->withCount('participants')
            ->having('participants_count', 2)
            ->first();

        if (!$conversation) {
            $conversation = Conversation::create();
            $conversation->participants()->attach([$userId, $otherUserId]);
        }

        $conversation->load(['participants.profile', 'latestMessage']);

        return response()->json($this->formatConversation($conversation, $userId), 201);
    }

    /**
     * Full message history for a conversation.
     */
    public function messages(Request $request, int $conversationId): JsonResponse
    {
        $conversation = Conversation::findOrFail($conversationId);
        $this->authorizeParticipant($conversation, $request->user()->id);

        $messages = $conversation->messages()
            ->with('user.profile')
            ->get()
            ->map(fn (Message $m) => $this->formatMessage($m));

        return response()->json($messages);
    }

    /**
     * Send a message and broadcast it live to the other participant(s).
     */
    public function sendMessage(Request $request, int $conversationId): JsonResponse
    {
        $conversation = Conversation::findOrFail($conversationId);
        $this->authorizeParticipant($conversation, $request->user()->id);

        $validated = $request->validate([
            'body' => 'required|string|max:2000',
        ]);

        $message = Message::create([
            'conversation_id' => $conversation->id,
            'user_id'         => $request->user()->id,
            'body'            => $validated['body'],
        ]);

        $conversation->update(['last_message_at' => now()]);

        // Sending a message also marks the sender's own copy as read up to it.
        $conversation->participants()->updateExistingPivot($request->user()->id, ['last_read_message_id' => $message->id]);

        $message->load('user.profile');

        broadcast(new MessageSent($message))->toOthers();

        return response()->json($this->formatMessage($message), 201);
    }

    /**
     * Mark a conversation as read up to now for the authenticated user.
     */
    public function markRead(Request $request, int $conversationId): JsonResponse
    {
        $conversation = Conversation::findOrFail($conversationId);
        $this->authorizeParticipant($conversation, $request->user()->id);

        $latestMessageId = $conversation->messages()->max('id');
        if ($latestMessageId) {
            $conversation->participants()->updateExistingPivot($request->user()->id, ['last_read_message_id' => $latestMessageId]);
        }

        return response()->json(['message' => 'Marked as read.']);
    }

    private function authorizeParticipant(Conversation $conversation, int $userId): void
    {
        abort_unless(
            $conversation->participants()->where('users.id', $userId)->exists(),
            403,
            'You are not part of this conversation.'
        );
    }

    private function formatConversation(Conversation $conversation, int $userId): array
    {
        $other = $conversation->participants->firstWhere('id', '!=', $userId);
        $myPivot = $conversation->participants->firstWhere('id', $userId)?->pivot;
        $lastReadMessageId = $myPivot?->last_read_message_id;

        $unreadCount = $conversation->messages()
            ->where('user_id', '!=', $userId)
            ->when($lastReadMessageId, fn ($q) => $q->where('id', '>', $lastReadMessageId))
            ->count();

        return [
            'id'              => $conversation->id,
            'other_user'      => $other ? [
                'id'      => $other->id,
                'name'    => $other->profile?->gamer_tag ?? $other->username,
                'initial' => strtoupper(substr($other->profile?->gamer_tag ?? $other->username, 0, 1)),
                'color'   => $other->profile?->avatar_color ?? '#7c3aed',
            ] : null,
            'last_message'    => $conversation->latestMessage?->body,
            'last_message_at' => $conversation->last_message_at?->toIso8601String(),
            'unread_count'    => $unreadCount,
        ];
    }

    private function formatMessage(Message $message): array
    {
        $sender = $message->user;
        $profile = $sender->profile;

        return [
            'id'              => $message->id,
            'conversation_id' => $message->conversation_id,
            'body'            => $message->body,
            'created_at'      => $message->created_at->toIso8601String(),
            'user'            => [
                'id'      => $sender->id,
                'name'    => $profile?->gamer_tag ?? $sender->username,
                'initial' => strtoupper(substr($profile?->gamer_tag ?? $sender->username, 0, 1)),
                'color'   => $profile?->avatar_color ?? '#7c3aed',
            ],
        ];
    }
}
