<template>
  <div class="chats-container">
    <!-- Top Mobile Promo Banner -->

    <!-- Main Chats Grid Layout -->
    <div class="chats-layout" :class="{ 'chats-layout--chat-open': !!activeChat }">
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
              <img v-if="chat.otherUser?.avatar" :src="chat.otherUser.avatar" alt="" class="chats-item__avatar" />
              <div
                v-else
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
              <button class="chats-back-btn" title="Back to chats" @click="chatStore.closeActiveConversation()">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
              </button>
              <div class="chats-item__avatar-wrap">
                <img v-if="activeChat.otherUser?.avatar" :src="activeChat.otherUser.avatar" alt="" class="chats-item__avatar" />
                <div
                  v-else
                  class="chats-item__avatar"
                  :style="{ background: activeChat.otherUser?.color || '#10b981' }"
                >
                  <span>{{ activeChat.otherUser?.initial || '?' }}</span>
                </div>
              </div>
              <div>
                <div class="chats-header__name">{{ activeChat.otherUser?.name || 'Unknown' }}</div>
                <div class="chats-header__status">
                  {{ activeChat.isOtherTyping ? 'typing…' : '' }}
                </div>
              </div>
            </div>

            <div class="chats-header__actions">
              <button class="chats-header__action-btn" title="Call" :disabled="!!callStore.activeCall" @click="startCall()">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </button>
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
              <img
                v-if="!msg.isMine && msg.sender.avatar"
                :src="msg.sender.avatar"
                alt=""
                class="chats-item__avatar chats-bubble-avatar"
              />
              <div
                v-else-if="!msg.isMine"
                class="chats-item__avatar chats-bubble-avatar"
                :style="{ background: msg.sender.color || '#10b981' }"
              >
                <span>{{ msg.sender.initial }}</span>
              </div>

              <div class="chats-bubble-col">
                <!-- Hover action bar -->
                <div v-if="!msg.isDeleted" class="chats-bubble__actions">
                  <button class="chats-bubble__action-btn" title="Reply" @click="startReply(msg)">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/></svg>
                  </button>
                  <div class="chats-bubble__forward-wrap">
                    <button class="chats-bubble__action-btn" title="Forward" @click="toggleForwardMenu(msg.id)">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 17 20 12 15 7"/><path d="M4 18v-2a4 4 0 0 1 4-4h12"/></svg>
                    </button>
                    <div v-if="forwardingMessageId === msg.id" class="chats-forward-menu">
                      <div class="chats-forward-menu__title">Forward to…</div>
                      <button
                        v-for="c in forwardTargets"
                        :key="c.id"
                        class="chats-forward-menu__item"
                        @click="doForward(msg.id, c.id)"
                      >
                        {{ c.otherUser?.name || 'Unknown' }}
                      </button>
                      <p v-if="forwardTargets.length === 0" class="chats-forward-menu__empty">No other chats yet.</p>
                    </div>
                  </div>
                  <button class="chats-bubble__action-btn" title="Copy" @click="copyMessage(msg)">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                  </button>
                  <button v-if="msg.isMine" class="chats-bubble__action-btn chats-bubble__action-btn--danger" title="Unsend" @click="unsend(msg)">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6M10 11v6M14 11v6"/></svg>
                  </button>
                </div>

                <div class="chats-bubble" :class="{ 'chats-bubble--mine': msg.isMine, 'chats-bubble--deleted': msg.isDeleted }">
                  <div v-if="msg.isDeleted" class="chats-bubble__deleted-text">🚫 This message was unsent</div>
                  <template v-else>
                    <div v-if="msg.forwardedFrom" class="chats-bubble__forwarded-tag">↪ Forwarded from {{ msg.forwardedFrom.senderName }}</div>
                    <div v-if="msg.replyTo" class="chats-bubble__reply-quote">
                      <strong>{{ msg.replyTo.senderName }}</strong>
                      <span>{{ msg.replyTo.isDeleted ? 'This message was unsent' : msg.replyTo.body }}</span>
                    </div>
                    <div class="chats-bubble__text">{{ msg.body }}</div>
                  </template>
                  <div class="chats-bubble__time">
                    {{ formatTime(msg.createdAt) }}
                    <span v-if="msg.isMine && !msg.isDeleted" class="chats-bubble__ticks">
                      <svg v-if="chatStore.messageStatus(msg) === 'sent'" width="14" height="10" viewBox="0 0 16 11" fill="none" stroke="currentColor" stroke-width="1.6"><polyline points="1 6 5 10 15 1"/></svg>
                      <svg v-else width="18" height="10" viewBox="0 0 20 11" fill="none" :stroke="chatStore.messageStatus(msg) === 'read' ? '#53bdeb' : 'currentColor'" stroke-width="1.6">
                        <polyline points="1 6 5 10 15 1"/><polyline points="6 6 10 10 20 1"/>
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Bottom Message Input -->
          <div class="chats-input-area">
            <!-- Reply preview -->
            <div v-if="replyingTo" class="chats-reply-preview">
              <div class="chats-reply-preview__body">
                <strong>Replying to {{ replyingTo.sender.name }}</strong>
                <span>{{ replyingTo.body }}</span>
              </div>
              <button class="chats-reply-preview__cancel" @click="replyingTo = null">✕</button>
            </div>

            <div class="chats-input-wrap">
              <input
                type="text"
                v-model="newMessage"
                placeholder="Type your message..."
                class="chats-input"
                @input="onTyping"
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
import { useChatStore, type ChatMessage } from '~/stores/chat'
import { useCallStore } from '~/stores/call'

