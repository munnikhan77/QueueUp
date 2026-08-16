<?php

namespace App\Notifications;

use App\Models\MatchRequest;
use App\Models\User;

class MatchRequestJoined extends AppNotification
{
    public function __construct(public MatchRequest $matchRequest, public User $joiner)
    {
        $this->joiner->loadMissing('profile');
    }

    public function toArray($notifiable): array
    {
        $joinerName = $this->joiner->profile->gamer_tag ?? $this->joiner->username;

        return [
            'type'  => 'match_request_joined',
            'title' => 'New squad member',
            'body'  => "{$joinerName} joined your squad for {$this->matchRequest->game}",
            'data'  => [
                'match_request_id' => $this->matchRequest->id,
                'joiner_id'         => $this->joiner->id,
                'joiner_name'       => $joinerName,
                'game'              => $this->matchRequest->game,
            ],
        ];
    }
}
