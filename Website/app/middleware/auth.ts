// Protects a page behind a valid session. authStore is hydrated from
// localStorage by plugins/auth.client.ts before route middleware runs, so
// this reflects the real session state even on a hard refresh.
export default defineNuxtRouteMiddleware((to) => {
  if (!import.meta.client) return

  const authStore = useAuthStore()
  if (!authStore.isAuthenticated) {
    return navigateTo(`/login?redirect=${encodeURIComponent(to.fullPath)}`)
  }
})
