<?php

namespace App\Notifications;

use App\Models\Comment;
use App\Models\User;

class CommentLikedNotification extends AppNotification
{
    public function __construct(public Comment $comment, public User $liker)
    {
        $this->liker->loadMissing('profile');
    }

    public function toArray($notifiable): array
    {
        $likerName = $this->liker->profile->gamer_tag ?? $this->liker->username;

        return [
            'type'  => 'comment_liked',
            'title' => 'Someone liked your comment',
            'body'  => "{$likerName} liked your comment",
            'data'  => [
                'match_request_id' => $this->comment->match_request_id,
                'comment_id'        => $this->comment->id,
                'liker_id'          => $this->liker->id,
                'liker_name'        => $likerName,
            ],
        ];
    }
}
