<?php

namespace App\Http\Controllers;

use App\Models\Faq;
use Illuminate\Http\JsonResponse;

class FaqController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(
            Faq::where('is_published', true)
                ->orderBy('sort_order')
                ->orderBy('created_at')
                ->get()
        );
    }
}
