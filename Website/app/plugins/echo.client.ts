import Echo from 'laravel-echo'
import Pusher from 'pusher-js'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()

  // Reverb speaks the Pusher protocol, so laravel-echo's pusher connector works as-is.
  ;(window as any).Pusher = Pusher

  const echo = new Echo({
    broadcaster: 'reverb',
    key: config.public.reverbAppKey,
    wsHost: lanAware(config.public.reverbHost),
    wsPort: config.public.reverbPort,
    wssPort: config.public.reverbPort,
    forceTLS: config.public.reverbScheme === 'https',
    enabledTransports: ['ws', 'wss'],
    // Private-channel subscriptions are authorized against our own Sanctum-protected
    // endpoint. A custom authorizer (rather than a static header) lets us read the
    // current auth token at subscribe-time instead of whatever it was on page load,
    // and goes through useApi so an expired token triggers the same global
    // logout/redirect as any other API call.
    authorizer: (channel: { name: string }) => ({
      authorize(socketId: string, callback: (error: Error | null, data?: unknown) => void) {
        useApi('/broadcasting/auth', {
          method: 'POST',
          body: { socket_id: socketId, channel_name: channel.name },
        })
          .then((data: unknown) => callback(null, data))
          .catch((err: unknown) => callback(err instanceof Error ? err : new Error(String(err))))
      },
    }),
  })

  return {
    provide: { echo },
  }
})
