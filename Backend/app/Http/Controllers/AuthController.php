<?php

namespace App\Http\Controllers;

use App\Models\PlayerProfile;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;
use Laravel\Socialite\Facades\Socialite;

class AuthController extends Controller
{
    /**
     * Register a new user.
     */
    public function register(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name'     => ['required', 'string', 'max:255'],
            'username' => ['required', 'string', 'max:255', 'unique:users,username', 'alpha_dash'],
            'email'    => ['required', 'string', 'email', 'max:255', 'unique:users,email'],
            'password' => ['required', 'confirmed', Password::min(6)],
        ]);

        $user = User::create([
            'name'     => $validated['name'],
            'username' => $validated['username'],
            'email'    => $validated['email'],
            'password' => Hash::make($validated['password']),
            'status'   => 'active',
            'role'     => 'player',
        ]);

        // Auto-create initial player profile in database
        $colors = ['#7c3aed', '#6366f1', '#06b6d4', '#10b981', '#f97316', '#ef4444', '#a855f7'];
        $randomColor = $colors[array_rand($colors)];

        PlayerProfile::create([
            'user_id'      => $user->id,
            'gamer_tag'    => $user->username,
            'status'       => 'Looking for Squad',
            'avatar_color' => $randomColor,
            'primary_game' => 'VALORANT',
            'region'       => 'NA',
        ]);

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Registration successful.',
            'user'    => $user->load('profile'),
            'token'   => $token,
        ], 201);
    }

    /**
     * Log in an existing user.
     */
    public function login(Request $request): JsonResponse
    {
        $loginInput = $request->input('login') ?? $request->input('email') ?? $request->input('username');

        $validated = $request->validate([
            'password' => ['required', 'string'],
        ]);

        if (empty($loginInput)) {
            return response()->json([
                'message' => 'The email or username field is required.',
                'errors'  => ['email' => ['The username or email address is required.']],
            ], 422);
        }

        // Check if input is email or username
        $fieldType = filter_var($loginInput, FILTER_VALIDATE_EMAIL) ? 'email' : 'username';

        if (! Auth::attempt([$fieldType => $loginInput, 'password' => $validated['password']])) {
            return response()->json([
                'message' => 'Invalid login credentials.',
                'errors'  => ['email' => ['Invalid email/username or password.']],
            ], 401);
        }

        /** @var User $user */
        $user = Auth::user();

        if ($user->status === 'banned') {
            Auth::logout();
            return response()->json([
                'message' => 'Your account has been suspended.',
            ], 403);
        }

        $user->update(['last_login_at' => now()]);

        // Ensure PlayerProfile exists in database
        if (!$user->profile) {
            $colors = ['#7c3aed', '#6366f1', '#06b6d4', '#10b981', '#f97316', '#ef4444'];
            PlayerProfile::create([
                'user_id'      => $user->id,
                'gamer_tag'    => $user->username,
                'status'       => 'Looking for Squad',
                'avatar_color' => $colors[array_rand($colors)],
            ]);
        }

        // Revoke old tokens (single session)
        $user->tokens()->delete();

        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'message' => 'Login successful.',
            'user'    => $user->load('profile'),
            'token'   => $token,
        ]);
    }

    /**
     * Redirect user to the real Provider OAuth screen (Google / Discord / Steam).
     */
    public function redirectToProvider(string $provider)
    {
        $provider = strtolower($provider);
        $frontendUrl = env('FRONTEND_URL', 'http://localhost:3000');

        if (!in_array($provider, ['google', 'discord', 'steam'])) {
            return redirect("{$frontendUrl}/login?error=" . urlencode('Unsupported login provider.'));
        }

        $clientSecret = config("services.{$provider}.client_secret");
        $clientId = config("services.{$provider}.client_id");
        // Steam is OpenID-based and has no client_id, only a Web API key as client_secret.
        $isConfigured = $provider === 'steam' ? (bool) $clientSecret : ($clientId && $clientSecret);

        if (!$isConfigured) {
            return redirect("{$frontendUrl}/login?error=" . urlencode(ucfirst($provider) . ' sign-in is not configured yet.'));
        }

        return Socialite::driver($provider)->stateless()->redirect();
    }

    /**
     * Handle OAuth Callback from Provider (Google / Discord).
     */
    public function handleProviderCallback(Request $request, string $provider)
    {
        $provider = strtolower($provider);
        $frontendUrl = env('FRONTEND_URL', 'http://localhost:3000');

        try {
            $socialUser = Socialite::driver($provider)->stateless()->user();
            
            $email = $socialUser->getEmail() ?? ($provider . '_' . $socialUser->getId() . '@queueup.gg');
            $name = $socialUser->getName() ?? $socialUser->getNickname() ?? ucfirst($provider) . ' User';
            $avatar = $socialUser->getAvatar();
            $providerId = $socialUser->getId();

            $user = User::where('email', $email)
                ->orWhere($provider . '_id', $providerId)
                ->first();

            if (!$user) {
                $baseUsername = Str::slug($socialUser->getNickname() ?? $name, '');
                if (empty($baseUsername)) {
                    $baseUsername = $provider . 'gamer';
                }

                $username = $baseUsername;
                $i = 1;
                while (User::where('username', $username)->exists()) {
                    $username = $baseUsername . '_' . $i++;
                }

                $user = User::create([
                    'name'            => $name,
                    'username'        => $username,
                    'email'           => $email,
                    'password'        => null,
                    'provider'        => $provider,
                    'provider_id'     => $providerId,
                    $provider . '_id' => $providerId,
                    'avatar'          => $avatar,
                    'status'          => 'active',
                    'role'            => 'player',
                    'last_login_at'   => now(),
                ]);

                PlayerProfile::create([
                    'user_id'      => $user->id,
                    'gamer_tag'    => $user->username,
                    'status'       => 'Looking for Squad',
                    'avatar_color' => '#7c3aed',
                    'discord_tag'  => ($provider === 'discord') ? ($user->username . '#0000') : null,
                ]);
            } else {
                $user->update([
                    'provider'        => $provider,
                    'provider_id'     => $providerId,
                    $provider . '_id' => $providerId,
                    'avatar'          => $avatar ?? $user->avatar,
                    'last_login_at'   => now(),
                ]);
            }

            $user->tokens()->delete();
            $token = $user->createToken('auth_token')->plainTextToken;

            // Redirect to frontend callback route with token
            $userJson = urlencode(json_encode($user));
            return redirect("{$frontendUrl}/login?token={$token}&user={$userJson}&newUser=true");
        } catch (\Exception $e) {
            return redirect("{$frontendUrl}/login?error=" . urlencode('Authentication failed with ' . ucfirst($provider)));
        }
    }

    /**
     * Log out the authenticated user.
     */
    public function logout(Request $request): JsonResponse
    {
        // Revoke every token for this user, not just the one used for this
        // request — logging out ends every active session/device.
        $request->user()->tokens()->delete();

        return response()->json([
            'message' => 'Logged out successfully.',
        ]);
    }

    /**
     * Return the currently authenticated user.
     */
    public function me(Request $request): JsonResponse
    {
        return response()->json($request->user()->load('profile'));
    }
}
