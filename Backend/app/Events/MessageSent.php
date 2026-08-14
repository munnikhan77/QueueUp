<?php

namespace App\Events;

use App\Models\Message;
use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

// Broadcasts synchronously (no queue worker required) so chat messages
// arrive instantly for the other participant.
class MessageSent implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(public Message $message)
    {
        $this->message->loadMissing('user.profile');
    }

    /**
     * @return array<int, Channel>
     */
    public function broadcastOn(): array
    {
        return [
            new PrivateChannel("conversation.{$this->message->conversation_id}"),
        ];
    }

    public function broadcastAs(): string
    {
        return 'message.sent';
    }

    public function broadcastWith(): array
    {
        $sender = $this->message->user;
        $profile = $sender->profile;

        return [
            'id'              => $this->message->id,
            'conversation_id' => $this->message->conversation_id,
            'body'            => $this->message->body,
            'created_at'      => $this->message->created_at->toIso8601String(),
            'user'            => [
                'id'      => $sender->id,
                'name'    => $profile->gamer_tag ?? $sender->username,
                'initial' => strtoupper(substr($profile->gamer_tag ?? $sender->username, 0, 1)),
                'color'   => $profile->avatar_color ?? '#7c3aed',
            ],
        ];
    }
}
