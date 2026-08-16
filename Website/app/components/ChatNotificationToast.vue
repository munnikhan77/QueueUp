<template>
  <Teleport to="body">
    <Transition name="chat-toast">
      <button
        v-if="chatStore.notification"
        :key="chatStore.notification.id"
        class="chat-toast"
        @click="openIt"
      >
        <img
          v-if="chatStore.notification.senderAvatar"
          :src="chatStore.notification.senderAvatar"
          alt=""
          class="chat-toast__avatar chat-toast__avatar--image"
        />
        <div v-else class="chat-toast__avatar" :style="{ background: chatStore.notification.senderColor }">
          {{ chatStore.notification.senderInitial }}
        </div>
        <div class="chat-toast__body">
          <div class="chat-toast__name">{{ chatStore.notification.senderName }}</div>
          <div class="chat-toast__text">{{ chatStore.notification.body }}</div>
        </div>
        <span class="chat-toast__close" @click.stop="dismiss">✕</span>
      </button>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { watch, onMounted } from 'vue'
import { useChatStore } from '~/stores/chat'
import { useAuthStore } from '~/stores/auth'

const chatStore = useChatStore()
const authStore = useAuthStore()

// This component is mounted globally (app.vue), so it's the one reliable
// place to subscribe to every conversation's channel as soon as a session
// exists — rather than only once the user happens to visit the Chats tab,
// which would mean no new-message notifications anywhere else in the app
// until they'd opened Chats at least once this session. Done here (not in
// the auth plugin) because plugins run in filename order and $echo isn't
// registered yet when the auth plugin runs.
onMounted(() => {
  if (authStore.isAuthenticated && chatStore.conversations.length === 0) {
    chatStore.fetchConversations()
  }
})

watch(
  () => authStore.isAuthenticated,
  (isAuthenticated) => {
    if (isAuthenticated) chatStore.fetchConversations()
  }
)

let autoDismissTimer: ReturnType<typeof setTimeout> | null = null

watch(
  () => chatStore.notification?.id,
  (id) => {
    if (autoDismissTimer) clearTimeout(autoDismissTimer)
    if (id != null) {
      autoDismissTimer = setTimeout(() => chatStore.dismissNotification(id), 6000)
    }
  }
)

function dismiss() {
  if (chatStore.notification) chatStore.dismissNotification(chatStore.notification.id)
}

async function openIt() {
  const conversationId = chatStore.notification?.conversationId
  if (conversationId == null) return
  await chatStore.openConversation(conversationId)
  await navigateTo('/chat')
}
</script>

<style scoped>
.chat-toast {
  position: fixed;
  top: 20px;
  right: 20px;
  left: 20px;
  margin-left: auto;
  z-index: 99999;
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
    top: 12px;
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
  font-size: 15px;
  font-weight: 700;
  color: #ffffff;
}

.chat-toast__avatar--image {
  object-fit: cover;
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
