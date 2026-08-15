<template>
  <Teleport to="body">
    <div class="sdm-overlay" @click.self="$emit('close')">
      <div class="sdm-modal">

        <!-- Header -->
        <div class="sdm-header">
          <h3 class="sdm-header__title">Session details</h3>
          <button class="sdm-header__close" @click="$emit('close')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <!-- Your time -->
        <div class="sdm-time-block">
          <p class="sdm-time-label">
            Your time: <span class="sdm-time-value">{{ localTime }} ({{ timezone }})</span>
          </p>
          <p class="sdm-time-hint">
            If the displayed time is incorrect, you can adjust it in the
            <a href="#" class="sdm-time-link">settings</a>.
          </p>
        </div>

        <!-- Date & duration chips -->
        <div class="sdm-chips">
          <span class="sdm-chip">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            {{ scheduleDate || '16 Aug, 15:00' }}
          </span>
          <span class="sdm-chip">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            {{ duration || '4h' }}
          </span>
        </div>

        <!-- Discord voice chat info box -->
        <div class="sdm-discord-info">
          <div class="sdm-discord-info__icon">
            <svg width="18" height="14" viewBox="0 0 71 55" fill="white">
              <path d="M60.1 4.9A58.5 58.5 0 0 0 45.8.4a.2.2 0 0 0-.2.1 40.7 40.7 0 0 0-1.8 3.7 54 54 0 0 0-16.2 0A37.7 37.7 0 0 0 25.8.5a.2.2 0 0 0-.2-.1A58.4 58.4 0 0 0 11.4 4.9a.2.2 0 0 0-.1.1C1.7 19.1-.9 33 .3 46.7a.2.2 0 0 0 .1.2 58.8 58.8 0 0 0 17.7 8.9.2.2 0 0 0 .3-.1 42 42 0 0 0 3.6-5.9.2.2 0 0 0-.1-.3 38.7 38.7 0 0 1-5.5-2.6.2.2 0 0 1 0-.4l1.1-.9a.2.2 0 0 1 .2 0c11.6 5.3 24.1 5.3 35.5 0a.2.2 0 0 1 .2 0l1.1.9a.2.2 0 0 1 0 .4 36 36 0 0 1-5.5 2.6.2.2 0 0 0-.1.3 47 47 0 0 0 3.6 5.9c.1.1.2.2.3.1a58.6 58.6 0 0 0 17.8-8.9.2.2 0 0 0 .1-.2c1.5-15.6-2.5-29.4-10.7-41.5a.2.2 0 0 0-.2-.2zM23.7 38.3c-3.5 0-6.4-3.2-6.4-7.1 0-4 2.8-7.1 6.4-7.1 3.6 0 6.5 3.2 6.4 7.1 0 3.9-2.8 7.1-6.4 7.1zm23.6 0c-3.5 0-6.4-3.2-6.4-7.1 0-4 2.8-7.1 6.4-7.1 3.6 0 6.5 3.2 6.4 7.1 0 3.9-2.8 7.1-6.4 7.1z"/>
            </svg>
          </div>
          <div class="sdm-discord-info__text">
            <strong>Voice chat on Discord</strong>
            <span v-if="discordInviteUrl">Your squad has a private voice channel — hit Connect to join it.</span>
            <span v-else>Setting up your squad's voice channel — the Connect link will appear here shortly.</span>
          </div>
        </div>

        <!-- Discord connect row -->
        <div class="sdm-discord-row">
          <div class="sdm-discord-row__left">
            <svg width="20" height="15" viewBox="0 0 71 55" fill="#5865f2">
              <path d="M60.1 4.9A58.5 58.5 0 0 0 45.8.4a.2.2 0 0 0-.2.1 40.7 40.7 0 0 0-1.8 3.7 54 54 0 0 0-16.2 0A37.7 37.7 0 0 0 25.8.5a.2.2 0 0 0-.2-.1A58.4 58.4 0 0 0 11.4 4.9a.2.2 0 0 0-.1.1C1.7 19.1-.9 33 .3 46.7a.2.2 0 0 0 .1.2 58.8 58.8 0 0 0 17.7 8.9.2.2 0 0 0 .3-.1 42 42 0 0 0 3.6-5.9.2.2 0 0 0-.1-.3 38.7 38.7 0 0 1-5.5-2.6.2.2 0 0 1 0-.4l1.1-.9a.2.2 0 0 1 .2 0c11.6 5.3 24.1 5.3 35.5 0a.2.2 0 0 1 .2 0l1.1.9a.2.2 0 0 1 0 .4 36 36 0 0 1-5.5 2.6.2.2 0 0 0-.1.3 47 47 0 0 0 3.6 5.9c.1.1.2.2.3.1a58.6 58.6 0 0 0 17.8-8.9.2.2 0 0 0 .1-.2c1.5-15.6-2.5-29.4-10.7-41.5a.2.2 0 0 0-.2-.2zM23.7 38.3c-3.5 0-6.4-3.2-6.4-7.1 0-4 2.8-7.1 6.4-7.1 3.6 0 6.5 3.2 6.4 7.1 0 3.9-2.8 7.1-6.4 7.1zm23.6 0c-3.5 0-6.4-3.2-6.4-7.1 0-4 2.8-7.1 6.4-7.1 3.6 0 6.5 3.2 6.4 7.1 0 3.9-2.8 7.1-6.4 7.1z"/>
            </svg>
            <span class="sdm-discord-row__label">Discord</span>
          </div>
          <a
            v-if="discordInviteUrl"
            :href="discordInviteUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="sdm-discord-connect-btn"
          >Connect</a>
          <span v-else class="sdm-discord-connect-btn sdm-discord-connect-btn--disabled">Pending…</span>
        </div>

        <!-- Team section -->
        <div class="sdm-team">
          <div class="sdm-team__header">
            <span class="sdm-team__label">Team</span>
            <span class="sdm-team__count">{{ currentFilled }}/{{ totalSlots }}</span>
          </div>
          <!-- Progress bar — full when joined -->
          <div class="sdm-progress">
            <div class="sdm-progress__fill" :style="{ width: progressPct + '%' }"></div>
          </div>

          <!-- Members list -->
          <div class="sdm-members">
            <div v-for="(member, i) in displayedMembers" :key="i" class="sdm-member" :class="{ 'sdm-member--me': member.isMe }">
              <div class="sdm-member__avatar" :style="{ background: member.color || '#3b3e5a' }">
                {{ member.initial }}
              </div>
              <span class="sdm-member__name">{{ member.name }}</span>
              <span v-if="member.isHost" class="sdm-member__host-badge">Host</span>
            </div>

            <!-- Empty slots (hidden once joined) -->
            <div v-for="n in emptySlots" :key="'empty-' + n" class="sdm-slot-empty">
              <div class="sdm-slot-empty__icon">+</div>
              <span class="sdm-slot-empty__text">1 slot available</span>
            </div>
          </div>
        </div>

        <!-- Join / Leave button -->
        <button
          v-if="!joined"
          class="sdm-action-btn sdm-action-btn--join"
          :disabled="isBusy || isFull"
          @click="handleJoin"
        >
          {{ isBusy ? 'Joining…' : isFull ? 'Squad full' : 'Join team' }}
        </button>
        <button
          v-else
          class="sdm-action-btn sdm-action-btn--leave"
          :disabled="isBusy"
          @click="handleLeave"
        >
          {{ isBusy ? 'Leaving…' : 'Leave team' }}
        </button>

      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAuthStore } from '~/stores/auth'

