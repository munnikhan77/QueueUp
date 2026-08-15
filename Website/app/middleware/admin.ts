// Protects admin pages. Layered on top of the auth check (redundantly, in
// case this is ever used on a page that omits the `auth` middleware) so it
// works standalone. This is a client-side UX guard only — the backend's
// `AdminController::guard()` 403 is the real security boundary.
export default defineNuxtRouteMiddleware((to) => {
  if (!import.meta.client) return

  const authStore = useAuthStore()
  if (!authStore.isAuthenticated) {
    return navigateTo(`/login?redirect=${encodeURIComponent(to.fullPath)}`)
  }
  if (authStore.user?.role !== 'admin') {
    return navigateTo('/dashboard')
  }
})
