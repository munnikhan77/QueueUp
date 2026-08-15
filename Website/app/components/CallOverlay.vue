<template>
  <Teleport to="body">
    <Transition name="call-fade">
      <div v-if="callStore.activeCall" class="call-overlay">
        <!-- Incoming call -->
        <div v-if="callStore.activeCall.status === 'ringing-incoming'" class="call-card">
          <div class="call-avatar call-avatar--pulse" :style="{ background: callStore.activeCall.otherUser.color }">
            {{ callStore.activeCall.otherUser.initial }}
          </div>
          <h2 class="call-name">{{ callStore.activeCall.otherUser.name }}</h2>
          <p class="call-sub">Incoming call…</p>
          <div class="call-actions">
            <button class="call-btn call-btn--decline" title="Decline" @click="callStore.endCall('reject')">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08a.996.996 0 0 1-.29-.83c.06-.51.35-.94.75-1.23C4.11 8.28 7.9 6.75 12 6.75s7.89 1.53 11.25 4.27c.4.29.69.72.75 1.23.03.31-.08.62-.29.83l-2.48 2.48a.99.99 0 0 1-.71.29c-.27 0-.52-.1-.7-.28a12.8 12.8 0 0 0-2.66-1.85.996.996 0 0 1-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z" transform="rotate(135 12 12)"/></svg>
            </button>
            <button class="call-btn call-btn--accept" title="Accept" @click="callStore.acceptCall()">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z"/></svg>
            </button>
          </div>
        </div>

        <!-- Outgoing / connecting -->
        <div v-else-if="callStore.activeCall.status === 'ringing-outgoing' || callStore.activeCall.status === 'connecting'" class="call-card">
          <div class="call-avatar" :style="{ background: callStore.activeCall.otherUser.color }">
            {{ callStore.activeCall.otherUser.initial }}
          </div>
          <h2 class="call-name">{{ callStore.activeCall.otherUser.name }}</h2>
          <p class="call-sub">{{ callStore.activeCall.status === 'connecting' ? 'Connecting…' : 'Calling…' }}</p>
          <div class="call-actions">
            <button class="call-btn call-btn--decline" title="Cancel" @click="callStore.endCall('cancelled')">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08a.996.996 0 0 1-.29-.83c.06-.51.35-.94.75-1.23C4.11 8.28 7.9 6.75 12 6.75s7.89 1.53 11.25 4.27c.4.29.69.72.75 1.23.03.31-.08.62-.29.83l-2.48 2.48a.99.99 0 0 1-.71.29c-.27 0-.52-.1-.7-.28a12.8 12.8 0 0 0-2.66-1.85.996.996 0 0 1-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z" transform="rotate(135 12 12)"/></svg>
            </button>
          </div>
        </div>

        <!-- Ongoing call -->
        <div v-else class="call-ongoing">
          <div class="call-avatar call-avatar--large" :style="{ background: callStore.activeCall.otherUser.color }">
            {{ callStore.activeCall.otherUser.initial }}
          </div>

          <div class="call-ongoing__header">
            <span class="call-ongoing__name">{{ callStore.activeCall.otherUser.name }}</span>
            <span class="call-ongoing__timer">{{ formattedElapsed }}</span>
          </div>

          <div class="call-controls">
            <button class="call-ctrl-btn" :class="{ 'call-ctrl-btn--off': !callStore.micEnabled }" title="Mute" @click="callStore.toggleMic()">
              <svg v-if="callStore.micEnabled" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
              <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>
            </button>

            <button class="call-ctrl-btn call-ctrl-btn--hangup" title="Hang up" @click="callStore.endCall('hangup')">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 9c-1.6 0-3.15.25-4.6.72v3.1c0 .39-.23.74-.56.9-.98.49-1.87 1.12-2.66 1.85-.18.18-.43.28-.7.28-.28 0-.53-.11-.71-.29L.29 13.08a.996.996 0 0 1-.29-.83c.06-.51.35-.94.75-1.23C4.11 8.28 7.9 6.75 12 6.75s7.89 1.53 11.25 4.27c.4.29.69.72.75 1.23.03.31-.08.62-.29.83l-2.48 2.48a.99.99 0 0 1-.71.29c-.27 0-.52-.1-.7-.28a12.8 12.8 0 0 0-2.66-1.85.996.996 0 0 1-.56-.9v-3.1C15.15 9.25 13.6 9 12 9z" transform="rotate(135 12 12)"/></svg>
            </button>
          </div>
        </div>

      </div>
    </Transition>

    <Transition name="call-fade">
      <!-- Independent of activeCall so it stays visible after a failed
           call closes the overlay above (e.g. mic permission denied) —
           otherwise the whole reason for the call ending vanishes with it. -->
      <div v-if="callStore.error" class="call-error-toast">{{ callStore.error }}</div>
    </Transition>

    <!-- Not visual — this is what actually makes the other side audible.
         ontrack only hands us a MediaStream object; nothing plays it unless
         it's attached to a media element like this one. -->
    <audio ref="remoteAudioEl" autoplay playsinline />
  </Teleport>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useCallStore } from '~/stores/call'
