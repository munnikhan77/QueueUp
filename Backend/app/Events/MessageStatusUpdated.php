<?php

namespace App\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

// Tells the sender's client that the other participant has delivered/read
// messages up to a given id, so tick marks update live without a refetch.
class MessageStatusUpdated implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(
        public int $conversationId,
        public int $userId,
        public int $upToMessageId,
        public string $status, // 'delivered' | 'read'
    ) {}

    /**
     * @return array<int, Channel>
     */
    public function broadcastOn(): array
    {
        return [
            new PrivateChannel("conversation.{$this->conversationId}"),
        ];
    }

    public function broadcastAs(): string
    {
        return 'message.status-updated';
    }

    public function broadcastWith(): array
    {
        return [
            'conversation_id'  => $this->conversationId,
            'user_id'          => $this->userId,
            'up_to_message_id' => $this->upToMessageId,
            'status'           => $this->status,
        ];
    }
}
