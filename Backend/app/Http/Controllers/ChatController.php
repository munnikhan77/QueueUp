<?php

namespace App\Http\Controllers;

use App\Events\MessageDeleted;
use App\Events\MessageSent;
use App\Events\MessageStatusUpdated;
use App\Events\UserTyping;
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

        $conversation = $this->findDirectConversation($userId, $otherUserId);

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
            ->with(['user.profile', 'replyTo.user.profile', 'forwardedFrom.user.profile'])
            ->get()
            ->map(fn (Message $m) => array_merge($m->toChatArray(), [
                'is_mine' => $m->user_id === $request->user()->id,
            ]));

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
            'body'                 => 'required|string|max:2000',
            'reply_to_message_id'  => 'nullable|integer|exists:messages,id',
        ]);

        if (!empty($validated['reply_to_message_id'])) {
            $replyTarget = Message::find($validated['reply_to_message_id']);
            abort_unless($replyTarget && $replyTarget->conversation_id === $conversation->id, 422, 'Invalid reply target.');
        }

        $message = Message::create([
            'conversation_id'      => $conversation->id,
            'user_id'              => $request->user()->id,
            'body'                 => $validated['body'],
            'reply_to_message_id'  => $validated['reply_to_message_id'] ?? null,
        ]);

        $conversation->update(['last_message_at' => now()]);

        // Sending a message also marks the sender's own copy as read/delivered up to it.
        $conversation->participants()->updateExistingPivot($request->user()->id, [
            'last_read_message_id'      => $message->id,
            'last_delivered_message_id' => $message->id,
        ]);

        $message->load(['user.profile', 'replyTo.user.profile', 'forwardedFrom.user.profile']);

        broadcast(new MessageSent($message))->toOthers();

        return response()->json(array_merge($message->toChatArray(), ['is_mine' => true]), 201);
    }

    /**
     * Delete ("unsend") a message. Only the original sender may do this.
     */
    public function deleteMessage(Request $request, int $conversationId, int $messageId): JsonResponse
    {
        $conversation = Conversation::findOrFail($conversationId);
        $this->authorizeParticipant($conversation, $request->user()->id);

        $message = Message::where('conversation_id', $conversation->id)->findOrFail($messageId);
        abort_unless($message->user_id === $request->user()->id, 403, 'You can only unsend your own messages.');

        $message->update(['is_deleted' => true]);

        broadcast(new MessageDeleted($conversation->id, $message->id))->toOthers();

        return response()->json(['message' => 'Message unsent.']);
    }

    /**
     * Forward a message into another conversation (existing or a new 1:1
     * with a given user).
     */
    public function forwardMessage(Request $request, int $conversationId, int $messageId): JsonResponse
    {
        $conversation = Conversation::findOrFail($conversationId);
        $this->authorizeParticipant($conversation, $request->user()->id);

        $source = Message::where('conversation_id', $conversation->id)->findOrFail($messageId);
        abort_if($source->is_deleted, 422, 'This message was unsent and cannot be forwarded.');

        $validated = $request->validate([
            'target_conversation_id' => 'nullable|integer|exists:conversations,id',
            'target_user_id'         => 'nullable|integer|exists:users,id',
        ]);
        abort_if(
            empty($validated['target_conversation_id']) && empty($validated['target_user_id']),
            422,
            'A target conversation or user is required.'
        );

        $userId = $request->user()->id;

        if (!empty($validated['target_conversation_id'])) {
            $target = Conversation::findOrFail($validated['target_conversation_id']);
            $this->authorizeParticipant($target, $userId);
        } else {
            $otherUserId = (int) $validated['target_user_id'];
            abort_if($otherUserId === $userId, 422, 'You cannot forward a message to yourself.');
            $target = $this->findDirectConversation($userId, $otherUserId);
            if (!$target) {
                $target = Conversation::create();
                $target->participants()->attach([$userId, $otherUserId]);
            }
        }

        // Always points at the original message, even if the source message
        // was itself a forward, so we never build a forward-of-a-forward chain.
        $originalId = $source->forwarded_from_message_id ?? $source->id;

        $forwarded = Message::create([
            'conversation_id'            => $target->id,
            'user_id'                    => $userId,
            'body'                       => $source->body,
            'forwarded_from_message_id'  => $originalId,
        ]);

        $target->update(['last_message_at' => now()]);
        $target->participants()->updateExistingPivot($userId, [
            'last_read_message_id'      => $forwarded->id,
            'last_delivered_message_id' => $forwarded->id,
        ]);

        $forwarded->load(['user.profile', 'replyTo.user.profile', 'forwardedFrom.user.profile']);

        broadcast(new MessageSent($forwarded))->toOthers();

        return response()->json([
            'message'         => array_merge($forwarded->toChatArray(), ['is_mine' => true]),
            'conversation_id' => $target->id,
        ], 201);
    }

    /**
     * Mark a conversation as read up to now for the authenticated user.
     */
    public function markRead(Request $request, int $conversationId): JsonResponse
    {
        $conversation = Conversation::findOrFail($conversationId);
        $this->authorizeParticipant($conversation, $request->user()->id);
        $userId = $request->user()->id;

        $latestMessageId = $conversation->messages()->max('id');
        if ($latestMessageId) {
            $conversation->participants()->updateExistingPivot($userId, [
                'last_read_message_id'      => $latestMessageId,
                'last_delivered_message_id' => $latestMessageId,
            ]);
            broadcast(new MessageStatusUpdated($conversation->id, $userId, $latestMessageId, 'read'))->toOthers();
        }

        return response()->json(['message' => 'Marked as read.']);
    }

    /**
     * Mark messages as delivered to the authenticated user's client, up to
     * a given message id (defaults to the latest in the conversation).
     */
    public function markDelivered(Request $request, int $conversationId): JsonResponse
    {
        $conversation = Conversation::findOrFail($conversationId);
        $this->authorizeParticipant($conversation, $request->user()->id);
        $userId = $request->user()->id;

        $validated = $request->validate([
            'message_id' => 'nullable|integer|exists:messages,id',
        ]);

        $upToId = $validated['message_id'] ?? $conversation->messages()->max('id');
        if (!$upToId) {
            return response()->json(['message' => 'Nothing to mark delivered.']);
        }

        $myPivot = $conversation->participants()->where('users.id', $userId)->first()?->pivot;
        if ($myPivot && (int) $myPivot->last_delivered_message_id >= $upToId) {
            return response()->json(['message' => 'Already up to date.']);
        }

        $conversation->participants()->updateExistingPivot($userId, ['last_delivered_message_id' => $upToId]);
        broadcast(new MessageStatusUpdated($conversation->id, $userId, $upToId, 'delivered'))->toOthers();

        return response()->json(['message' => 'Marked delivered.']);
    }

    /**
     * Relay a typing/stopped-typing signal to the other participant.
     */
    public function typing(Request $request, int $conversationId): JsonResponse
    {
        $conversation = Conversation::findOrFail($conversationId);
        $this->authorizeParticipant($conversation, $request->user()->id);

        $validated = $request->validate([
            'is_typing' => 'required|boolean',
        ]);

        broadcast(new UserTyping($conversation->id, $request->user()->id, $validated['is_typing']))->toOthers();

        return response()->json(['message' => 'ok']);
    }

    private function findDirectConversation(int $userId, int $otherUserId): ?Conversation
    {
        return Conversation::whereHas('participants', fn ($q) => $q->where('users.id', $userId))
            ->whereHas('participants', fn ($q) => $q->where('users.id', $otherUserId))
            ->withCount('participants')
            ->having('participants_count', 2)
            ->first();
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

        $otherPivot = $other?->pivot;

        return [
            'id'              => $conversation->id,
            'other_user'      => $other ? [
                'id'      => $other->id,
                'name'    => $other->profile?->gamer_tag ?? $other->username,
                'initial' => strtoupper(substr($other->profile?->gamer_tag ?? $other->username, 0, 1)),
                'color'   => $other->profile?->avatar_color ?? '#7c3aed',
                'avatar'  => $other->avatar,
            ] : null,
            'last_message'                    => $conversation->latestMessage?->is_deleted
                ? 'This message was unsent'
                : $conversation->latestMessage?->body,
            'last_message_at'                 => $conversation->last_message_at?->toIso8601String(),
            'unread_count'                    => $unreadCount,
            'other_last_read_message_id'      => $otherPivot?->last_read_message_id,
            'other_last_delivered_message_id' => $otherPivot?->last_delivered_message_id,
        ];
    }
}
