<template>
  <q-page class="login-page">
    <div class="login-page__glow"></div>
    <div class="login-page__card">
      <div class="login-page__logo">
        <span class="login-page__logo-icon">⚡</span>
        <div>
          <div class="login-page__logo-title">QueueUp Admin</div>
          <div class="login-page__logo-sub">Control Center</div>
        </div>
      </div>

      <div v-if="error" class="login-page__error">
        <q-icon name="warning" size="16px" />
        {{ error }}
      </div>

      <q-form @submit="handleLogin" class="login-page__form">
        <div class="login-page__field">
          <label class="login-page__label">Admin Email</label>
          <q-input
            v-model="email"
            type="email"
            placeholder="admin@queueup.gg"
            dark
            filled
            dense
            class="login-page__input"
            bg-color="transparent"
          />
        </div>
        <div class="login-page__field">
          <label class="login-page__label">Password</label>
          <q-input
            v-model="password"
            :type="showPass ? 'text' : 'password'"
            placeholder="••••••••"
            dark
            filled
            dense
            class="login-page__input"
          >
            <template #append>
              <q-icon
                :name="showPass ? 'visibility_off' : 'visibility'"
                class="cursor-pointer"
                color="grey-5"
                @click="showPass = !showPass"
              />
            </template>
          </q-input>
        </div>

        <q-btn
          type="submit"
          label="Sign In to Admin"
          :loading="loading"
          class="login-page__btn full-width"
          no-caps
          unelevated
        />
      </q-form>

      <div class="login-page__hint">
        <q-icon name="shield" size="14px" color="purple-4" />
        Restricted to administrators only
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { api } from '../services/api.js'

const router = useRouter()
const email = ref('admin@queueup.gg')
const password = ref('')
const showPass = ref(false)
const loading = ref(false)
const error = ref('')

async function handleLogin() {
  loading.value = true
  error.value = ''
  try {
    const res = await api.login(email.value, password.value)
    if (res.user?.role !== 'admin') {
      error.value = 'Access denied. Admin accounts only.'
      loading.value = false
      return
    }
    localStorage.setItem('queueup_admin_token', res.token)
    localStorage.setItem('queueup_admin_email', res.user.email)
    router.push('/')
  } catch (err) {
    error.value = err?.message || 'Invalid credentials.'
  }
  loading.value = false
}
</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #07070f;
  position: relative;
  overflow: hidden;
}

.login-page__glow {
  position: absolute;
  top: 20%;
  left: 50%;
  transform: translateX(-50%);
  width: 600px;
  height: 400px;
  background: radial-gradient(ellipse, rgba(124,58,237,0.12) 0%, transparent 70%);
  pointer-events: none;
}

.login-page__card {
  width: 100%;
  max-width: 400px;
  background: rgba(17,17,28,0.9);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 16px;
  padding: 40px 36px;
  backdrop-filter: blur(20px);
  position: relative;
  z-index: 1;
}

.login-page__logo {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 32px;
}

.login-page__logo-icon {
  font-size: 32px;
  background: rgba(124,58,237,0.15);
  width: 52px;
  height: 52px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  border: 1px solid rgba(124,58,237,0.3);
}

.login-page__logo-title {
  font-size: 20px;
  font-weight: 800;
  color: #fff;
  letter-spacing: -0.3px;
}

.login-page__logo-sub {
  font-size: 12px;
  color: rgba(255,255,255,0.35);
  margin-top: 2px;
  letter-spacing: 0.5px;
}

.login-page__error {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(239,68,68,0.1);
  border: 1px solid rgba(239,68,68,0.2);
  border-radius: 8px;
  padding: 10px 14px;
  font-size: 13px;
  color: #f87171;
  margin-bottom: 20px;
}

.login-page__form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.login-page__field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.login-page__label {
  font-size: 12px;
  font-weight: 600;
  color: rgba(255,255,255,0.5);
  letter-spacing: 0.3px;
}

.login-page__btn {
  background: linear-gradient(135deg, #7c3aed, #6366f1) !important;
  color: #fff !important;
  font-size: 14px;
  font-weight: 600;
  border-radius: 10px !important;
  padding: 12px !important;
  margin-top: 8px;
}

.login-page__hint {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-top: 20px;
  font-size: 11px;
  color: rgba(255,255,255,0.2);
  justify-content: center;
}
</style>