const props = defineProps<{
  // Real user id to open (or start) a conversation with.
  openChatWith?: { userId: number | string; name: string; initial: string; avatarBg?: string } | null
}>()

const chatStore = useChatStore()
const callStore = useCallStore()
const newMessage = ref('')
const messagesEl = ref<HTMLElement | null>(null)
const replyingTo = ref<ChatMessage | null>(null)
const forwardingMessageId = ref<number | null>(null)

const activeChat = computed(() =>
  chatStore.conversations.find((c) => c.id === chatStore.activeConversationId) || null
)

const forwardTargets = computed(() =>
  chatStore.conversations.filter((c) => c.id !== chatStore.activeConversationId)
)

function formatTime(iso: string | null) {
  if (!iso) return ''
  return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
}

function startCall() {
  if (!activeChat.value?.otherUser || !chatStore.activeConversationId) return
  callStore.startCall(chatStore.activeConversationId, activeChat.value.otherUser)
}

async function scrollToBottom() {
  await nextTick()
  if (messagesEl.value) messagesEl.value.scrollTop = messagesEl.value.scrollHeight
}

async function sendMessage() {
  const body = newMessage.value.trim()
  if (!body) return
  newMessage.value = ''
  const replyId = replyingTo.value?.id ?? null
  replyingTo.value = null
  await chatStore.sendMessage(body, replyId)
  scrollToBottom()
}

function startReply(msg: ChatMessage) {
  replyingTo.value = msg
}

function toggleForwardMenu(messageId: number) {
  forwardingMessageId.value = forwardingMessageId.value === messageId ? null : messageId
}

async function doForward(messageId: number, targetConversationId: number) {
  const conversationId = chatStore.activeConversationId
  forwardingMessageId.value = null
  if (!conversationId) return
  await chatStore.forwardMessage(conversationId, messageId, { targetConversationId })
}

async function copyMessage(msg: ChatMessage) {
  if (!msg.body || !import.meta.client) return
  try {
    await navigator.clipboard.writeText(msg.body)
  } catch {
    // Clipboard access denied — nothing we can do about it here.
  }
}

function unsend(msg: ChatMessage) {
  if (!chatStore.activeConversationId) return
  if (!confirm('Unsend this message for everyone?')) return
  chatStore.deleteMessage(chatStore.activeConversationId, msg.id)
}

