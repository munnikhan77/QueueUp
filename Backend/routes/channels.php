<?php

use App\Models\Conversation;
use App\Models\MatchRequest;
use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('App.Models.User.{id}', function ($user, $id) {
    return (int) $user->id === (int) $id;
});

// Only participants of a conversation may subscribe to its live message feed.
Broadcast::channel('conversation.{conversationId}', function ($user, $conversationId) {
    return Conversation::where('id', $conversationId)
        ->whereHas('participants', fn ($q) => $q->where('users.id', $user->id))
        ->exists();
});

// Match request comments are visible to any authenticated user (same as the
// match request itself), not just the host/squad members.
Broadcast::channel('match-request.{matchRequestId}', function ($user, $matchRequestId) {
    return MatchRequest::where('id', $matchRequestId)->exists();
});
