<?php

namespace App\Notifications;

use App\Models\TeamInvitation;

class TeamInvitationReceived extends AppNotification
{
    public function __construct(public TeamInvitation $invitation)
    {
        $this->invitation->loadMissing('sender.profile');
    }

    public function toArray($notifiable): array
    {
        $sender = $this->invitation->sender;
        $senderName = $sender->profile->gamer_tag ?? $sender->username;

        return [
            'type'  => 'team_invitation',
            'title' => 'New team invitation',
            'body'  => "{$senderName} invited you to team up for {$this->invitation->game} ({$this->invitation->role_needed})",
            'data'  => [
                'invitation_id' => $this->invitation->id,
                'sender_id'     => $sender->id,
                'sender_name'   => $senderName,
                'game'          => $this->invitation->game,
            ],
        ];
    }
}