import { useAuthStore } from '~/stores/auth'

const callStore = useCallStore()
const authStore = useAuthStore()
const remoteAudioEl = ref<HTMLAudioElement | null>(null)

// A regular useApi() call gets cancelled when the tab closes mid-request,
// so a call left ringing/ongoing at that instant is never reported ended —
// it's orphaned server-side until it times out (ringing) or forever
// (ongoing, see CallController::store). `keepalive` lets the browser finish
// this one request in the background after the page is gone.
function reportCallEndOnUnload() {
  const call = callStore.activeCall
  if (!call) return
  const config = useRuntimeConfig()
  const reason = call.status === 'ongoing' ? 'hangup' : 'cancelled'
  fetch(`${lanAware(config.public.apiBase)}/api/conversations/${call.conversationId}/calls/${call.id}/end`, {
    method: 'POST',
    keepalive: true,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authStore.token}`,
    },
    body: JSON.stringify({ reason }),
  }).catch(() => {})
}

onMounted(() => window.addEventListener('pagehide', reportCallEndOnUnload))
onUnmounted(() => window.removeEventListener('pagehide', reportCallEndOnUnload))

watch(
  () => callStore.remoteStream,
  (stream) => {
    if (!remoteAudioEl.value) return
    remoteAudioEl.value.srcObject = stream
    if (stream) remoteAudioEl.value.play().catch((err) => console.error('Failed to play remote audio:', err))
  }
)

const formattedElapsed = computed(() => {
  const s = callStore.elapsedSeconds
  const m = Math.floor(s / 60)
  const sec = s % 60
  return `${m}:${sec.toString().padStart(2, '0')}`
})

let errorTimer: ReturnType<typeof setTimeout> | null = null
watch(
  () => callStore.error,
  (error) => {
    if (errorTimer) clearTimeout(errorTimer)
    if (error) errorTimer = setTimeout(() => callStore.clearError(), 6000)
  }
)
</script>

<style scoped>
.call-overlay {
  position: fixed;
  inset: 0;
  z-index: 999999;
  background: rgba(8, 9, 15, 0.92);
  backdrop-filter: blur(6px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.call-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.call-avatar {
  width: 96px;
  height: 96px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  font-weight: 700;
  color: #fff;
  margin-bottom: 8px;
}

.call-avatar--pulse {
  animation: call-pulse 1.6s ease-in-out infinite;
}

@keyframes call-pulse {
  0%, 100% { box-shadow: 0 0 0 0 rgba(255,255,255,0.25); }
  50% { box-shadow: 0 0 0 20px rgba(255,255,255,0); }
}

.call-name {
  font-size: 20px;
  font-weight: 700;
  color: #fff;
  margin: 0;
}

.call-sub {
  font-size: 13.5px;
  color: rgba(255,255,255,0.5);
  margin: 0 0 20px;
}

.call-actions {
  display: flex;
  align-items: center;
  gap: 28px;
}

.call-btn {
  width: 58px;
  height: 58px;
  border-radius: 50%;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #fff;
  transition: transform 0.15s;
}

.call-btn:hover { transform: scale(1.06); }

.call-btn--accept { background: #22c55e; }
.call-btn--decline { background: #ef4444; }

.call-ongoing {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.call-avatar--large {
  width: 130px;
  height: 130px;
  font-size: 48px;
}

.call-ongoing__header {
  position: absolute;
  top: 32px;
  left: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  color: #fff;
  text-shadow: 0 1px 4px rgba(0,0,0,0.5);
}

.call-ongoing__name {
  font-size: 17px;
  font-weight: 700;
}

.call-ongoing__timer {
  font-size: 12.5px;
  color: rgba(255,255,255,0.7);
}

.call-controls {
  position: absolute;
  bottom: 36px;
  display: flex;
  align-items: center;
  gap: 18px;
}

.call-ctrl-btn {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  border: none;
  background: rgba(255,255,255,0.12);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.15s;
}

.call-ctrl-btn:hover { background: rgba(255,255,255,0.22); }
.call-ctrl-btn--off { background: rgba(255,255,255,0.9); color: #111; }
.call-ctrl-btn--hangup { background: #ef4444; }
.call-ctrl-btn--hangup:hover { background: #dc2626; }

.call-error-toast {
  position: fixed;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000000;
  background: #1a1b2e;
  border: 1px solid rgba(239, 68, 68, 0.4);
  color: #f87171;
  font-size: 13px;
  font-weight: 600;
  padding: 10px 18px;
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  max-width: calc(100vw - 32px);
  text-align: center;
}

@media (max-width: 400px) {
  .call-avatar {
    width: 80px;
    height: 80px;
    font-size: 28px;
  }

  .call-avatar--large {
    width: 108px;
    height: 108px;
    font-size: 40px;
  }

  .call-btn {
    width: 52px;
    height: 52px;
  }

  .call-actions {
    gap: 20px;
  }
}

.call-fade-enter-active,
.call-fade-leave-active {
  transition: opacity 0.2s ease;
}
.call-fade-enter-from,
.call-fade-leave-to {
  opacity: 0;
}
</style>
