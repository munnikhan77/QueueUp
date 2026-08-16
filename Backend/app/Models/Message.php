<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Message extends Model
{
    use HasFactory;

    protected $fillable = [
        'conversation_id', 'user_id', 'body',
        'reply_to_message_id', 'forwarded_from_message_id', 'is_deleted',
    ];

    protected $casts = [
        'is_deleted' => 'boolean',
    ];

    public function conversation()
    {
        return $this->belongsTo(Conversation::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function replyTo()
    {
        return $this->belongsTo(Message::class, 'reply_to_message_id');
    }

    public function forwardedFrom()
    {
        return $this->belongsTo(Message::class, 'forwarded_from_message_id');
    }

    /**
     * Shared shape used by both the HTTP responses and the broadcast events,
     * so the two never drift apart as fields get added.
     */
    public function toChatArray(): array
    {
        $sender = $this->user;
        $profile = $sender->profile;

        $replyTo = null;
        if ($this->replyTo) {
            $replyUser = $this->replyTo->user;
            $replyProfile = $replyUser->profile;
            $replyTo = [
                'id'          => $this->replyTo->id,
                'body'        => $this->replyTo->is_deleted ? null : $this->replyTo->body,
                'is_deleted'  => $this->replyTo->is_deleted,
                'sender_name' => $replyProfile->gamer_tag ?? $replyUser->username,
            ];
        }

        $forwardedFrom = null;
        if ($this->forwardedFrom) {
            $origUser = $this->forwardedFrom->user;
            $origProfile = $origUser->profile;
            $forwardedFrom = [
                'sender_name' => $origProfile->gamer_tag ?? $origUser->username,
            ];
        }

        return [
            'id'                 => $this->id,
            'conversation_id'    => $this->conversation_id,
            'body'               => $this->is_deleted ? null : $this->body,
            'is_deleted'         => (bool) $this->is_deleted,
            'created_at'         => $this->created_at->toIso8601String(),
            'reply_to'           => $replyTo,
            'forwarded_from'     => $forwardedFrom,
            'user'               => [
                'id'      => $sender->id,
                'name'    => $profile->gamer_tag ?? $sender->username,
                'initial' => strtoupper(substr($profile->gamer_tag ?? $sender->username, 0, 1)),
                'color'   => $profile->avatar_color ?? '#7c3aed',
                'avatar'  => $sender->avatar,
            ],
        ];
    }
}
