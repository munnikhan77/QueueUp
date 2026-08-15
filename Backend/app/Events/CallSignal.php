<?php

namespace App\Events;

use Illuminate\Broadcasting\Channel;
use Illuminate\Broadcasting\InteractsWithSockets;
use Illuminate\Broadcasting\PrivateChannel;
use Illuminate\Contracts\Broadcasting\ShouldBroadcastNow;
use Illuminate\Foundation\Events\Dispatchable;
use Illuminate\Queue\SerializesModels;

// A pure passthrough relay for WebRTC handshake data (SDP offer/answer,
// trickled ICE candidates). The server never inspects the payload — it's
// opaque WebRTC protocol data exchanged directly between the two browsers.
class CallSignal implements ShouldBroadcastNow
{
    use Dispatchable, InteractsWithSockets, SerializesModels;

    public function __construct(
        public int $conversationId,
        public int $callId,
        public int $fromUserId,
        public string $type, // 'offer' | 'answer' | 'candidate'
        public array $payload,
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
        return 'call.signal';
    }

    public function broadcastWith(): array
    {
        return [
            'call_id'       => $this->callId,
            'from_user_id'  => $this->fromUserId,
            'type'          => $this->type,
            'payload'       => $this->payload,
        ];
    }
}
