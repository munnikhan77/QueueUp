<?php

namespace App\Http\Controllers;

use App\Models\BlogPost;
use Illuminate\Http\JsonResponse;

class BlogController extends Controller
{
    public function index(): JsonResponse
    {
        $posts = BlogPost::where('is_published', true)
            ->where('published_at', '<=', now())
            ->with('user:id,username,name,avatar')
            ->orderBy('published_at', 'desc')
            ->select(['id', 'user_id', 'title', 'slug', 'excerpt', 'cover_image_url', 'published_at'])
            ->paginate(9);

        return response()->json($posts);
    }

    public function show(string $slug): JsonResponse
    {
        $post = BlogPost::where('slug', $slug)
            ->where('is_published', true)
            ->where('published_at', '<=', now())
            ->with('user:id,username,name,avatar')
            ->firstOrFail();

        return response()->json($post);
    }
}
