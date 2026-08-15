<template>
  <Transition name="modal">
    <div v-if="isOpen" class="listing-modal__backdrop" @click.self="$emit('close')">
      <div class="listing-modal__dialog">
        <!-- Header -->
        <div class="listing-modal__header">
          <div class="listing-modal__title-row">
            <div class="listing-modal__logo">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 17L10 3" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M9 21L15 7" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M14 21L20 7" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
              </svg>
            </div>
            <h2 class="listing-modal__title">Listing is live!</h2>
          </div>
          <button class="listing-modal__close-btn" @click="$emit('close')" aria-label="Close">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
          </button>
        </div>

        <!-- Body -->
        <div class="listing-modal__body">
          <!-- Session Question & Radio Options Card -->
          <div class="listing-modal__card">
            <p class="listing-modal__card-title">
              Your listing is visible to other players. Want to start a session now?
            </p>

            <div class="listing-modal__radio-group">
              <!-- Play Now Option -->
              <label
                class="listing-modal__radio-option"
                :class="{ 'listing-modal__radio-option--active': sessionType === 'now' }"
                @click="sessionType = 'now'"
              >
                <div class="listing-modal__radio-circle" :class="{ 'listing-modal__radio-circle--active': sessionType === 'now' }">
                  <div v-if="sessionType === 'now'" class="listing-modal__radio-dot"></div>
                </div>
                <div>
                  <div class="listing-modal__radio-label">Play Now</div>
                  <div class="listing-modal__radio-sub">Start a session right now</div>
                </div>
              </label>

              <!-- Schedule Option -->
              <label
                class="listing-modal__radio-option"
                :class="{ 'listing-modal__radio-option--active': sessionType === 'schedule' }"
                @click="sessionType = 'schedule'"
              >
                <div class="listing-modal__radio-circle" :class="{ 'listing-modal__radio-circle--active': sessionType === 'schedule' }">
                  <div v-if="sessionType === 'schedule'" class="listing-modal__radio-dot"></div>
                </div>
                <div>
                  <div class="listing-modal__radio-label">Schedule</div>
                  <div class="listing-modal__radio-sub">Pick a date and time to start</div>
                </div>
              </label>
            </div>
          </div>

          <!-- Schedule Specific Info & Advice Boxes -->
          <template v-if="sessionType === 'schedule'">
            <!-- Timezone Box -->
            <div class="listing-modal__info-box">
              <div class="listing-modal__info-line">
                Your time: <span class="listing-modal__highlight-cyan">23:42 (GMT+6)</span>
              </div>
              <div class="listing-modal__info-sub">
                If the displayed time is incorrect, you can adjust it in the <a href="#" class="listing-modal__link-cyan">settings</a>.
              </div>
            </div>

            <!-- Advice Box -->
            <div class="listing-modal__advice-box">
              <span class="listing-modal__advice-label">Advice:</span> Creating session in advance (e.g., 24 hours ahead) increases the chances of finding like-minded teammates.
            </div>

            <!-- Date Select -->
            <div class="listing-modal__group">
              <label class="listing-modal__label">Date <span class="listing-modal__req">*</span></label>
              <input type="date" v-model="scheduleDate" class="listing-modal__input" />
            </div>

            <!-- Start Time Select -->
            <div class="listing-modal__group">
              <label class="listing-modal__label">Start time <span class="listing-modal__req">*</span></label>
              <div class="listing-modal__select-wrap">
                <select v-model="startTime" class="listing-modal__select">
                  <option value="" disabled selected>Select start time</option>
                  <option v-for="t in timeOptions" :key="t" :value="t">{{ t }}</option>
                </select>
                <svg class="listing-modal__select-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="6 9 12 15 18 9"/>
                </svg>
              </div>
            </div>
          </template>

          <!-- Duration Select -->
          <div class="listing-modal__group">
            <label class="listing-modal__label">
              Duration <span v-if="sessionType === 'schedule'" class="listing-modal__req">*</span>
            </label>
            <div class="listing-modal__select-wrap">
              <select v-model="duration" class="listing-modal__select">
                <option value="" disabled selected>Select duration</option>
                <option value="1h">1h</option>
                <option value="2h">2h</option>
                <option value="3h">3h</option>
                <option value="4h">4h</option>
                <option value="until_finished">Until finished</option>
              </select>
              <svg class="listing-modal__select-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </div>
          </div>

          <!-- Total Players Select -->
          <div class="listing-modal__group">
            <label class="listing-modal__label">Total players (including you) <span class="listing-modal__req">*</span></label>
            <div class="listing-modal__select-wrap">
              <select v-model="totalPlayers" class="listing-modal__select">
                <option value="" disabled selected>Select players count</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
                <option value="6">6</option>
              </select>
              <svg class="listing-modal__select-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="6 9 12 15 18 9"/>
              </svg>
            </div>
          </div>

          <!-- Discord Voice Channel Toggle Row -->
          <div class="listing-modal__discord-row">
            <div class="listing-modal__discord-left">
              <div class="listing-modal__discord-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="#ffffff">
                  <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/>
                </svg>
              </div>
              <span class="listing-modal__discord-text">Discord voice channel</span>
            </div>
            <label class="ft-switch">
              <input type="checkbox" v-model="discordVoice" />
              <span class="ft-switch__slider"></span>
            </label>
          </div>

          <!-- Actions -->
          <div class="listing-modal__actions">
            <button class="listing-modal__btn-start" :disabled="isSubmitting" @click="handleStart">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              {{ isSubmitting ? 'Publishing…' : sessionType === 'schedule' ? 'Create Session' : 'Start Now' }}
            </button>
            <button class="listing-modal__btn-skip" :disabled="isSubmitting" @click="$emit('close')">
              Skip - I'll add a session later
            </button>
          </div>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  isOpen: boolean
  isSubmitting?: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'submit', data: any): void
}>()

