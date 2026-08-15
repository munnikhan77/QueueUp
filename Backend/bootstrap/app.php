<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Request;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        channels: __DIR__.'/../routes/channels.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // This is an API-only backend with no web-based login page, so there's
        // no "login" route to redirect guests to. Without this, Laravel's
        // default guest-redirect tries route('login'), which doesn't exist,
        // and crashes with a 500 (RouteNotFoundException) instead of a clean
        // 401 whenever a request doesn't explicitly ask for JSON.
        $middleware->redirectGuestsTo(fn () => null);

        // WebRTC SDP is opaque protocol text, not user-entered form input —
        // it's whitespace-significant and always ends in a trailing \r\n.
        // The default TrimStrings middleware strips that trailing \r\n from
        // every string in the request body (recursively, so this reaches
        // payload.sdp on /signal and sdp.sdp on /answer), and some browsers'
        // SDP parsers reject a session description missing its final line
        // terminator outright. Exempt those two fields so SDP round-trips
        // byte-for-byte through the API.
        $middleware->trimStrings(except: ['payload.sdp', 'sdp.sdp']);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*'),
        );
    })->create();
