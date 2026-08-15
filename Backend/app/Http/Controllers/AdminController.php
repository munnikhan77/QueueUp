<?php

namespace App\Http\Controllers;

use App\Models\BlogPost;
use App\Models\ContactMessage;
use App\Models\Faq;
use App\Models\Game;
use App\Models\MatchRequest;
use App\Models\PlayerProfile;
use App\Models\PrivacyPolicy;
use App\Models\TermsOfUse;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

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

    /**
     * Slugify $name for $table, appending -2, -3, ... on collision so the
     * slug column's unique constraint never rejects an otherwise-valid save.
     */
    private function uniqueSlug(string $table, string $name, ?int $ignoreId = null): string
    {
        $base = Str::slug($name);
        $slug = $base;
        $i = 2;

        while (
            DB::table($table)
                ->where('slug', $slug)
                ->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $slug = "{$base}-{$i}";
            $i++;
        }

        return $slug;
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

    // ─── Games ───────────────────────────────────────────────

    public function listGames(Request $request): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;

        $query = Game::orderBy('sort_order')->orderBy('name');

        if ($request->filled('search')) {
            $query->where('name', 'like', "%{$request->search}%");
        }

        return response()->json($query->paginate(20));
    }

    public function createGame(Request $request): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;

        $validated = $request->validate([
            'name'       => 'required|string|max:255|unique:games,name',
            'icon'       => 'sometimes|string|max:10',
            'genre'      => 'sometimes|nullable|string|max:255',
            'is_active'  => 'sometimes|boolean',
            'sort_order' => 'sometimes|integer',
        ]);

        $validated['slug'] = $this->uniqueSlug('games', $validated['name']);

        $game = Game::create($validated);

        return response()->json(['message' => 'Game created.', 'game' => $game], 201);
    }

    public function updateGame(Request $request, int $id): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;

        $game = Game::findOrFail($id);

        $validated = $request->validate([
            'name'       => "sometimes|string|max:255|unique:games,name,{$id}",
            'icon'       => 'sometimes|string|max:10',
            'genre'      => 'sometimes|nullable|string|max:255',
            'is_active'  => 'sometimes|boolean',
            'sort_order' => 'sometimes|integer',
        ]);

        if (isset($validated['name']) && $validated['name'] !== $game->name) {
            $validated['slug'] = $this->uniqueSlug('games', $validated['name'], $id);
        }

        $game->update($validated);

        return response()->json(['message' => 'Game updated.', 'game' => $game]);
    }

    public function deleteGame(Request $request, int $id): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;
        Game::findOrFail($id)->delete();
        return response()->json(['message' => 'Game deleted.']);
    }

    // ─── Blog Posts ──────────────────────────────────────────

    public function listBlogPosts(Request $request): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;

        $query = BlogPost::with('user')->orderBy('created_at', 'desc');

        if ($request->filled('search')) {
            $query->where('title', 'like', "%{$request->search}%");
        }

        if ($request->filled('status')) {
            $query->where('is_published', $request->status === 'published');
        }

        return response()->json($query->paginate(20));
    }

    public function showBlogPost(Request $request, int $id): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;
        $post = BlogPost::with('user')->findOrFail($id);
        return response()->json($post);
    }

    public function createBlogPost(Request $request): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;

        $validated = $request->validate([
            'title'            => 'required|string|max:255',
            'excerpt'          => 'sometimes|nullable|string|max:500',
            'body'             => 'required|string',
            'cover_image_url'  => 'sometimes|nullable|url|max:2048',
            'is_published'     => 'sometimes|boolean',
        ]);

        $validated['slug'] = $this->uniqueSlug('blog_posts', $validated['title']);
        $validated['user_id'] = $request->user()->id;

        if (! empty($validated['is_published'])) {
            $validated['published_at'] = now();
        }

        $post = BlogPost::create($validated);

        return response()->json(['message' => 'Blog post created.', 'post' => $post], 201);
    }

    public function updateBlogPost(Request $request, int $id): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;

        $post = BlogPost::findOrFail($id);

        $validated = $request->validate([
            'title'            => 'sometimes|string|max:255',
            'excerpt'          => 'sometimes|nullable|string|max:500',
            'body'             => 'sometimes|string',
            'cover_image_url'  => 'sometimes|nullable|url|max:2048',
            'is_published'     => 'sometimes|boolean',
        ]);

        if (isset($validated['title']) && $validated['title'] !== $post->title) {
            $validated['slug'] = $this->uniqueSlug('blog_posts', $validated['title'], $id);
        }

        if (($validated['is_published'] ?? null) === true && ! $post->published_at) {
            $validated['published_at'] = now();
        }

        $post->update($validated);

        return response()->json(['message' => 'Blog post updated.', 'post' => $post]);
    }

    public function deleteBlogPost(Request $request, int $id): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;
        BlogPost::findOrFail($id)->delete();
        return response()->json(['message' => 'Blog post deleted.']);
    }

    // ─── FAQs ────────────────────────────────────────────────

    public function listFaqs(Request $request): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;
        return response()->json(Faq::orderBy('sort_order')->orderBy('created_at')->paginate(20));
    }

    public function createFaq(Request $request): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;

        $validated = $request->validate([
            'question'     => 'required|string|max:500',
            'answer'       => 'required|string',
            'sort_order'   => 'sometimes|integer',
            'is_published' => 'sometimes|boolean',
        ]);

        $faq = Faq::create($validated);

        return response()->json(['message' => 'FAQ created.', 'faq' => $faq], 201);
    }

    public function updateFaq(Request $request, int $id): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;

        $faq = Faq::findOrFail($id);

        $validated = $request->validate([
            'question'     => 'sometimes|string|max:500',
            'answer'       => 'sometimes|string',
            'sort_order'   => 'sometimes|integer',
            'is_published' => 'sometimes|boolean',
        ]);

        $faq->update($validated);

        return response()->json(['message' => 'FAQ updated.', 'faq' => $faq]);
    }

    public function deleteFaq(Request $request, int $id): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;
        Faq::findOrFail($id)->delete();
        return response()->json(['message' => 'FAQ deleted.']);
    }

    // ─── Terms of Use ────────────────────────────────────────

    public function getTerms(Request $request): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;
        $terms = TermsOfUse::latest()->first();
        return response()->json($terms);
    }

    public function saveTerms(Request $request): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;

        $validated = $request->validate([
            'title'          => 'sometimes|string|max:255',
            'content'        => 'required|string',
            'version'        => 'sometimes|string|max:50',
            'effective_date' => 'sometimes|nullable|date',
            'is_published'   => 'sometimes|boolean',
        ]);

        // Single-document pattern — always update the latest row, or create if none.
        $terms = TermsOfUse::latest()->first();
        if ($terms) {
            $terms->update($validated);
        } else {
            $terms = TermsOfUse::create($validated);
        }

        return response()->json(['message' => 'Terms of Use saved.', 'terms' => $terms]);
    }

    // ─── Privacy Policy ────────────────────────────────────────

    public function getPrivacy(Request $request): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;
        return response()->json(PrivacyPolicy::latest()->first());
    }

    public function savePrivacy(Request $request): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;
        $validated = $request->validate([
            'title'          => 'sometimes|string|max:255',
            'content'        => 'required|string',
            'version'        => 'sometimes|string|max:50',
            'effective_date' => 'sometimes|nullable|date',
            'is_published'   => 'sometimes|boolean',
        ]);
        $policy = PrivacyPolicy::latest()->first();
        if ($policy) {
            $policy->update($validated);
        } else {
            $policy = PrivacyPolicy::create($validated);
        }
        return response()->json(['message' => 'Privacy Policy saved.', 'policy' => $policy]);
    }

    // ─── Contact Messages ──────────────────────────────────────

    public function listContacts(Request $request): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;
        $q = ContactMessage::latest();
        if ($request->filled('status')) {
            $q->where('status', $request->status);
        }
        if ($request->filled('search')) {
            $s = $request->search;
            $q->where(function ($query) use ($s) {
                $query->where('name', 'like', "%{$s}%")
                      ->orWhere('email', 'like', "%{$s}%")
                      ->orWhere('subject', 'like', "%{$s}%");
            });
        }
        return response()->json($q->paginate(20));
    }

    public function updateContact(Request $request, int $id): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;
        $msg = ContactMessage::findOrFail($id);
        $msg->update($request->validate(['status' => 'required|in:new,read,replied']));
        return response()->json(['message' => 'Contact updated.', 'contact' => $msg]);
    }

    public function deleteContact(Request $request, int $id): JsonResponse
    {
        if ($err = $this->guard($request)) return $err;
        ContactMessage::findOrFail($id)->delete();
        return response()->json(['message' => 'Contact deleted.']);
    }
}
