<?php

namespace App\Http\Controllers;

use App\Models\Game;
use App\Models\MatchRequest;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\DB;

class PlatformStatsController extends Controller
{
    /**
     * Public, real numbers for the landing page stats strip — replaces what
     * used to be hardcoded marketing figures (84K+ players, 320K+ matches,
     * a fixed "7 games", a made-up "<60s" average).
     */
    public function index(): JsonResponse
    {
        $avgMatchTimeSeconds = MatchRequest::where('status', 'filled')
            ->select(DB::raw('AVG(TIMESTAMPDIFF(SECOND, created_at, updated_at)) as avg_seconds'))
            ->value('avg_seconds');

        return response()->json([
            'registered_players'    => User::count(),
            'matches_formed'        => MatchRequest::where('status', 'filled')->count(),
            'supported_games'       => Game::where('is_active', true)->count(),
            'avg_match_time_seconds'=> $avgMatchTimeSeconds ? (int) round($avgMatchTimeSeconds) : null,
        ]);
    }
}
