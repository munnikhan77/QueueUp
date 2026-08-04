<?php

namespace App\Http\Controllers;

use App\Models\MatchRequest;
use App\Models\PlayerProfile;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminController extends Controller
{
    // ─── Middleware guard ────────────────────────────────────
    private function guard(Request $request): ?JsonResponse
    {
        if (! $request->user() || ! $request->user()->isAdmin()) {
            return response()->json(['message' => 'Forbidden. Admins only.'], 403);
        }
        return null;
    }

    // ─── Overview Stats ──────────────────────────────────────

    public function stats(Request $request): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;

        return response()->json([
            'total_users'         => User::count(),
            'active_users'        => User::where('status', 'active')->count(),
            'banned_users'        => User::where('status', 'banned')->count(),
            'total_profiles'      => PlayerProfile::count(),
            'total_match_requests'=> MatchRequest::count(),
            'open_match_requests' => MatchRequest::where('status', 'open')->count(),
            'new_users_today'     => User::whereDate('created_at', today())->count(),
            'new_users_this_week' => User::whereBetween('created_at', [now()->startOfWeek(), now()->endOfWeek()])->count(),
        ]);
    }

    // ─── Users ───────────────────────────────────────────────

    public function listUsers(Request $request): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;

        $query = User::with('profile')
            ->orderBy('created_at', 'desc');

        if ($request->filled('search')) {
            $s = $request->search;
            $query->where(function ($q) use ($s) {
                $q->where('username', 'like', "%{$s}%")
                  ->orWhere('email', 'like', "%{$s}%")
                  ->orWhere('name', 'like', "%{$s}%");
            });
        }

        if ($request->filled('role')) {
            $query->where('role', $request->role);
        }

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        return response()->json($query->paginate(20));
    }

    public function showUser(Request $request, int $id): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;

        $user = User::with(['profile', 'matchRequests'])->findOrFail($id);
        return response()->json($user);
    }

    public function updateUser(Request $request, int $id): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;

        $user = User::findOrFail($id);

        $validated = $request->validate([
            'role'   => 'sometimes|in:player,admin',
            'status' => 'sometimes|in:active,banned,suspended',
            'name'   => 'sometimes|string|max:255',
            'email'  => "sometimes|email|unique:users,email,{$id}",
        ]);

        $user->update($validated);

        return response()->json(['message' => 'User updated.', 'user' => $user]);
    }

    public function deleteUser(Request $request, int $id): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;

        $user = User::findOrFail($id);
        if ($user->id === $request->user()->id) {
            return response()->json(['message' => 'Cannot delete yourself.'], 422);
        }
        $user->delete();

        return response()->json(['message' => 'User deleted.']);
    }

    public function banUser(Request $request, int $id): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;
        $user = User::findOrFail($id);
        $user->update(['status' => 'banned']);
        $user->tokens()->delete();
        return response()->json(['message' => 'User banned.', 'user' => $user]);
    }

    public function unbanUser(Request $request, int $id): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;
        $user = User::findOrFail($id);
        $user->update(['status' => 'active']);
        return response()->json(['message' => 'User unbanned.', 'user' => $user]);
    }

    public function makeAdmin(Request $request, int $id): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;
        $user = User::findOrFail($id);
        $user->update(['role' => 'admin']);
        return response()->json(['message' => 'User promoted to admin.', 'user' => $user]);
    }

    // ─── Player Profiles ─────────────────────────────────────

    public function listProfiles(Request $request): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;

        $query = PlayerProfile::with('user')->orderBy('created_at', 'desc');

        if ($request->filled('game')) {
            $query->where('primary_game', $request->game);
        }

        if ($request->filled('region')) {
            $query->where('region', 'like', "%{$request->region}%");
        }

        return response()->json($query->paginate(20));
    }

    public function deleteProfile(Request $request, int $id): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;
        PlayerProfile::findOrFail($id)->delete();
        return response()->json(['message' => 'Profile deleted.']);
    }

    // ─── Match Requests ──────────────────────────────────────

    public function listMatchRequests(Request $request): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;

        $query = MatchRequest::with('user')->orderBy('created_at', 'desc');

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('game')) {
            $query->where('game', $request->game);
        }

        return response()->json($query->paginate(20));
    }

    public function updateMatchRequest(Request $request, int $id): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;
        $match = MatchRequest::findOrFail($id);
        $validated = $request->validate([
            'status' => 'required|in:open,filled,cancelled',
        ]);
        $match->update($validated);
        return response()->json(['message' => 'Match request updated.', 'match' => $match]);
    }

    public function deleteMatchRequest(Request $request, int $id): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;
        MatchRequest::findOrFail($id)->delete();
        return response()->json(['message' => 'Match request deleted.']);
    }
}
