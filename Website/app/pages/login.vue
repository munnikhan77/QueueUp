<template>
  <div class="signin-page">
    <!-- Top Header -->
    <header class="signin-page__header">
      <NuxtLink to="/" class="signin-page__logo">
        <svg width="28" height="28" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7 5L3 15L7 25" stroke="url(#logo_g1)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M14 5L10 15L14 25" stroke="url(#logo_g2)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M21 5L17 15L21 25" stroke="url(#logo_g3)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <defs>
            <linearGradient id="logo_g1" x1="3" y1="5" x2="7" y2="25" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#7C3AED"/>
              <stop offset="100%" stop-color="#6366F1"/>
            </linearGradient>
            <linearGradient id="logo_g2" x1="10" y1="5" x2="14" y2="25" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#6366F1"/>
              <stop offset="100%" stop-color="#06B6D4"/>
            </linearGradient>
            <linearGradient id="logo_g3" x1="17" y1="5" x2="21" y2="25" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#06B6D4"/>
              <stop offset="100%" stop-color="#10B981"/>
            </linearGradient>
          </defs>
        </svg>
        <span class="signin-page__logo-text">QueueUp</span>
        <span class="signin-page__logo-badge">beta</span>
      </NuxtLink>
    </header>

    <!-- Main Container -->
    <main class="signin-page__main">
      <div class="signin-page__box">
        <!-- Error Alert -->
        <Transition name="fade">
          <div v-if="authStore.error" class="signin-page__error">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>
            </svg>
            <span>{{ authStore.error }}</span>
          </div>
        </Transition>

        <form class="signin-page__form" @submit.prevent="handleSignIn">
          <!-- Email / Username Field -->
          <div class="signin-page__field">
            <label class="signin-page__label">Email or Username</label>
            <input
              type="text"
              v-model="email"
              placeholder="gamer@example.com or username"
              autocomplete="email"
              class="signin-page__input"
              required
            />
          </div>

          <!-- Password Field with Toggle Eye Icon -->
          <div class="signin-page__field">
            <label class="signin-page__label">Password</label>
            <div class="signin-page__password-wrapper">
              <input
                :type="showPassword ? 'text' : 'password'"
                v-model="password"
                placeholder=""
                autocomplete="current-password"
                class="signin-page__input signin-page__input--password"
                required
              />
              <button
                type="button"
                class="signin-page__eye-btn"
                @click="showPassword = !showPassword"
                :title="showPassword ? 'Hide password' : 'Show password'"
              >
                <!-- Eye Icon -->
                <svg v-if="!showPassword" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                  <circle cx="12" cy="12" r="3"/>
                </svg>
                <!-- Eye Off Icon -->
                <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                  <line x1="1" y1="1" x2="23" y2="23"/>
                </svg>
              </button>
            </div>
          </div>

          <!-- Primary Submit Button -->
          <button
            type="submit"
            class="signin-page__submit-btn"
            :disabled="authStore.isLoading"
          >
            <span v-if="authStore.isLoading" class="signin-page__spinner"></span>
            <span v-else>Sign In</span>
          </button>
        </form>

        <!-- reCAPTCHA / Privacy Disclaimer -->
        <p class="signin-page__recaptcha-text">
          This site is protected by reCAPTCHA and the Google
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener" class="signin-page__recaptcha-link">Privacy Policy</a> and
          <a href="https://policies.google.com/terms" target="_blank" rel="noopener" class="signin-page__recaptcha-link">Terms of Service</a> apply.
        </p>

        <!-- Links Row -->
        <div class="signin-page__links-row">
          <button type="button" @click="handleForgotPassword" class="signin-page__link-btn">Forgot password?</button>
          <span class="signin-page__link-group">
            New here? <NuxtLink to="/signup" class="signin-page__signup-link">Sign up</NuxtLink>
          </span>
        </div>

        <!-- Divider -->
        <div class="signin-page__divider">
          <span class="signin-page__divider-line"></span>
          <span class="signin-page__divider-text">Or Sign in with</span>
          <span class="signin-page__divider-line"></span>
        </div>

        <!-- Social Icons Row (5 Buttons) -->
        <div class="signin-page__social-row">
          <!-- 1. Discord -->
          <button type="button" class="signin-page__social-btn" @click="handleSocialSignIn('Discord')" title="Sign in with Discord">
            <svg width="18" height="14" viewBox="0 0 71 55" fill="currentColor">
              <path d="M60.1 4.9A58.5 58.5 0 0 0 45.8.4a.2.2 0 0 0-.2.1 40.7 40.7 0 0 0-1.8 3.7 54 54 0 0 0-16.2 0A37.7 37.7 0 0 0 25.8.5a.2.2 0 0 0-.2-.1A58.4 58.4 0 0 0 11.4 4.9a.2.2 0 0 0-.1.1C1.7 19.1-.9 33 .3 46.7a.2.2 0 0 0 .1.2 58.8 58.8 0 0 0 17.7 8.9.2.2 0 0 0 .3-.1 42 42 0 0 0 3.6-5.9.2.2 0 0 0-.1-.3 38.7 38.7 0 0 1-5.5-2.6.2.2 0 0 1 0-.4l1.1-.9a.2.2 0 0 1 .2 0c11.6 5.3 24.1 5.3 35.5 0a.2.2 0 0 1 .2 0l1.1.9a.2.2 0 0 1 0 .4 36 36 0 0 1-5.5 2.6.2.2 0 0 0-.1.3 47 47 0 0 0 3.6 5.9c.1.1.2.2.3.1a58.6 58.6 0 0 0 17.8-8.9.2.2 0 0 0 .1-.2c1.5-15.6-2.5-29.4-10.7-41.5a.2.2 0 0 0-.2-.2zM23.7 38.3c-3.5 0-6.4-3.2-6.4-7.1 0-4 2.8-7.1 6.4-7.1 3.6 0 6.5 3.2 6.4 7.1 0 3.9-2.8 7.1-6.4 7.1zm23.6 0c-3.5 0-6.4-3.2-6.4-7.1 0-4 2.8-7.1 6.4-7.1 3.6 0 6.5 3.2 6.4 7.1 0 3.9-2.8 7.1-6.4 7.1z"/>
            </svg>
          </button>

          <!-- 2. Steam -->
          <button type="button" class="signin-page__social-btn" @click="handleSocialSignIn('Steam')" title="Sign in with Steam">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142v-.052c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.03 4.524 4.524s-2.03 4.524-4.524 4.524h-.105l-4.076 2.911c.002.046.006.092.006.139 0 1.876-1.52 3.4-3.4 3.4-1.468 0-2.721-.933-3.195-2.238L.429 15.357C1.862 20.311 6.497 24 11.979 24c6.627 0 12-5.373 12-12s-5.373-12-12-12z"/>
            </svg>
          </button>

          <!-- 3. Epic Games -->
          <button type="button" class="signin-page__social-btn" @click="handleSocialSignIn('Epic Games')" title="Sign in with Epic Games">
            <svg width="16" height="18" viewBox="0 0 24 28" fill="currentColor">
              <path d="M12 0L0 4.5v19L12 28l12-4.5v-19L12 0zm8.8 19.8l-8.8 3.3-8.8-3.3V7.2l8.8-3.3 8.8 3.3v12.6z"/>
            </svg>
          </button>

          <!-- 4. Riot Games -->
          <button type="button" class="signin-page__social-btn" @click="handleSocialSignIn('Riot Games')" title="Sign in with Riot Games">
            <svg width="18" height="16" viewBox="0 0 24 20" fill="currentColor">
              <path d="M13.8 0L0 6.5l3.1 11.5L24 13.5 13.8 0zm-1.5 4.5l5.2 6.8-9.8 2.6-1.8-6.6 6.4-2.8z"/>
            </svg>
          </button>

          <!-- 5. Google -->
          <button type="button" class="signin-page__social-btn" @click="handleSocialSignIn('Google')" title="Sign in with Google">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
          </button>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useAuthStore } from '~/stores/auth'