let typingTimer: ReturnType<typeof setTimeout> | null = null
function onTyping() {
  const conversationId = chatStore.activeConversationId
  if (!conversationId) return
  if (!typingTimer) chatStore.sendTyping(conversationId, true)
  else clearTimeout(typingTimer)
  typingTimer = setTimeout(() => {
    chatStore.sendTyping(conversationId, false)
    typingTimer = null
  }, 2000)
}

// Open (or start) a conversation with a specific real user when requested
// from elsewhere in the dashboard (e.g. the "Chat" button on a squad post).
async function injectChatWith(person: { userId: number | string; name: string; initial: string; avatarBg?: string }) {
  await chatStore.startConversationWith(person.userId)
  scrollToBottom()
}

watch(() => chatStore.activeMessages.length, () => scrollToBottom())

onMounted(async () => {
  // Snapshot this before the network round-trip below — the parent clears
  // its pendingChatPerson (which flows into this prop) right after mount,
  // so reading props.openChatWith *after* awaiting would race and silently
  // lose the person we're supposed to open a chat with.
  const initialChatTarget = props.openChatWith
  await chatStore.fetchConversations()
  if (initialChatTarget) await injectChatWith(initialChatTarget)
})

watch(() => props.openChatWith, (val) => {
  if (val) injectChatWith(val)
})

// Reset per-conversation UI state (reply draft, open forward menu, in-flight
// typing timer) whenever the active conversation changes.
watch(() => chatStore.activeConversationId, () => {
  replyingTo.value = null
  forwardingMessageId.value = null
  if (typingTimer) {
    clearTimeout(typingTimer)
    typingTimer = null
  }
})

onBeforeUnmount(() => {
  if (typingTimer && chatStore.activeConversationId) {
    clearTimeout(typingTimer)
    chatStore.sendTyping(chatStore.activeConversationId, false)
  }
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
  min-height: 0;
  overflow: hidden;
}

@media (max-width: 800px) {
  .chats-container {
    height: calc(100vh - 180px);
    min-height: 420px;
  }

  .chats-layout {
    grid-template-columns: 1fr;
  }

  /* Show one pane at a time, like a mobile messaging app */
  .chats-sidebar {
    display: flex;
  }

  .chats-main {
    display: none;
  }

  .chats-layout--chat-open .chats-sidebar {
    display: none;
  }

  .chats-layout--chat-open .chats-main {
    display: flex;
  }

  .chats-back-btn {
    display: flex;
  }

  .chats-header {
    padding: 12px 14px;
  }

  .chats-messages {
    padding: 14px;
  }

  .chats-bubble {
    max-width: 82%;
  }

  .chats-input-area {
    padding: 10px 12px calc(10px + env(safe-area-inset-bottom));
  }

  .chats-reply-preview__body span,
  .chats-bubble__reply-quote span {
    max-width: 200px;
  }
}

@media (max-width: 480px) {
  .chats-input {
    font-size: 16px;
  }

  .chats-bubble {
    max-width: 88%;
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
  /* Grid items default to min-height: auto (grow to fit content) — without
     this the conversation list below can never actually become scrollable. */
  min-height: 0;
  overflow: hidden;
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
  flex: 1;
  min-height: 0;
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
  /* Grid items default to min-height: auto (grow to fit content) — without
     this, .chats-messages below never gets a bounded height to scroll
     within, so the whole page grows instead and the input gets pushed
     off-screen rather than staying pinned to the bottom. */
  min-height: 0;
  overflow: hidden;
}

/* Header */
.chats-header {
  padding: 14px 20px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #161722;
  flex-shrink: 0;
}

.chats-header__left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.chats-back-btn {
  display: none;
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  padding: 4px;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.chats-back-btn:hover {
  color: #ffffff;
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

.chats-header__action-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
  color: rgba(255, 255, 255, 0.5);
}

/* Messages Area */
.chats-messages {
  flex: 1;
  min-height: 0;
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
  display: flex;
  align-items: center;
  gap: 4px;
}

.chats-bubble__ticks {
  display: inline-flex;
  align-items: center;
  color: rgba(255, 255, 255, 0.5);
}

/* ── Bubble column + hover action bar ─────────────────── */
.chats-bubble-col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  position: relative;
}

.chats-bubble-wrap--sent .chats-bubble-col {
  align-items: flex-end;
}

.chats-bubble__actions {
  display: flex;
  align-items: center;
  gap: 4px;
  opacity: 0;
  transition: opacity 0.15s;
  height: 22px;
}

.chats-bubble-wrap:hover .chats-bubble__actions {
  opacity: 1;
}

.chats-bubble__action-btn {
  background: rgba(255, 255, 255, 0.06);
  border: none;
  border-radius: 5px;
  width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.55);
  cursor: pointer;
  transition: all 0.15s;
}

.chats-bubble__action-btn:hover {
  background: rgba(255, 255, 255, 0.14);
  color: #ffffff;
}

.chats-bubble__action-btn--danger:hover {
  background: rgba(239, 68, 68, 0.2);
  color: #f87171;
}

.chats-bubble__forward-wrap {
  position: relative;
}

.chats-forward-menu {
  position: absolute;
  bottom: 28px;
  right: 0;
  background: #1e1f2b;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 8px;
  min-width: 160px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  z-index: 10;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.chats-forward-menu__title {
  font-size: 10.5px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.4);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 2px 6px 6px;
}

.chats-forward-menu__item {
  background: transparent;
  border: none;
  text-align: left;
  padding: 7px 8px;
  border-radius: 6px;
  font-size: 12.5px;
  color: #e0e2f0;
  cursor: pointer;
}

.chats-forward-menu__item:hover {
  background: rgba(255, 255, 255, 0.08);
}

.chats-forward-menu__empty {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.35);
  padding: 6px 8px;
}

