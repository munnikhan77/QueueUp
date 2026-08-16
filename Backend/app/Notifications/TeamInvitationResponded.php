<?php

namespace App\Notifications;

use App\Models\TeamInvitation;

class TeamInvitationResponded extends AppNotification
{
    public function __construct(public TeamInvitation $invitation)
    {
        $this->invitation->loadMissing('recipient.profile');
    }

    public function toArray($notifiable): array
    {
        $recipient = $this->invitation->recipient;
        $recipientName = $recipient->profile->gamer_tag ?? $recipient->username;
        $verb = $this->invitation->status === 'accepted' ? 'accepted' : 'declined';

        return [
            'type'  => 'team_invitation_response',
            'title' => 'Invitation ' . $verb,
            'body'  => "{$recipientName} {$verb} your team invitation for {$this->invitation->game}",
            'data'  => [
                'invitation_id' => $this->invitation->id,
                'recipient_id'  => $recipient->id,
                'recipient_name'=> $recipientName,
                'status'        => $this->invitation->status,
                'game'          => $this->invitation->game,
            ],
        ];
    }
}