const sessionType = ref<'now' | 'schedule'>('now')
const scheduleDate = ref('')
const startTime = ref('')
const duration = ref('4h')
const totalPlayers = ref('4')
const discordVoice = ref(false)

const timeOptions = [
  '12:00 AM', '01:00 AM', '02:00 AM', '03:00 AM', '04:00 AM', '05:00 AM',
  '06:00 AM', '07:00 AM', '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM',
  '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM',
  '06:00 PM', '07:00 PM', '08:00 PM', '09:00 PM', '10:00 PM', '11:00 PM'
]

function handleStart() {
  emit('submit', {
    sessionType: sessionType.value,
    scheduleDate: scheduleDate.value,
    startTime: startTime.value,
    duration: duration.value,
    totalPlayers: totalPlayers.value,
    discordVoice: discordVoice.value,
  })
}
</script>

<style scoped>
/* ── Backdrop ────────────────────────────────────────── */
.listing-modal__backdrop {
  position: fixed;
  inset: 0;
  z-index: 999;
  background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

/* ── Dialog ──────────────────────────────────────────── */
.listing-modal__dialog {
  background: #1f202c;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  width: 100%;
  max-width: 480px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.7);
  display: flex;
  flex-direction: column;
}

/* ── Header ──────────────────────────────────────────── */
.listing-modal__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.listing-modal__title-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.listing-modal__logo {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
}

.listing-modal__title {
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
}

.listing-modal__close-btn {
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s;
}

.listing-modal__close-btn:hover {
  color: #ffffff;
}

/* ── Body ────────────────────────────────────────────── */
.listing-modal__body {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* Card for Radio options */
.listing-modal__card {
  background: #161722;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.listing-modal__card-title {
  font-size: 13.5px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.45;
}

.listing-modal__radio-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.listing-modal__radio-option {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 10px 12px;
  border-radius: 8px;
  border: 1px solid transparent;
  cursor: pointer;
  transition: all 0.18s ease;
}

.listing-modal__radio-option:hover {
  background: rgba(255, 255, 255, 0.04);
}

.listing-modal__radio-option--active {
  background: rgba(64, 68, 237, 0.08);
}

.listing-modal__radio-circle {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 2px;
  flex-shrink: 0;
  transition: all 0.2s;
}

.listing-modal__radio-circle--active {
  border-color: #4044ed;
  background: #4044ed;
}

.listing-modal__radio-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ffffff;
}

