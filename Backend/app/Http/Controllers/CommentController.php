<?php

namespace App\Http\Controllers;

use App\Events\CommentDeleted;
use App\Events\CommentLiked;
use App\Events\CommentPosted;
use App\Events\CommentUpdated;
use App\Models\Comment;
use App\Models\MatchRequest;
use App\Notifications\CommentLikedNotification;
use App\Notifications\CommentPostedNotification;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CommentController extends Controller
{
    /**
     * List all comments for a match request, oldest first.
     */
    public function index(Request $request, int $matchRequestId): JsonResponse
    {
        $matchRequest = MatchRequest::findOrFail($matchRequestId);
        $viewerId = $request->user()->id;

        $comments = $matchRequest->comments()
            ->with(['user.profile', 'replyTo.user.profile'])
            ->withCount('likes')
            ->with(['likes' => fn ($q) => $q->where('users.id', $viewerId)])
            ->get()
            ->map(fn (Comment $c) => $c->toApiArray($viewerId));

        return response()->json($comments);
    }

    /**
     * Post a new comment (optionally a reply to another comment).
     */
    public function store(Request $request, int $matchRequestId): JsonResponse
    {
        $matchRequest = MatchRequest::findOrFail($matchRequestId);

        $validated = $request->validate([
            'body'                 => 'required|string|max:2000',
            'reply_to_comment_id'  => 'nullable|integer|exists:comments,id',
        ]);

        if (!empty($validated['reply_to_comment_id'])) {
            $replyTarget = Comment::find($validated['reply_to_comment_id']);
            abort_unless($replyTarget && $replyTarget->match_request_id === $matchRequest->id, 422, 'Invalid reply target.');
        }

        $comment = Comment::create([
            'match_request_id'     => $matchRequest->id,
            'user_id'               => $request->user()->id,
            'body'                  => $validated['body'],
            'reply_to_comment_id'   => $validated['reply_to_comment_id'] ?? null,
        ]);

        $comment->load(['user.profile', 'replyTo.user.profile']);
        $comment->loadCount('likes');

        broadcast(new CommentPosted($comment))->toOthers();

        if ($matchRequest->user_id !== $request->user()->id) {
            $matchRequest->user->notify(new CommentPostedNotification($comment));
        }

        return response()->json($comment->toApiArray($request->user()->id), 201);
    }

    /**
     * Edit a comment. Only the author may do this.
     */
    public function update(Request $request, int $matchRequestId, int $commentId): JsonResponse
    {
        $matchRequest = MatchRequest::findOrFail($matchRequestId);
        $comment = Comment::where('match_request_id', $matchRequest->id)->findOrFail($commentId);

        abort_unless($comment->user_id === $request->user()->id, 403, 'You can only edit your own comments.');
        abort_if($comment->is_deleted, 422, 'This comment was deleted.');

        $validated = $request->validate([
            'body' => 'required|string|max:2000',
        ]);

        $comment->update(['body' => $validated['body'], 'edited_at' => now()]);
        $comment->load(['user.profile', 'replyTo.user.profile']);
        $comment->loadCount('likes');

        broadcast(new CommentUpdated($comment))->toOthers();

        return response()->json($comment->toApiArray($request->user()->id));
    }

    /**
     * Delete ("soft") a comment. The author or the match request's host may do this.
     */
    public function destroy(Request $request, int $matchRequestId, int $commentId): JsonResponse
    {
        $matchRequest = MatchRequest::findOrFail($matchRequestId);
        $comment = Comment::where('match_request_id', $matchRequest->id)->findOrFail($commentId);

        $userId = $request->user()->id;
        abort_unless(
            $comment->user_id === $userId || $matchRequest->user_id === $userId,
            403,
            'You can only delete your own comments.'
        );

        $comment->update(['is_deleted' => true]);

        broadcast(new CommentDeleted($matchRequest->id, $comment->id))->toOthers();

        return response()->json(['message' => 'Comment deleted.']);
    }

    /**
     * Toggle a like on a comment for the authenticated user.
     */
    public function toggleLike(Request $request, int $matchRequestId, int $commentId): JsonResponse
    {
        $matchRequest = MatchRequest::findOrFail($matchRequestId);
        $comment = Comment::where('match_request_id', $matchRequest->id)->findOrFail($commentId);
        $userId = $request->user()->id;

        $alreadyLiked = $comment->likes()->where('users.id', $userId)->exists();
        if ($alreadyLiked) {
            $comment->likes()->detach($userId);
        } else {
            $comment->likes()->attach($userId);
            if ($comment->user_id !== $userId) {
                $comment->user->notify(new CommentLikedNotification($comment, $request->user()));
            }
        }

        $likeCount = $comment->likes()->count();

        broadcast(new CommentLiked($matchRequest->id, $comment->id, $likeCount))->toOthers();

        return response()->json([
            'comment_id'  => $comment->id,
            'like_count'  => $likeCount,
            'liked_by_me' => !$alreadyLiked,
        ]);
    }
}
