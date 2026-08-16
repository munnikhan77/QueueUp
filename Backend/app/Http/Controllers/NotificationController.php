<?php

namespace App\Http\Controllers;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class NotificationController extends Controller
{
    /**
     * Most recent notifications for the authenticated user, newest first.
     */
    public function index(Request $request): JsonResponse
    {
        $notifications = $request->user()
            ->notifications()
            ->latest()
            ->limit(50)
            ->get()
            ->map(fn (Model $n) => $this->toApiArray($n));

        return response()->json([
            'notifications' => $notifications,
            'unread_count'  => $request->user()->unreadNotifications()->count(),
        ]);
    }

    public function unreadCount(Request $request): JsonResponse
    {
        return response()->json([
            'unread_count' => $request->user()->unreadNotifications()->count(),
        ]);
    }

    public function markRead(Request $request, string $id): JsonResponse
    {
        $notification = $request->user()->notifications()->findOrFail($id);
        $notification->markAsRead();

        return response()->json($this->toApiArray($notification->fresh()));
    }

    public function markAllRead(Request $request): JsonResponse
    {
        $request->user()->unreadNotifications->markAsRead();

        return response()->json(['message' => 'All notifications marked as read.']);
    }

    /**
     * Current notification delivery preferences (Settings > Notifications tab).
     */
    public function preferences(Request $request): JsonResponse
    {
        return response()->json($this->preferencesArray($request->user()));
    }

    public function updatePreferences(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'notify_email_activity' => 'required|boolean',
            'notify_email_digest'   => 'required|boolean',
            'notify_push'           => 'required|boolean',
        ]);

        $user = $request->user();
        $user->update($validated);

        return response()->json($this->preferencesArray($user));
    }

    private function preferencesArray($user): array
    {
        return [
            'notify_email_activity' => (bool) $user->notify_email_activity,
            'notify_email_digest'   => (bool) $user->notify_email_digest,
            'notify_push'           => (bool) $user->notify_push,
        ];
    }

    private function toApiArray(Model $notification): array
    {
        $data = $notification->data;

        return [
            'id'         => $notification->id,
            'type'       => $data['type'] ?? null,
            'title'      => $data['title'] ?? null,
            'body'       => $data['body'] ?? null,
            'data'       => $data['data'] ?? [],
            'read_at'    => $notification->read_at?->toIso8601String(),
            'created_at' => $notification->created_at->toIso8601String(),
        ];
    }
}