import { useDashboardStore } from '~/stores/dashboard'

const authStore = useAuthStore()
const dashboardStore = useDashboardStore()
const router = useRouter()
const route = useRoute()

const email = ref('')
const password = ref('')
const showPassword = ref(false)

useHead({ title: 'Sign In — QueueUp' })

onMounted(() => {
  authStore.clearError()
  authStore.init()

  // Handle OAuth callback parameters (if returned from backend redirect)
  if (route.query.token && route.query.user) {
    try {
      const user = JSON.parse(decodeURIComponent(route.query.user as string))
      authStore.setSession(route.query.token as string, user)
      dashboardStore.setActiveTab('Home')
      const isNew = route.query.newUser === 'true' ? '?newUser=true' : ''
      navigateTo(`/dashboard${isNew}`)
      return
    } catch (e) {
      authStore.error = 'Failed to parse social login session.'
    }
  }

  if (route.query.error) {
    authStore.error = route.query.error as string
  }

  if (authStore.isAuthenticated) {
    router.push('/dashboard')
  }
})

async function handleSignIn() {
  if (!email.value.trim() || !password.value.trim()) {
    authStore.error = 'Please enter your email and password.'
    return
  }

  const success = await authStore.login(email.value.trim(), password.value.trim())
  if (success) {
    dashboardStore.setActiveTab('Home')
    const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '/dashboard'
    navigateTo(redirect)
  }
}

function handleForgotPassword() {
  alert('Password reset link will be sent to your email address.')
}

function handleSocialSignIn(provider: string) {
  authStore.clearError()
  const cleanKey = provider.toLowerCase().replace(/\s+/g, '')
  // Redirect to the Laravel OAuth endpoint, which sends the user to the
  // real provider's login screen and links the account on callback.
  window.location.href = `http://localhost:8000/api/auth/${cleanKey}/redirect`
}
</script>

