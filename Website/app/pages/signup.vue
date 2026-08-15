<template>
  <div class="auth-page">
    <!-- Background Glow -->
    <div class="auth-page__glow"></div>
    <div class="auth-page__glow-secondary"></div>

    <div class="auth-page__container">
      <!-- Logo -->
      <NuxtLink to="/" class="auth-page__logo">
        <svg width="36" height="36" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7 5L3 15L7 25" stroke="url(#as1)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M14 5L10 15L14 25" stroke="url(#as2)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M21 5L17 15L21 25" stroke="url(#as3)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <defs>
            <linearGradient id="as1" x1="3" y1="5" x2="7" y2="25" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#7C3AED"/>
              <stop offset="100%" stop-color="#6366F1"/>
            </linearGradient>
            <linearGradient id="as2" x1="10" y1="5" x2="14" y2="25" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#6366F1"/>
              <stop offset="100%" stop-color="#06B6D4"/>
            </linearGradient>
            <linearGradient id="as3" x1="17" y1="5" x2="21" y2="25" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#06B6D4"/>
              <stop offset="100%" stop-color="#10B981"/>
            </linearGradient>
          </defs>
        </svg>
        <span class="auth-page__logo-text">QueueUp</span>
      </NuxtLink>

      <!-- Card -->
      <div class="auth-page__card">
        <div class="auth-page__header">
          <h1 class="auth-page__title">Create your account</h1>
          <p class="auth-page__subtitle">Join thousands of gamers finding their squad</p>
        </div>

        <!-- Error Alert -->
        <div v-if="authStore.error" class="auth-page__alert">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <line x1="15" y1="9" x2="9" y2="15"/>
            <line x1="9" y1="9" x2="15" y2="15"/>
          </svg>
          {{ authStore.error }}
        </div>

        <form class="auth-page__form" @submit.prevent="handleSignup">
          <AuthInput
            v-model="username"
            label="Username"
            type="text"
            placeholder="StormRider"
            autocomplete="username"
            input-id="signup-username"
          >
            <template #icon>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </template>
          </AuthInput>

          <AuthInput
            v-model="email"
            label="Email"
            type="email"
            placeholder="you@example.com"
            autocomplete="email"
            input-id="signup-email"
          >
            <template #icon>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
            </template>
          </AuthInput>

          <AuthInput
            v-model="password"
            label="Password"
            type="password"
            placeholder="Min. 6 characters"
            autocomplete="new-password"
            input-id="signup-password"
          >
            <template #icon>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
            </template>
          </AuthInput>

          <!-- Password Strength -->
          <div v-if="password" class="auth-page__strength">
            <div class="auth-page__strength-bars">
              <div
                v-for="n in 4"
                :key="n"
                class="auth-page__strength-bar"
                :class="{ [`auth-page__strength-bar--${strengthLevel}`]: n <= strengthScore }"
              ></div>
            </div>
            <span class="auth-page__strength-text" :class="`auth-page__strength-text--${strengthLevel}`">
              {{ strengthLabel }}
            </span>
          </div>

          <AuthInput
            v-model="confirmPassword"
            label="Confirm Password"
            type="password"
            placeholder="Re-enter your password"
            autocomplete="new-password"
            input-id="signup-confirm"
            :error="confirmError"
          >
            <template #icon>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 11 12 14 22 4"/>
                <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
              </svg>
            </template>
          </AuthInput>

          <label class="auth-page__terms">
            <input type="checkbox" v-model="agreeTerms" class="auth-page__checkbox" />
            <span class="auth-page__checkmark"></span>
            I agree to the <a href="#" class="auth-page__link-inline">Terms of Service</a> and <a href="#" class="auth-page__link-inline">Privacy Policy</a>
          </label>

          <button
            type="submit"
            class="auth-page__submit"
            :class="{ 'auth-page__submit--loading': authStore.isLoading }"
            :disabled="authStore.isLoading"
          >
            <span v-if="authStore.isLoading" class="auth-page__spinner"></span>
            <span v-else>Create Account</span>
          </button>
        </form>

        <div class="auth-page__divider">
          <span class="auth-page__divider-line"></span>
          <span class="auth-page__divider-text">or sign up with</span>
          <span class="auth-page__divider-line"></span>
        </div>

        <div class="auth-page__social">
          <button class="auth-page__social-btn" type="button" @click="handleSocialSignUp('Google')">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            Google
          </button>
          <button class="auth-page__social-btn" type="button" @click="handleSocialSignUp('Discord')">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z" fill="#5865F2"/>
            </svg>
            Discord
          </button>
          <button class="auth-page__social-btn" type="button" @click="handleSocialSignUp('Steam')">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142v-.052c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.03 4.524 4.524s-2.03 4.524-4.524 4.524h-.105l-4.076 2.911c.002.046.006.092.006.139 0 1.876-1.52 3.4-3.4 3.4-1.468 0-2.721-.933-3.195-2.238L.429 15.357C1.862 20.311 6.497 24 11.979 24c6.627 0 12-5.373 12-12s-5.373-12-12-12z" fill="#66c0f4"/>
            </svg>
            Steam
          </button>
        </div>

        <p class="auth-page__footer">
          Already have an account?
          <NuxtLink to="/login" class="auth-page__link">Sign in</NuxtLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '~/stores/auth'
import { useDashboardStore } from '~/stores/dashboard'

const authStore = useAuthStore()
const router = useRouter()

const username = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const agreeTerms = ref(false)

useHead({ title: 'Create Account — QueueUp' })

onMounted(() => {
  authStore.clearError()
  authStore.init()
  if (authStore.isAuthenticated) {
    router.push('/dashboard')
  }
})

const confirmError = computed(() => {
  if (confirmPassword.value && confirmPassword.value !== password.value) {
    return 'Passwords do not match'
  }
  return ''
})

const strengthScore = computed(() => {
  let score = 0
  if (password.value.length >= 6) score++
  if (/[A-Z]/.test(password.value)) score++
  if (/[0-9]/.test(password.value)) score++
  if (/[^A-Za-z0-9]/.test(password.value)) score++
  return score
})

const strengthLevel = computed(() => {
  if (strengthScore.value <= 1) return 'weak'
  if (strengthScore.value <= 2) return 'fair'
  if (strengthScore.value <= 3) return 'good'
  return 'strong'
})

const strengthLabel = computed(() => {
  if (strengthScore.value <= 1) return 'Weak'
  if (strengthScore.value <= 2) return 'Fair'
  if (strengthScore.value <= 3) return 'Good'
  return 'Strong'
})

async function handleSignup() {
  authStore.clearError()

  if (!username.value || !email.value || !password.value || !confirmPassword.value) {
    authStore.error = 'Please fill in all fields.'
    return
  }
  if (password.value.length < 6) {
    authStore.error = 'Password must be at least 6 characters.'
    return
  }
  if (password.value !== confirmPassword.value) {
    authStore.error = 'Passwords do not match.'
    return
  }
  if (!agreeTerms.value) {
    authStore.error = 'You must agree to the Terms and Privacy Policy.'
    return
  }

  const success = await authStore.signup(username.value, email.value, password.value)
  if (success) {
    const dashboardStore = useDashboardStore()
    dashboardStore.setActiveTab('Find Teammates')
    navigateTo('/dashboard')
  }
}

function handleSocialSignUp(provider: string) {
  authStore.clearError()
  const cleanKey = provider.toLowerCase().replace(/\s+/g, '')
  // Redirect to the Laravel OAuth endpoint, which sends the user to the
  // real provider's login screen and links the account on callback.
  window.location.href = `http://localhost:8000/api/auth/${cleanKey}/redirect`
}
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg);
  position: relative;
  overflow: hidden;
  padding: 40px 20px;
}

