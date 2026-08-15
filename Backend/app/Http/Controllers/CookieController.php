<?php

namespace App\Http\Controllers;

use App\Models\CookiePolicy;
use Illuminate\Http\JsonResponse;

class CookieController extends Controller
{
    /** Public endpoint — returns the latest published Cookie Policy */
    public function show(): JsonResponse
    {
        $policy = CookiePolicy::where('is_published', true)->latest()->first();

        if (! $policy) {
            return response()->json(['message' => 'Cookie Policy not published yet.'], 404);
        }

        return response()->json($policy);
    }
}
