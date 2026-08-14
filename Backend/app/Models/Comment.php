<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Comment extends Model
{
    use HasFactory;

    protected $fillable = [
        'match_request_id', 'user_id', 'reply_to_comment_id',
        'body', 'is_deleted', 'edited_at',
    ];

    protected $casts = [
        'is_deleted' => 'boolean',
        'edited_at'  => 'datetime',
    ];

    public function matchRequest()
    {
        return $this->belongsTo(MatchRequest::class);
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function replyTo()
    {
        return $this->belongsTo(Comment::class, 'reply_to_comment_id');
    }

    public function likes()
    {
        return $this->belongsToMany(User::class, 'comment_likes')->withTimestamps();
    }

    public function toApiArray(?int $viewerId): array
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

        return [
            'id'                   => $this->id,
            'match_request_id'     => $this->match_request_id,
            'body'                 => $this->is_deleted ? null : $this->body,
            'is_deleted'           => (bool) $this->is_deleted,
            'edited_at'            => $this->edited_at?->toIso8601String(),
            'created_at'           => $this->created_at->toIso8601String(),
            'reply_to'             => $replyTo,
            // like_count comes from withCount('likes'); liked_by_me relies on
            // the controller eager-loading 'likes' pre-filtered to the viewer
            // (see CommentController) so this never triggers a per-row query.
            'like_count'           => $this->likes_count ?? 0,
            'liked_by_me'          => $viewerId !== null && $this->relationLoaded('likes') && $this->likes->isNotEmpty(),
            'is_mine'              => $viewerId !== null && $this->user_id === $viewerId,
            'user'                 => [
                'id'      => $sender->id,
                'name'    => $profile->gamer_tag ?? $sender->username,
                'initial' => strtoupper(substr($profile->gamer_tag ?? $sender->username, 0, 1)),
                'color'   => $profile->avatar_color ?? '#7c3aed',
            ],
        ];
    }
}
