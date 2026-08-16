<?php

namespace App\Notifications;

use Illuminate\Notifications\Notification;

/**
 * Shared plumbing for every in-app notification: persisted to the
 * `notifications` table and pushed live over the recipient's private
 * `App.Models.User.{id}` channel (already authorized in channels.php).
 * Not queued — sent synchronously like the rest of the app's broadcasts
 * (see App\Events\CommentPosted) since no queue worker runs in dev.
 */
abstract class AppNotification extends Notification
{
    public function via($notifiable): array
    {
        return ['database', 'broadcast'];
    }

    public function broadcastAs(): string
    {
        return 'notification.created';
    }

    public function broadcastWith(): array
    {
        return array_merge($this->toArray(null), [
            'id'         => $this->id,
            'read_at'    => null,
            'created_at' => now()->toIso8601String(),
        ]);
    }

    abstract public function toArray($notifiable): array;
}
