<?php

namespace App\Http\Controllers;

use App\Models\PrivacyPolicy;
use Illuminate\Http\JsonResponse;

class PrivacyController extends Controller
{
    /** Public endpoint — returns the latest published Privacy Policy */
    public function show(): JsonResponse
    {
        $policy = PrivacyPolicy::where('is_published', true)->latest()->first();

        if (! $policy) {
            return response()->json(['message' => 'Privacy Policy not published yet.'], 404);
        }

        return response()->json($policy);
    }
}
