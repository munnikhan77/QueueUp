<?php

use App\Http\Controllers\AdminController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CallController;
use App\Http\Controllers\ChatController;
use App\Http\Controllers\CommentController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\MatchRequestController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\TeamInvitationController;
use Illuminate\Support\Facades\Broadcast;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
*/

// Public auth routes
Route::prefix('auth')->group(function () {
    Route::post('/register',           [AuthController::class, 'register']);
    Route::post('/login',              [AuthController::class, 'login']);
    Route::get('/{provider}/redirect', [AuthController::class, 'redirectToProvider']);
    Route::get('/{provider}/callback', [AuthController::class, 'handleProviderCallback']);
});

// Protected routes (requires valid Sanctum token)
Route::middleware('auth:sanctum')->group(function () {

    // Private channel authorization for Reverb/Echo (resolves to /api/broadcasting/auth)
    Broadcast::routes();

    // Auth
    Route::prefix('auth')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
        Route::get('/me',      [AuthController::class, 'me']);
    });

    // Player Profile
    Route::get('/profile',          [ProfileController::class, 'show']);
    Route::post('/profile',         [ProfileController::class, 'update']);
    Route::get('/profiles/public',  [ProfileController::class, 'publicProfiles']);

    // Match Requests (Scrims / LFG)
    Route::get('/matches',          [MatchRequestController::class, 'index']);
    Route::post('/matches',         [MatchRequestController::class, 'store']);
    Route::post('/matches/{id}/join',[MatchRequestController::class, 'join']);
    Route::delete('/matches/{id}/leave', [MatchRequestController::class, 'leave']);

    // Comments on match requests
    Route::get('/matches/{id}/comments',                     [CommentController::class, 'index']);
    Route::post('/matches/{id}/comments',                     [CommentController::class, 'store']);
    Route::put('/matches/{id}/comments/{commentId}',          [CommentController::class, 'update']);
    Route::delete('/matches/{id}/comments/{commentId}',       [CommentController::class, 'destroy']);
    Route::post('/matches/{id}/comments/{commentId}/like',    [CommentController::class, 'toggleLike']);

    // Team Invitations
    Route::get('/invitations',              [TeamInvitationController::class, 'index']);
    Route::post('/invitations',             [TeamInvitationController::class, 'store']);
    Route::put('/invitations/{teamInvitation}', [TeamInvitationController::class, 'update']);
    Route::delete('/invitations/{teamInvitation}', [TeamInvitationController::class, 'destroy']);

    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index']);

    // Chat / real-time messaging
    Route::get('/conversations',                          [ChatController::class, 'index']);
    Route::post('/conversations',                          [ChatController::class, 'store']);
    Route::get('/conversations/{id}/messages',             [ChatController::class, 'messages']);
    Route::post('/conversations/{id}/messages',            [ChatController::class, 'sendMessage']);
    Route::delete('/conversations/{id}/messages/{messageId}', [ChatController::class, 'deleteMessage']);
    Route::post('/conversations/{id}/messages/{messageId}/forward', [ChatController::class, 'forwardMessage']);
    Route::post('/conversations/{id}/read',                [ChatController::class, 'markRead']);
    Route::post('/conversations/{id}/delivered',            [ChatController::class, 'markDelivered']);
    Route::post('/conversations/{id}/typing',               [ChatController::class, 'typing']);

    // Audio calling
    Route::post('/conversations/{id}/calls',                        [CallController::class, 'store']);
    Route::post('/conversations/{id}/calls/{callId}/signal',        [CallController::class, 'signal']);
    Route::post('/conversations/{id}/calls/{callId}/answer',        [CallController::class, 'answer']);
    Route::post('/conversations/{id}/calls/{callId}/end',           [CallController::class, 'end']);

    // Admin routes (additional admin guard inside controller)
    Route::prefix('admin')->group(function () {
        // Stats
        Route::get('/stats',   [AdminController::class, 'stats']);

        // User management
        Route::get('/users',            [AdminController::class, 'listUsers']);
        Route::get('/users/{id}',       [AdminController::class, 'showUser']);
        Route::put('/users/{id}',       [AdminController::class, 'updateUser']);
        Route::delete('/users/{id}',    [AdminController::class, 'deleteUser']);
        Route::post('/users/{id}/ban',  [AdminController::class, 'banUser']);
        Route::post('/users/{id}/unban',[AdminController::class, 'unbanUser']);
        Route::post('/users/{id}/make-admin', [AdminController::class, 'makeAdmin']);

        // Player profiles
        Route::get('/profiles',         [AdminController::class, 'listProfiles']);
        Route::delete('/profiles/{id}', [AdminController::class, 'deleteProfile']);

        // Match requests
        Route::get('/match-requests',             [AdminController::class, 'listMatchRequests']);
        Route::put('/match-requests/{id}',        [AdminController::class, 'updateMatchRequest']);
        Route::delete('/match-requests/{id}',     [AdminController::class, 'deleteMatchRequest']);
    });
});
