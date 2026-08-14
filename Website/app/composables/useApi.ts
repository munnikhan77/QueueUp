import type { FetchOptions } from 'ofetch'

// Single place that talks to the Laravel API. Every call automatically
// carries the current auth token (if any) and, on a 401, clears the local
// session and bounces to /login instead of leaving the app in a half-authed
// state where every subsequent request silently fails.
export function useApi<T = any>(path: string, options: FetchOptions<'json'> = {}): Promise<T> {
  const authStore = useAuthStore()
  const config = useRuntimeConfig()

  const headers = new Headers(options.headers as HeadersInit)
  if (authStore.token) {
    headers.set('Authorization', `Bearer ${authStore.token}`)
  }

  return $fetch<T>(`${config.public.apiBase}/api${path}`, {
    ...options,
    headers,
  }).catch((err: any) => {
    const status = err?.response?.status ?? err?.status
    if (status === 401 && authStore.isAuthenticated) {
      authStore.forceLogout()
      if (import.meta.client) {
        navigateTo('/login')
      }
    }
    throw err
  })
}