const props = defineProps<{
  scheduleDate?: string
  duration?: string
  hostName?: string
  hostInitial?: string
  hostColor?: string
  members?: Array<{ userId?: number | string; name: string; initial: string; color?: string; isHost?: boolean }>
  totalSlots?: number
  discordInviteUrl?: string | null
  joinedByMe?: boolean
  isBusy?: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'join'): void
  (e: 'leave'): void
}>()

const authStore = useAuthStore()

// Real roster from the backend (host + everyone who has joined).
const displayedMembers = computed(() => {
  const myId = authStore.user?.id
  const members = props.members && props.members.length
    ? props.members
    : [{ name: props.hostName || 'Host', initial: props.hostInitial || 'H', color: props.hostColor || '#2e3050', isHost: true }]

  return members.map((m) => ({
    ...m,
    isMe: myId != null && m.userId != null && String(m.userId) === String(myId),
  }))
})

// Whether the current user has actually joined, per the backend.
const joined = computed(() => props.joinedByMe ?? false)
const isBusy = computed(() => props.isBusy ?? false)

const totalSlots = computed(() => props.totalSlots ?? 3)
const currentFilled = computed(() => displayedMembers.value.length)
const isFull = computed(() => currentFilled.value >= totalSlots.value)
const emptySlots = computed(() => Math.max(0, totalSlots.value - currentFilled.value))
const progressPct = computed(() => Math.min(100, (currentFilled.value / totalSlots.value) * 100))

// Handlers — the parent performs the real API call and updates props reactively.
function handleJoin() {
  emit('join')
}

function handleLeave() {
  emit('leave')
}

// Local time (reactive — updates every minute)
const now = ref(new Date())
const localTime = computed(() => {
  const h = now.value.getHours().toString().padStart(2, '0')
  const m = now.value.getMinutes().toString().padStart(2, '0')
  return `${h}:${m}`
})
const timezone = computed(() => {
  const off = -now.value.getTimezoneOffset() / 60
  return `GMT${off >= 0 ? '+' : ''}${off}`
})

// Keep time live
setInterval(() => { now.value = new Date() }, 30000)
</script>

<style scoped>
/* ── Overlay ─────────────────────────────────────── */
.sdm-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9000;
  backdrop-filter: blur(2px);
}

/* ── Modal box ───────────────────────────────────── */
.sdm-modal {
  background: #1a1b2e;
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 14px;
  width: 380px;
  max-width: calc(100vw - 32px);
  max-height: calc(100vh - 32px);
  overflow-y: auto;
  padding: 22px 24px 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
}