.auth-page__glow {
  position: absolute;
  top: -10%;
  right: 25%;
  width: 600px;
  height: 500px;
  background: radial-gradient(ellipse at center, rgba(6, 182, 212, 0.1) 0%, transparent 70%);
  pointer-events: none;
}

.auth-page__glow-secondary {
  position: absolute;
  bottom: -5%;
  left: 15%;
  width: 500px;
  height: 400px;
  background: radial-gradient(ellipse at center, rgba(124, 58, 237, 0.1) 0%, transparent 70%);
  pointer-events: none;
}

.auth-page__container {
  width: 100%;
  max-width: 420px;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 1;
}

.auth-page__logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  margin-bottom: 32px;
}

.auth-page__logo-text {
  font-size: 22px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: -0.3px;
}

.auth-page__card {
  width: 100%;
  background: rgba(17, 17, 24, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 36px 32px;
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}

.auth-page__header {
  text-align: center;
  margin-bottom: 28px;
}

.auth-page__title {
  font-size: 24px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 6px;
}

.auth-page__subtitle {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.45);
}

.auth-page__alert {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.2);
  border-radius: 10px;
  padding: 10px 14px;
  font-size: 13px;
  color: #f87171;
  margin-bottom: 20px;
}

.auth-page__form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.auth-page__strength {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: -6px;
}