<style scoped>
/* ── Page Layout ─────────────────────────────────────── */
.signin-page {
  min-height: 100vh;
  background: #0d0e17;
  color: #ffffff;
  display: flex;
  flex-direction: column;
  font-family: inherit;
}

/* ── Top Header ──────────────────────────────────────── */
.signin-page__header {
  height: 60px;
  padding: 0 28px;
  display: flex;
  align-items: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.signin-page__logo {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
}

.signin-page__logo-text {
  font-size: 18px;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: -0.3px;
}

.signin-page__logo-badge {
  font-size: 10px;
  font-weight: 700;
  color: #8b8ea8;
  background: rgba(255, 255, 255, 0.06);
  padding: 2px 6px;
  border-radius: 4px;
  vertical-align: super;
}

/* ── Main Centered Box ───────────────────────────────── */
.signin-page__main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}

.signin-page__box {
  width: 100%;
  max-width: 410px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* ── Error Banner ────────────────────────────────────── */
.signin-page__error {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(239, 68, 68, 0.12);
  border: 1px solid rgba(239, 68, 68, 0.3);
  color: #f87171;
  padding: 10px 14px;
  border-radius: 8px;
  font-size: 13px;
}

/* ── Form & Inputs ──────────────────────────────────── */
.signin-page__form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.signin-page__field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.signin-page__label {
  font-size: 12px;
  font-weight: 600;
  color: #8b8ea8;
}

.signin-page__input {
  width: 100%;
  background: #181928;
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 7px;
  padding: 11px 14px;
  color: #ffffff;
  font-size: 14px;
  outline: none;
  font-family: inherit;
  transition: border-color 0.15s, box-shadow 0.15s;
}

.signin-page__input:focus {
  border-color: #5865f2;
  box-shadow: 0 0 0 3px rgba(88, 101, 242, 0.15);
}

.signin-page__password-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.signin-page__input--password {
  padding-right: 40px;
}

.signin-page__eye-btn {
  position: absolute;
  right: 12px;
  background: none;
  border: none;
  color: #5a5c78;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  transition: color 0.15s;
}

.signin-page__eye-btn:hover {
  color: #ffffff;
}

/* ── Submit Button ──────────────────────────────────── */
.signin-page__submit-btn {
  width: 100%;
  background: #4044ed;
  color: #ffffff;
  border: none;
  border-radius: 7px;
  padding: 12px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
  transition: background 0.15s;
  margin-top: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.signin-page__submit-btn:hover:not(:disabled) {
  background: #3538c9;
}

.signin-page__submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.signin-page__spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* ── reCAPTCHA Disclaimer ────────────────────────────── */
.signin-page__recaptcha-text {
  font-size: 10.5px;
  color: #5a5c78;
  line-height: 1.45;
}

.signin-page__recaptcha-link {
  color: #10b981;
  text-decoration: none;
}

.signin-page__recaptcha-link:hover {
  text-decoration: underline;
}

/* ── Links Row ───────────────────────────────────────── */
.signin-page__links-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12.5px;
  margin-top: 2px;
}

.signin-page__link-btn {
  background: none;
  border: none;
  color: #8b8ea8;
  cursor: pointer;
  padding: 0;
  font-family: inherit;
  font-size: 12.5px;
  transition: color 0.15s;
}

.signin-page__link-btn:hover {
  color: #ffffff;
}

.signin-page__link-group {
  color: #8b8ea8;
}

.signin-page__signup-link {
  color: #ffffff;
  text-decoration: none;
  font-weight: 600;
  margin-left: 2px;
  transition: color 0.15s;
}

.signin-page__signup-link:hover {
  color: #4044ed;
}

/* ── Divider ─────────────────────────────────────────── */
.signin-page__divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 14px 0 6px;
}

.signin-page__divider-line {
  flex: 1;
  height: 1px;
  background: rgba(255, 255, 255, 0.08);
}

.signin-page__divider-text {
  font-size: 11.5px;
  color: #5a5c78;
  white-space: nowrap;
}

/* ── Social Buttons Row (5 Buttons) ─────────────────── */
.signin-page__social-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.signin-page__social-btn {
  flex: 1;
  height: 42px;
  background: #181928;
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 7px;
  color: #8b8ea8;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.15s, color 0.15s, border-color 0.15s;
}

.signin-page__social-btn:hover {
  background: #23253b;
  color: #ffffff;
  border-color: rgba(255, 255, 255, 0.15);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

@media (max-width: 420px) {
  .signin-page__header {
    padding: 0 16px;
  }

  .signin-page__main {
    padding: 24px 16px;
  }

  .signin-page__input {
    font-size: 16px;
  }

  .signin-page__social-row {
    flex-wrap: wrap;
  }

  .signin-page__social-btn {
    flex: 1 1 30%;
  }
}
</style>
