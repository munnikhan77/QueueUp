<?php

namespace App\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

class CommentLiked implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(
        public int $matchRequestId,
        public int $commentId,
        public int $likeCount,
    ) {}

    /**
     * @return array<int, Channel>
     */
    public function broadcastOn(): array
    {
        return [
            new PrivateChannel("match-request.{$this->matchRequestId}"),
        ];
    }

    public function broadcastAs(): string
    {
        return 'comment.liked';
    }

    public function broadcastWith(): array
    {
        return [
            'match_request_id' => $this->matchRequestId,
            'comment_id'       => $this->commentId,
            'like_count'       => $this->likeCount,
        ];
    }
}
