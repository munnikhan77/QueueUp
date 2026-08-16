<?php

namespace App\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class AccountController extends Controller
{
    /**
     * Update the authenticated user's account/settings profile
     * (Settings > Profile tab: identity fields + avatar).
     */
    public function update(Request $request): JsonResponse
    {
        $user = $request->user();

        $validated = $request->validate([
            'username'  => ['sometimes', 'string', 'max:255', 'alpha_dash', 'unique:users,username,' . $user->id],
            'country'   => ['nullable', 'string', 'max:255'],
            'dob'       => ['nullable', 'string', 'max:20'],
            'gender'    => ['nullable', 'string', 'max:50'],
            'games'     => ['nullable', 'array'],
            'games.*'   => ['string', 'max:255'],
            'languages' => ['nullable', 'array'],
            'languages.*' => ['string', 'max:255'],
            'interest'  => ['nullable', 'string', 'max:255'],
            'aboutMe'   => ['nullable', 'string', 'max:2000'],
            'avatar'    => ['nullable', 'image', 'max:4096'],
        ]);

        $data = [];
        foreach (['username', 'country', 'dob', 'gender', 'games', 'languages', 'interest'] as $field) {
            if (array_key_exists($field, $validated)) {
                $data[$field] = $validated[$field];
            }
        }
        if (array_key_exists('aboutMe', $validated)) {
            $data['about_me'] = $validated['aboutMe'];
        }

        if ($request->hasFile('avatar')) {
            if ($user->avatar && Storage::disk('public')->exists($user->avatar)) {
                Storage::disk('public')->delete($user->avatar);
            }

            $path = $request->file('avatar')->store('avatars', 'public');
            $data['avatar'] = Storage::disk('public')->url($path);
        }

        $user->update($data);

        return response()->json([
            'message' => 'Settings saved successfully.',
            'user'    => $user->fresh()->load('profile'),
        ]);
    }
}