.auth-page__strength-bars {
  display: flex;
  gap: 4px;
  flex: 1;
}

.auth-page__strength-bar {
  height: 4px;
  flex: 1;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.08);
  transition: background 0.3s ease;
}

.auth-page__strength-bar--weak {
  background: #ef4444;
}

.auth-page__strength-bar--fair {
  background: #f97316;
}

.auth-page__strength-bar--good {
  background: #eab308;
}

.auth-page__strength-bar--strong {
  background: #10b981;
}

.auth-page__strength-text {
  font-size: 11px;
  font-weight: 500;
  min-width: 44px;
}

.auth-page__strength-text--weak { color: #ef4444; }
.auth-page__strength-text--fair { color: #f97316; }
.auth-page__strength-text--good { color: #eab308; }
.auth-page__strength-text--strong { color: #10b981; }

.auth-page__terms {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  position: relative;
  padding-left: 24px;
  line-height: 1.5;
}

.auth-page__checkbox {
  position: absolute;
  opacity: 0;
  cursor: pointer;
  width: 0;
  height: 0;
}

.auth-page__checkmark {
  position: absolute;
  left: 0;
  top: 2px;
  width: 16px;
  height: 16px;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.04);
  transition: all 0.2s ease;
}

.auth-page__checkbox:checked ~ .auth-page__checkmark {
  background: #7c3aed;
  border-color: #7c3aed;
}

.auth-page__checkbox:checked ~ .auth-page__checkmark::after {
  content: '';
  position: absolute;
  left: 4px;
  top: 1px;
  width: 5px;
  height: 9px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.auth-page__link-inline {
  color: #7c3aed;
  text-decoration: none;
  font-weight: 500;
}

.auth-page__link-inline:hover {
  color: #a78bfa;
}

.auth-page__submit {
  width: 100%;
  padding: 13px;
  font-size: 15px;
  font-weight: 600;
  color: #ffffff;
  background: linear-gradient(135deg, #7c3aed, #6366f1);
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.25s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 4px;
}

.auth-page__submit:hover:not(:disabled) {
  background: linear-gradient(135deg, #6d28d9, #4f46e5);
  transform: translateY(-1px);
  box-shadow: 0 8px 24px rgba(124, 58, 237, 0.4);
}

.auth-page__submit--loading {
  opacity: 0.85;
  cursor: not-allowed;
}

.auth-page__spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.auth-page__divider {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 24px 0;
}

.auth-page__divider-line {
  flex: 1;
  height: 1px;
  background: rgba(255, 255, 255, 0.08);
}

.auth-page__divider-text {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.3);
  white-space: nowrap;
}

.auth-page__social {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}

.auth-page__social-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px;
  font-size: 13px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.7);
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.auth-page__social-btn:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.18);
  color: #ffffff;
}

.auth-page__footer {
  text-align: center;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.45);
  margin-top: 24px;
}

.auth-page__link {
  color: #7c3aed;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.auth-page__link:hover {
  color: #a78bfa;
}

@media (max-width: 420px) {
  .auth-page {
    padding: 24px 12px;
  }

  .auth-page__card {
    padding: 24px 18px;
  }

  .auth-page__social {
    grid-template-columns: 1fr;
  }
}
</style>
