// Hydrates the auth store from localStorage on every app boot, not just on
// the login/signup pages. Without this, a hard refresh on any other page
// (e.g. /dashboard) leaves authStore.token null even though a valid token
// is sitting in localStorage, so every API call silently goes out
// unauthenticated.
export default defineNuxtPlugin(() => {
  const authStore = useAuthStore()
  authStore.init()
})
