<?php

namespace App\Http\Controllers;

use App\Models\TermsOfUse;
use Illuminate\Http\JsonResponse;

class TermsController extends Controller
{
    /** Public endpoint — returns the latest published Terms of Use */
    public function show(): JsonResponse
    {
        $terms = TermsOfUse::where('is_published', true)->latest()->first();

        if (! $terms) {
            return response()->json(['message' => 'Terms of Use not published yet.'], 404);
        }

        return response()->json($terms);
    }
}
