<?php

namespace App\Notifications;

use App\Models\Comment;
use Illuminate\Support\Str;

class CommentPostedNotification extends AppNotification
{
    public function __construct(public Comment $comment)
    {
        $this->comment->loadMissing('user.profile', 'matchRequest');
    }

    public function toArray($notifiable): array
    {
        $commenter = $this->comment->user;
        $commenterName = $commenter->profile->gamer_tag ?? $commenter->username;
        $snippet = Str::limit($this->comment->body, 80);

        return [
            'type'  => 'comment_posted',
            'title' => 'New comment on your post',
            'body'  => "{$commenterName} commented: \"{$snippet}\"",
            'data'  => [
                'match_request_id' => $this->comment->match_request_id,
                'comment_id'        => $this->comment->id,
                'commenter_id'      => $commenter->id,
                'commenter_name'    => $commenterName,
            ],
        ];
    }
}
