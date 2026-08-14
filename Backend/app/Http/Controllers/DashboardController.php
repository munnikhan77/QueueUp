<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    /**
     * Get the dashboard statistics and data for the authenticated user.
     */
    public function index(Request $request): JsonResponse
    {
        $user = $request->user();
        $profile = $user->profile ?? null;

        $pendingCount = \App\Models\TeamInvitation::where('recipient_id', $user->id)
            ->where('status', 'pending')
            ->count();

        $reputation = $profile ? ($profile->reputation_score ?? 92) : 92;
        $winRate = $profile ? ($profile->win_rate ?? '62%') : '62%';

        return response()->json([
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'username' => $user->username,
                'email' => $user->email,
                'gamer_tag' => $profile->gamer_tag ?? $user->username,
            ],
            'statsCards' => [
                [
                    'id' => 1,
                    'icon' => '👥',
                    'iconBgColor' => 'rgba(124, 58, 237, 0.15)',
                    'value' => '12,847',
                    'valueColor' => '#a78bfa',
                    'label' => 'Players Online Now',
                    'trendDirection' => 'up',
                    'trendText' => '+843 from yesterday',
                ],
                [
                    'id' => 2,
                    'icon' => '⚠️',
                    'iconBgColor' => 'rgba(234, 179, 8, 0.15)',
                    'value' => (string) $pendingCount,
                    'valueColor' => '#fbbf24',
                    'label' => 'Pending Invitations',
                    'trendDirection' => 'down',
                    'trendText' => 'Awaiting your response',
                    'showBadge' => $pendingCount > 0,
                ],
                [
                    'id' => 3,
                    'icon' => '⭐',
                    'iconBgColor' => 'rgba(16, 185, 129, 0.15)',
                    'value' => (string) $reputation,
                    'valueColor' => '#34d399',
                    'label' => 'Reputation Score',
                    'trendDirection' => 'up',
                    'trendText' => '+2 this week',
                ],
                [
                    'id' => 4,
                    'icon' => '📉',
                    'iconBgColor' => 'rgba(239, 68, 68, 0.15)',
                    'value' => (string) $winRate,
                    'valueColor' => '#f87171',
                    'label' => 'Win Rate (30d)',
                    'trendDirection' => 'down',
                    'trendText' => '-1.8% vs last month',
                ],
            ],
            'recentActivity' => [
                [
                    'id' => 1,
                    'icon' => '🏆',
                    'iconColor' => '#eab308',
                    'iconBgColor' => 'rgba(234, 179, 8, 0.12)',
                    'text' => "Joined QueueUp gaming lobby as {$user->username}",
                    'time' => 'Just now',
                ],
            ],
            'chartData' => [
                ['time' => '00:00', 'online' => 4200, 'inGame' => 2800],
                ['time' => '04:00', 'online' => 4800, 'inGame' => 3000],
                ['time' => '08:00', 'online' => 9800, 'inGame' => 5600],
                ['time' => '12:00', 'online' => 10600, 'inGame' => 5000],
                ['time' => '16:00', 'online' => 7200, 'inGame' => 3600],
                ['time' => '20:00', 'online' => 5400, 'inGame' => 2800],
            ]
        ]);
    }
}
