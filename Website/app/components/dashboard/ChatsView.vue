<template>
  <div class="chats-container">
    <!-- Top Mobile Promo Banner -->

    <!-- Main Chats Grid Layout -->
    <div class="chats-layout">
      <!-- Left Sidebar: Conversations List -->
      <div class="chats-sidebar">
        <h2 class="chats-sidebar__title">Chats</h2>

        <div v-if="chatStore.loadingConversations" class="chats-empty-state">Loading chats…</div>
        <div v-else-if="chatStore.conversations.length === 0" class="chats-empty-state">
          No conversations yet. Message someone from a squad post to start one.
        </div>
        <div v-else class="chats-list">
          <div
            v-for="chat in chatStore.conversations"
            :key="chat.id"
            class="chats-item"
            :class="{ 'chats-item--active': chatStore.activeConversationId === chat.id }"
            @click="chatStore.openConversation(chat.id)"
          >
            <div class="chats-item__avatar-wrap">
              <div
                class="chats-item__avatar"
                :style="{ background: chat.otherUser?.color || '#10b981' }"
              >
                <span>{{ chat.otherUser?.initial || '?' }}</span>
              </div>
            </div>

            <div class="chats-item__info">
              <div class="chats-item__top">
                <span class="chats-item__name">{{ chat.otherUser?.name || 'Unknown' }}</span>
                <span class="chats-item__time">{{ formatTime(chat.lastMessageAt) }}</span>
              </div>
              <p class="chats-item__msg">{{ chat.lastMessage || 'Say hello 👋' }}</p>
            </div>

            <span v-if="chat.unreadCount > 0" class="chats-item__unread-badge">{{ chat.unreadCount }}</span>
          </div>
        </div>
      </div>

      <!-- Right Active Chat View -->
      <div class="chats-main">
        <template v-if="activeChat">
          <!-- Active Chat Header -->
          <div class="chats-header">
            <div class="chats-header__left">
              <div class="chats-item__avatar-wrap">
                <div
                  class="chats-item__avatar"
                  :style="{ background: activeChat.otherUser?.color || '#10b981' }"
                >
                  <span>{{ activeChat.otherUser?.initial || '?' }}</span>
                </div>
              </div>
              <div>
                <div class="chats-header__name">{{ activeChat.otherUser?.name || 'Unknown' }}</div>
              </div>
            </div>
          </div>

          <!-- Chat Messages Area -->
          <div ref="messagesEl" class="chats-messages">
            <div v-if="chatStore.loadingMessages" class="chats-empty-state">Loading messages…</div>
            <div v-else-if="chatStore.activeMessages.length === 0" class="chats-empty-state">
              No messages yet — say hello!
            </div>

            <!-- Messages Stream -->
            <div
              v-for="msg in chatStore.activeMessages"
              :key="msg.id"
              class="chats-bubble-wrap"
              :class="{ 'chats-bubble-wrap--sent': msg.isMine }"
            >
              <div
                v-if="!msg.isMine"
                class="chats-item__avatar chats-bubble-avatar"
                :style="{ background: msg.sender.color || '#10b981' }"
              >
                <span>{{ msg.sender.initial }}</span>
              </div>

              <div class="chats-bubble" :class="{ 'chats-bubble--mine': msg.isMine }">
                <div class="chats-bubble__text">{{ msg.body }}</div>
                <div class="chats-bubble__time">{{ formatTime(msg.createdAt) }}</div>
              </div>
            </div>
          </div>

          <!-- Bottom Message Input -->
          <div class="chats-input-area">
            <div class="chats-input-wrap">
              <input
                type="text"
                v-model="newMessage"
                placeholder="Type your message..."
                class="chats-input"
                @keyup.enter="sendMessage"
              />
              <div class="chats-input-actions">
                <button class="chats-send-btn" @click="sendMessage" title="Send">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </template>

        <div v-else class="chats-empty-main">
          Select a conversation to start chatting.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useChatStore } from '~/stores/chat'

const props = defineProps<{
  // Real user id to open (or start) a conversation with.
  openChatWith?: { userId: number | string; name: string; initial: string; avatarBg?: string } | null
}>()

const chatStore = useChatStore()
const newMessage = ref('')
const messagesEl = ref<HTMLElement | null>(null)

const activeChat = computed(() =>
  chatStore.conversations.find((c) => c.id === chatStore.activeConversationId) || null
)

function formatTime(iso: string | null) {
  if (!iso) return ''
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
}

async function scrollToBottom() {
  await nextTick()
  if (messagesEl.value) messagesEl.value.scrollTop = messagesEl.value.scrollHeight
}

async function sendMessage() {
  const body = newMessage.value.trim()
  if (!body) return
  newMessage.value = ''
  await chatStore.sendMessage(body)
  scrollToBottom()
}

// Open (or start) a conversation with a specific real user when requested
// from elsewhere in the dashboard (e.g. the "Chat" button on a squad post).
async function injectChatWith(person: { userId: number | string; name: string; initial: string; avatarBg?: string }) {
  await chatStore.startConversationWith(person.userId)
  scrollToBottom()
}

watch(() => chatStore.activeMessages.length, () => scrollToBottom())

onMounted(async () => {
  await chatStore.fetchConversations()
  if (props.openChatWith) await injectChatWith(props.openChatWith)
})

