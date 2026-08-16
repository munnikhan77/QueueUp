<template>
  <Teleport to="body">
    <Transition name="chat-toast">
      <button
        v-if="notificationsStore.toast"
        :key="notificationsStore.toast.id"
        class="chat-toast"
        @click="openIt"
      >
        <div class="chat-toast__avatar">
          🔔
        </div>
        <div class="chat-toast__body">
          <div class="chat-toast__name">{{ notificationsStore.toast.title }}</div>
          <div class="chat-toast__text">{{ notificationsStore.toast.body }}</div>
        </div>
        <span class="chat-toast__close" @click.stop="dismiss">✕</span>
      </button>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { watch, onMounted } from 'vue'
import { useNotificationsStore } from '~/stores/notifications'
import { useAuthStore } from '~/stores/auth'

const notificationsStore = useNotificationsStore()
const authStore = useAuthStore()

// Mounted globally (app.vue), same reasoning as ChatNotificationToast: the
// one reliable place to subscribe as soon as a session exists, after $echo
// has been registered by the plugin.
onMounted(() => {
  if (authStore.isAuthenticated) {
    notificationsStore.fetch()
    notificationsStore.subscribe()
  }
})

watch(
  () => authStore.isAuthenticated,
  (isAuthenticated) => {
    if (isAuthenticated) {
      notificationsStore.fetch()
      notificationsStore.subscribe()
    }
  }
)

let autoDismissTimer: ReturnType<typeof setTimeout> | null = null

watch(
  () => notificationsStore.toast?.id,
  (id) => {
    if (autoDismissTimer) clearTimeout(autoDismissTimer)
    if (id != null) {
      autoDismissTimer = setTimeout(() => notificationsStore.dismissToast(id), 6000)
    }
  }
)

function dismiss() {
  if (notificationsStore.toast) notificationsStore.dismissToast(notificationsStore.toast.id)
}

async function openIt() {
  const toast = notificationsStore.toast
  if (!toast) return
  notificationsStore.markRead(toast.id)
  notificationsStore.dismissToast(toast.id)
  await navigateTo('/dashboard')
}
</script>

<style scoped>
.chat-toast {
  position: fixed;
  top: 92px;
  right: 20px;
  left: 20px;
  margin-left: auto;
  z-index: 99998;
  display: flex;
  align-items: center;
  gap: 12px;
  background: #1a1b2e;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 12px 14px;
  max-width: 340px;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.5);
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  color: inherit;
}

@media (max-width: 400px) {
  .chat-toast {
    top: 76px;
    right: 12px;
    left: 12px;
  }
}

.chat-toast:hover {
  border-color: rgba(255, 255, 255, 0.2);
}

.chat-toast__avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  background: rgba(245, 158, 11, 0.15);
}

.chat-toast__body {
  min-width: 0;
  flex: 1;
}

.chat-toast__name {
  font-size: 13px;
  font-weight: 700;
  color: #ffffff;
  margin-bottom: 2px;
}

.chat-toast__text {
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.6);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.chat-toast__close {
  flex-shrink: 0;
  color: rgba(255, 255, 255, 0.35);
  font-size: 13px;
  padding: 4px;
  transition: color 0.15s;
}

.chat-toast__close:hover {
  color: #ffffff;
}

.chat-toast-enter-active,
.chat-toast-leave-active {
  transition: all 0.25s ease;
}

.chat-toast-enter-from {
  opacity: 0;
  transform: translateY(-12px);
}

.chat-toast-leave-to {
  opacity: 0;
  transform: translateX(20px);
}
</style>