/* ── Header ──────────────────────────────────────── */
.sdm-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.sdm-header__title {
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
}
.sdm-header__close {
  background: none;
  border: none;
  color: #5a5c78;
  cursor: pointer;
  padding: 4px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  transition: color 0.15s;
}
.sdm-header__close:hover { color: #ffffff; }

/* ── Time block ──────────────────────────────────── */
.sdm-time-block {
  background: #20213a;
  border-radius: 8px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.sdm-time-label {
  font-size: 13px;
  color: #c0c2d8;
  font-weight: 500;
}
.sdm-time-value {
  color: #f59e0b;
  font-weight: 700;
}
.sdm-time-hint {
  font-size: 11.5px;
  color: #5a5c78;
  line-height: 1.5;
}
.sdm-time-link {
  color: #6366f1;
  text-decoration: underline;
}

/* ── Chips ───────────────────────────────────────── */
.sdm-chips {
  display: flex;
  align-items: center;
  gap: 10px;
}
.sdm-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #252640;
  border-radius: 7px;
  padding: 6px 12px;
  font-size: 12.5px;
  color: #c4c6dc;
  font-weight: 600;
}

/* ── Team ────────────────────────────────────────── */
.sdm-team { display: flex; flex-direction: column; gap: 10px; }
.sdm-team__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.sdm-team__label {
  font-size: 14px;
  font-weight: 700;
  color: #ffffff;
}
.sdm-team__count {
  font-size: 13px;
  color: #5a5c78;
  font-weight: 600;
}

/* Progress bar */
.sdm-progress {
  height: 3px;
  background: #2e3050;
  border-radius: 2px;
  overflow: hidden;
}
.sdm-progress__fill {
  height: 100%;
  background: linear-gradient(90deg, #6366f1, #818cf8);
  border-radius: 2px;
  transition: width 0.4s ease;
}

/* Members */
.sdm-members { display: flex; flex-direction: column; gap: 4px; }
.sdm-member {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 10px;
  background: #22243c;
  border-radius: 8px;
  transition: background 0.2s;
}
.sdm-member--me {
  background: #1e2e22;
}
.sdm-member__avatar {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 700;
  color: #fff;
  flex-shrink: 0;
}
.sdm-member__name {
  font-size: 13.5px;
  font-weight: 600;
  color: #e0e2f0;
  flex: 1;
}
.sdm-member__host-badge {
  font-size: 11px;
  font-weight: 700;
  color: #c0c2d8;
  background: #30324e;
  padding: 2px 8px;
  border-radius: 5px;
}

/* Empty slots */
.sdm-slot-empty {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 10px;
  border-radius: 8px;
  opacity: 0.45;
}
.sdm-slot-empty__icon {
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 2px dashed #3e4060;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  color: #5a5c78;
  flex-shrink: 0;
}
.sdm-slot-empty__text {
  font-size: 13px;
  color: #5a5c78;
}

/* ── Discord info box ────────────────────────────── */
.sdm-discord-info {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  background: linear-gradient(135deg, #4a50d0 0%, #5865f2 100%);
  border-radius: 9px;
  padding: 12px 14px;
}
.sdm-discord-info__icon { flex-shrink: 0; margin-top: 2px; }
.sdm-discord-info__text {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.sdm-discord-info__text strong {
  font-size: 13px;
  font-weight: 700;
  color: #ffffff;
}
.sdm-discord-info__text span {
  font-size: 11.5px;
  color: rgba(255,255,255,0.82);
  line-height: 1.45;
}

/* ── Discord connect row ─────────────────────────── */
.sdm-discord-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #20213a;
  border-radius: 9px;
  padding: 10px 14px;
}
.sdm-discord-row__left {
  display: flex;
  align-items: center;
  gap: 10px;
}
.sdm-discord-row__label {
  font-size: 14px;
  font-weight: 600;
  color: #e0e2f0;
}
.sdm-discord-connect-btn {
  background: #252640;
  border: 1px solid rgba(88,101,242,0.35);
  color: #c4c6dc;
  padding: 5px 16px;
  border-radius: 7px;
  font-size: 12.5px;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  transition: background 0.15s, border-color 0.15s, color 0.15s;
}
.sdm-discord-connect-btn:hover {
  background: #5865f2;
  color: #fff;
  border-color: #5865f2;
}
.sdm-discord-connect-btn--disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

/* ── Action buttons ──────────────────────────────── */
.sdm-action-btn {
  width: 100%;
  border: none;
  padding: 12px;
  border-radius: 9px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  font-family: inherit;
  transition: background 0.15s, transform 0.12s;
  letter-spacing: 0.2px;
}
.sdm-action-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
  transform: none;
}

/* Join — blue */
.sdm-action-btn--join {
  background: #4f46e5;
  color: #ffffff;
}
.sdm-action-btn--join:hover {
  background: #4338ca;
  transform: translateY(-1px);
}

/* Leave — red (matching screenshot) */
.sdm-action-btn--leave {
  background: #ef4444;
  color: #ffffff;
}
.sdm-action-btn--leave:hover {
  background: #dc2626;
  transform: translateY(-1px);
}
</style>