watch(() => props.openChatWith, (val) => {
  if (val) injectChatWith(val)
})

onBeforeUnmount(() => {
  chatStore.closeActiveConversation()
})
</script>

<style scoped>
/* ── Container Layout ────────────────────────────────── */
.chats-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  height: calc(100vh - 120px);
  min-height: 650px;
}

/* ── Top Promo Banner ────────────────────────────────── */
.chats-banner {
  background: #161722;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 10px;
  padding: 10px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.chats-banner__left {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
}

.chats-banner__right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.chats-banner__btn-download {
  background: #4044ed;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 6px 14px;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.18s;
}

.chats-banner__btn-download:hover {
  background: #3337db;
}

.chats-banner__btn-close {
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  padding: 4px;
  font-size: 14px;
}

/* ── Chats Main 2-Column Grid ────────────────────────── */
.chats-layout {
  display: grid;
  grid-template-columns: 300px 1fr;
  background: #11121a;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
  flex: 1;
  overflow: hidden;
}

@media (max-width: 800px) {
  .chats-layout {
    grid-template-columns: 1fr;
  }
}

/* ── Left Sidebar (Conversations List) ────────────────── */
.chats-sidebar {
  border-right: 1px solid rgba(255, 255, 255, 0.06);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: #11121a;
}

.chats-sidebar__title {
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
}

.chats-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  overflow-y: auto;
}

.chats-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.18s ease;
}

.chats-item:hover {
  background: rgba(255, 255, 255, 0.03);
}

.chats-item--active {
  background: rgba(64, 68, 237, 0.15) !important;
  border: 1px solid rgba(64, 68, 237, 0.25);
}

.chats-item__avatar-wrap {
  position: relative;
  flex-shrink: 0;
}

.chats-item__avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
  overflow: hidden;
}

.chats-item__avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.chats-item__online-dot {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: #22c55e;
  border: 2px solid #11121a;
}

.chats-item__info {
  flex: 1;
  min-width: 0;
}

.chats-item__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 2px;
}

.chats-item__name {
  font-size: 14px;
  font-weight: 600;
  color: #ffffff;
}

.chats-item__time {
  font-size: 11.5px;
  color: rgba(255, 255, 255, 0.4);
}

.chats-item__msg {
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.45);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.chats-item__unread-badge {
  flex-shrink: 0;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  border-radius: 9px;
  background: #4044ed;
  color: #ffffff;
  font-size: 10.5px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ── Empty / loading states ───────────────────────────── */
.chats-empty-state {
  padding: 20px 8px;
  font-size: 12.5px;
  color: rgba(255, 255, 255, 0.35);
  text-align: center;
}

.chats-empty-main {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.35);
  font-size: 13.5px;
}

/* ── Right Active Chat Main ──────────────────────────── */
.chats-main {
  display: flex;
  flex-direction: column;
  background: #161722;
}

/* Header */
.chats-header {
  padding: 14px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #161722;
}

.chats-header__left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.chats-header__name {
  font-size: 14px;
  font-weight: 700;
  color: #ffffff;
}

.chats-header__status {
  font-size: 11.5px;
  color: rgba(255, 255, 255, 0.4);
}

.chats-header__actions {
  display: flex;
  align-items: center;
  gap: 10px;
}

.chats-header__action-btn {
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  padding: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.18s;
}

.chats-header__action-btn:hover {
  color: #ffffff;
}

/* Messages Area */
.chats-messages {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: #161722;
}

.chats-date-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  margin: 12px 0;
}

.chats-date-divider::before {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 1px;
  background: rgba(255, 255, 255, 0.06);
}

.chats-date-divider span {
  position: relative;
  z-index: 1;
  background: #161722;
  padding: 0 12px;
  font-size: 10.5px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.35);
  letter-spacing: 0.5px;
}

.chats-bubble-wrap {
  display: flex;
  align-items: flex-end;
  gap: 10px;
}

.chats-bubble-wrap--sent {
  justify-content: flex-end;
}

.chats-bubble-avatar {
  width: 32px;
  height: 32px;
  font-size: 13px;
  flex-shrink: 0;
}

.chats-bubble {
  background: #1e1f2b;
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 12px 12px 12px 2px;
  padding: 10px 14px;
  max-width: 380px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.chats-bubble--mine {
  background: #4044ed;
  border-radius: 12px 12px 2px 12px;
}

.chats-bubble__text {
  font-size: 13.5px;
  color: #ffffff;
  line-height: 1.4;
}

.chats-bubble__time {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.4);
  align-self: flex-end;
}

/* Input Area */
.chats-input-area {
  padding: 16px 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  background: #161722;
}

.chats-input-wrap {
  background: #11121a;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  padding: 6px 14px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.chats-input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: #ffffff;
  font-size: 13.5px;
  font-family: inherit;
}

.chats-input::placeholder {
  color: rgba(255, 255, 255, 0.3);
}

.chats-input-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.chats-input-btn {
  background: transparent;
  border: none;
  font-size: 16px;
  cursor: pointer;
  color: rgba(255, 255, 255, 0.5);
  transition: color 0.18s;
}

.chats-input-btn:hover {
  color: #ffffff;
}

.chats-send-btn {
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.18s;
}

.chats-send-btn:hover {
  color: #4044ed;
}
</style>