/* ── Deleted / forwarded / reply-quote message states ─── */
.chats-bubble--deleted {
  background: rgba(255, 255, 255, 0.03) !important;
  border: 1px dashed rgba(255, 255, 255, 0.1);
}

.chats-bubble__deleted-text {
  font-size: 12.5px;
  font-style: italic;
  color: rgba(255, 255, 255, 0.4);
}

.chats-bubble__forwarded-tag {
  font-size: 11px;
  font-style: italic;
  color: rgba(255, 255, 255, 0.55);
  margin-bottom: 2px;
}

.chats-bubble__reply-quote {
  display: flex;
  flex-direction: column;
  gap: 1px;
  background: rgba(0, 0, 0, 0.18);
  border-left: 3px solid rgba(255, 255, 255, 0.35);
  border-radius: 4px;
  padding: 5px 8px;
  margin-bottom: 4px;
  font-size: 12px;
}

.chats-bubble__reply-quote strong {
  color: rgba(255, 255, 255, 0.9);
  font-size: 11.5px;
}

.chats-bubble__reply-quote span {
  color: rgba(255, 255, 255, 0.55);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 260px;
}

/* ── Reply preview above input ────────────────────────── */
.chats-reply-preview {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  background: #1e1f2b;
  border-left: 3px solid #4044ed;
  border-radius: 6px;
  padding: 8px 12px;
  margin-bottom: 8px;
}

.chats-reply-preview__body {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

.chats-reply-preview__body strong {
  font-size: 11.5px;
  color: #e0e2f0;
}

.chats-reply-preview__body span {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.chats-reply-preview__cancel {
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  font-size: 14px;
  flex-shrink: 0;
}

.chats-reply-preview__cancel:hover {
  color: #ffffff;
}

/* Input Area */
.chats-input-area {
  padding: 16px 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  background: #161722;
  flex-shrink: 0;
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