.listing-modal__radio-label {
  font-size: 14px;
  font-weight: 600;
  color: #ffffff;
}

.listing-modal__radio-sub {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.45);
}

/* Timezone Info Box */
.listing-modal__info-box {
  background: #161722;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 10px;
  padding: 12px 14px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.listing-modal__info-line {
  font-size: 13px;
  font-weight: 600;
  color: #ffffff;
}

.listing-modal__highlight-cyan {
  color: #06b6d4;
}

.listing-modal__link-cyan {
  color: #06b6d4;
  text-decoration: underline;
}

.listing-modal__info-sub {
  font-size: 11.5px;
  color: rgba(255, 255, 255, 0.45);
  line-height: 1.4;
}

/* Advice Box */
.listing-modal__advice-box {
  background: rgba(16, 185, 129, 0.08);
  border: 1px solid rgba(16, 185, 129, 0.2);
  border-radius: 10px;
  padding: 12px 14px;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  line-height: 1.5;
}

.listing-modal__advice-label {
  color: #10b981;
  font-weight: 700;
}

/* Input Fields */
.listing-modal__group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.listing-modal__label {
  font-size: 13px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.85);
}

.listing-modal__req {
  color: #ef4444;
}

.listing-modal__input {
  width: 100%;
  background: #161722;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  padding: 10px 14px;
  color: #ffffff;
  font-size: 14px;
  font-family: inherit;
  outline: none;
}

.listing-modal__select-wrap {
  position: relative;
  width: 100%;
}

.listing-modal__select {
  width: 100%;
  appearance: none;
  background: #161722;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  padding: 10px 16px;
  color: #ffffff;
  font-size: 14px;
  font-family: inherit;
  outline: none;
  cursor: pointer;
}

.listing-modal__select:focus {
  border-color: #4044ed;
}

.listing-modal__select-arrow {
  position: absolute;
  right: 14px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, 0.4);
  pointer-events: none;
}

/* Discord Voice Row */
.listing-modal__discord-row {
  background: #161722;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 10px;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.listing-modal__discord-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.listing-modal__discord-icon {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #5865f2;
  display: flex;
  align-items: center;
  justify-content: center;
}

.listing-modal__discord-text {
  font-size: 13.5px;
  font-weight: 600;
  color: #ffffff;
}

/* Switch Toggle */
.ft-switch {
  position: relative;
  display: inline-block;
  width: 36px;
  height: 20px;
}

.ft-switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.ft-switch__slider {
  position: absolute;
  cursor: pointer;
  top: 0; left: 0; right: 0; bottom: 0;
  background-color: rgba(255, 255, 255, 0.2);
  transition: 0.3s;
  border-radius: 20px;
}

.ft-switch__slider:before {
  position: absolute;
  content: "";
  height: 14px;
  width: 14px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: 0.3s;
  border-radius: 50%;
}

.ft-switch input:checked + .ft-switch__slider {
  background-color: #4044ed;
}

.ft-switch input:checked + .ft-switch__slider:before {
  transform: translateX(16px);
}

/* Actions */
.listing-modal__actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-top: 6px;
}

.listing-modal__btn-start {
  width: 100%;
  padding: 12px;
  background: #4044ed;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-shadow: 0 4px 16px rgba(64, 68, 237, 0.45);
  transition: all 0.2s ease;
}

.listing-modal__btn-start:hover {
  background: #3337db;
  transform: translateY(-1px);
}

.listing-modal__btn-start:disabled,
.listing-modal__btn-skip:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.listing-modal__btn-skip {
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.45);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: color 0.18s ease;
}

.listing-modal__btn-skip:hover {
  color: #ffffff;
}

/* Modal Transition */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.2s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

/* ── Responsive ─────────────────────────── */
@media (max-width: 480px) {
  .listing-modal__backdrop {
    padding: 0;
    align-items: flex-end;
  }

  .listing-modal__dialog {
    max-width: 100%;
    max-height: 92vh;
    border-radius: 16px 16px 0 0;
  }

  .listing-modal__header {
    padding: 16px 18px;
  }

  .listing-modal__body {
    padding: 18px;
  }

  .listing-modal__input,
  .listing-modal__select {
    font-size: 16px;
  }
}
</style>
