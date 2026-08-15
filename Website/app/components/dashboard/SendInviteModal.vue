<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div v-if="isOpen" class="modal-overlay" @click.self="$emit('close')">
        <div class="modal-card">
          <!-- Modal Header -->
          <div class="modal-card__header">
            <div class="modal-card__title-row">
              <div class="modal-card__icon-badge">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="8.5" cy="7" r="4"/>
                  <line x1="20" y1="8" x2="20" y2="14"/>
                  <line x1="23" y1="11" x2="17" y2="11"/>
                </svg>
              </div>
              <div>
                <h3 class="modal-card__title">Send Team Invitation</h3>
                <p class="modal-card__subtitle">Invite player to your squad lobby</p>
              </div>
            </div>
            <button class="modal-card__close-btn" @click="$emit('close')">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"/>
                <line x1="6" y1="6" x2="18" y2="18"/>
              </svg>
            </button>
          </div>

          <!-- Recipient Preview Pill -->
          <div class="modal-card__recipient" v-if="recipient">
            <div class="modal-card__avatar" :style="{ background: recipient.avatarColor }">
              {{ recipient.avatarInitial }}
            </div>
            <div class="modal-card__recipient-info">
              <div class="modal-card__recipient-name-row">
                <span class="modal-card__recipient-name">{{ recipient.name }}</span>
                <span class="modal-card__rank-tag" :style="{ background: (recipient.rankColor || '#7c3aed') + '22', color: recipient.rankColor || '#7c3aed' }">
                  {{ recipient.rank }}
                </span>
              </div>
              <div class="modal-card__recipient-sub">
                {{ recipient.game }} · {{ recipient.region }} · {{ recipient.role }}
              </div>
            </div>
            <div class="modal-card__recipient-stats">
              <span class="modal-card__stat-val">{{ recipient.winRate }}</span>
              <span class="modal-card__stat-lbl">Win Rate</span>
            </div>
          </div>

          <!-- Form Area -->
          <form @submit.prevent="handleSubmit" class="modal-card__form">
            <div class="modal-card__grid-2">
              <div class="modal-card__field">
                <label class="modal-card__label">Game Mode</label>
                <select class="modal-card__select" v-model="gameMode">
                  <option value="Ranked Competitive">Ranked Competitive</option>
                  <option value="Tournament Stack">Tournament Stack</option>
                  <option value="Casual 5v5">Casual 5v5</option>
                  <option value="Custom Match Lobby">Custom Match Lobby</option>
                </select>
              </div>

              <div class="modal-card__field">
                <label class="modal-card__label">Role Needed</label>
                <select class="modal-card__select" v-model="roleNeeded">
                  <option value="Controller">Controller</option>
                  <option value="Duelist">Duelist</option>
                  <option value="Initiator">Initiator</option>
                  <option value="Sentinel">Sentinel</option>
                  <option value="IGL (Shotcaller)">IGL (Shotcaller)</option>
                  <option value="Flex Player">Flex Player</option>
                </select>
              </div>
            </div>

            <!-- Voice Comms Toggle -->
            <div class="modal-card__toggle-box">
              <div>
                <div class="modal-card__toggle-title">Voice Comms Required</div>
                <div class="modal-card__toggle-sub">Requires player to join active voice chat</div>
              </div>
              <label class="modal-card__switch">
                <input type="checkbox" v-model="micRequired">
                <span class="modal-card__slider"></span>
              </label>
            </div>

            <!-- Invitation Message -->
            <div class="modal-card__field">
              <label class="modal-card__label">Invitation Note / Custom Message</label>
              <textarea
                class="modal-card__textarea"
                v-model="message"
                rows="3"
                placeholder="Write a message to your prospective teammate..."
              ></textarea>
            </div>

            <!-- Quick Template Chips -->
            <div class="modal-card__quick-chips">
              <span class="modal-card__chips-label">Quick templates:</span>
              <button
                type="button"
                v-for="tpl in templates"
                :key="tpl"
                class="modal-card__chip"
                @click="message = tpl"
              >
                "{{ tpl.substring(0, 24) }}..."
              </button>
            </div>

            <!-- Modal Footer Actions -->
            <div class="modal-card__actions">
              <button type="button" class="btn btn-ghost" @click="$emit('close')">
                Cancel
              </button>
              <button type="submit" class="btn btn-primary btn-submit" :disabled="isSending">
                <svg v-if="!isSending" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13"/>
                  <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                </svg>
                <span v-else class="spinner"></span>
                {{ isSending ? 'Sending Invitation...' : 'Send Team Invitation' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'

export interface TeammateRecipient {
  id: number | string
  name: string
  region: string
  role: string
  game: string
  rank: string
  rankColor?: string
  winRate?: string
  avatarInitial: string
  avatarColor: string
}

const props = defineProps<{
  isOpen: boolean
  recipient: TeammateRecipient | null
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'send', payload: {
    recipientId: number | string
    recipientName: string
    game: string
    roleNeeded: string
    gameMode: string
    message: string
    micRequired: boolean
  }): void
}>()

const gameMode = ref('Ranked Competitive')
const roleNeeded = ref('Controller')
const micRequired = ref(true)
const message = ref('')
const isSending = ref(false)

const templates = [
  "Looking for a solid 5th for ranked push tonight! Good comms required.",
  "Forming a tournament team squad. Need someone who can call strategy.",
  "Chill games, climbing competitive rank together. Interested?"
]

watch(() => props.recipient, (newVal) => {
  if (newVal) {
    roleNeeded.value = newVal.role || 'Controller'
    message.value = `Hey ${newVal.name}! We have an open slot in our ${newVal.game} squad for a ${newVal.role}. Would love for you to join us for ranked!`
  }
}, { immediate: true })

async function handleSubmit() {
  if (!props.recipient) return

  isSending.value = true
  await new Promise((resolve) => setTimeout(resolve, 600)) // smooth feel

  emit('send', {
    recipientId: props.recipient.id,
    recipientName: props.recipient.name,
    game: props.recipient.game,
    roleNeeded: roleNeeded.value,
    gameMode: gameMode.value,
    message: message.value,
    micRequired: micRequired.value,
  })

  isSending.value = false
  emit('close')
}
</script>

<style scoped>
/* ── Overlay Backdrop ────────────────────── */
.modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 999;
  background: rgba(5, 5, 10, 0.82);
  backdrop-filter: blur(12px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

/* Modal animation */
.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
  transform: scale(0.94) translateY(12px);
}

/* ── Modal Card ──────────────────────────── */
.modal-card {
  width: 100%;
  max-width: 520px;
  background: rgba(17, 17, 24, 0.96);
  border: 1px solid rgba(124, 58, 237, 0.3);
  border-radius: 20px;
  padding: 24px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(124, 58, 237, 0.15);
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Header */
.modal-card__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.modal-card__title-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.modal-card__icon-badge {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: rgba(124, 58, 237, 0.18);
  color: var(--color-primary-light);
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid rgba(124, 58, 237, 0.3);
}

.modal-card__title {
  font-size: 18px;
  font-weight: 800;
  color: #ffffff;
}

.modal-card__subtitle {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.45);
}

.modal-card__close-btn {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.5);
  width: 32px;
  height: 32px;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}

.modal-card__close-btn:hover {
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
}

/* Recipient Box */
.modal-card__recipient {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(0, 0, 0, 0.35);
  border: 1px solid rgba(255, 255, 255, 0.07);
  padding: 12px 16px;
  border-radius: 14px;
}

.modal-card__avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  font-weight: 800;
  color: #ffffff;
  flex-shrink: 0;
}

.modal-card__recipient-info {
  flex: 1;
  min-width: 0;
}

.modal-card__recipient-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.modal-card__recipient-name {
  font-size: 14px;
  font-weight: 700;
  color: #ffffff;
}

.modal-card__rank-tag {
  font-size: 10px;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 4px;
}

.modal-card__recipient-sub {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.45);
  margin-top: 2px;
}

.modal-card__recipient-stats {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.modal-card__stat-val {
  font-size: 13px;
  font-weight: 700;
  color: #34d399;
}

.modal-card__stat-lbl {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.4);
}

/* Form inputs */
.modal-card__form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.modal-card__grid-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.modal-card__field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.modal-card__label {
  font-size: 12px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.8);
}

.modal-card__select,
.modal-card__textarea {
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 10px;
  padding: 10px 12px;
  font-family: var(--font-family);
  font-size: 13px;
  color: #ffffff;
  outline: none;
  transition: all 0.2s ease;
}

.modal-card__select:focus,
.modal-card__textarea:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 10px rgba(124, 58, 237, 0.25);
}

.modal-card__select option {
  background: #111118;
  color: #ffffff;
}

/* Toggle */
.modal-card__toggle-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(255, 255, 255, 0.03);
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.06);
}

.modal-card__toggle-title {
  font-size: 12px;
  font-weight: 600;
  color: #ffffff;
}

.modal-card__toggle-sub {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.4);
}

/* Switch styling */
.modal-card__switch {
  position: relative;
  display: inline-block;
  width: 38px;
  height: 20px;
}

.modal-card__switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.modal-card__slider {
  position: absolute;
  cursor: pointer;
  inset: 0;
  background-color: rgba(255, 255, 255, 0.15);
  transition: .3s;
  border-radius: 20px;
}

.modal-card__slider:before {
  position: absolute;
  content: "";
  height: 14px;
  width: 14px;
  left: 3px;
  bottom: 3px;
  background-color: white;
  transition: .3s;
  border-radius: 50%;
}

input:checked + .modal-card__slider {
  background: linear-gradient(135deg, var(--color-primary), var(--color-indigo));
}

input:checked + .modal-card__slider:before {
  transform: translateX(18px);
}

/* Quick chips */
.modal-card__quick-chips {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.modal-card__chips-label {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.4);
}

.modal-card__chip {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.65);
  font-size: 11px;
  padding: 5px 10px;
  border-radius: 6px;
  cursor: pointer;
  text-align: left;
  transition: all 0.2s ease;
}

.modal-card__chip:hover {
  background: rgba(124, 58, 237, 0.15);
  border-color: rgba(124, 58, 237, 0.3);
  color: #ffffff;
}

/* Footer Actions */
.modal-card__actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 8px;
}

.btn-submit {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* Spinner */
.spinner {
  width: 14px;
  height: 14px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* ── Responsive ─────────────────────────── */
@media (max-width: 560px) {
  .modal-overlay {
    padding: 0;
    align-items: flex-end;
  }

  .modal-card {
    max-width: 100%;
    border-radius: 20px 20px 0 0;
    padding: 18px;
    max-height: 92vh;
    overflow-y: auto;
  }

  .modal-card__grid-2 {
    grid-template-columns: 1fr;
  }

  .modal-card__recipient {
    flex-wrap: wrap;
  }

  .modal-card__recipient-stats {
    align-items: flex-start;
    flex-direction: row;
    gap: 4px;
  }

  .modal-card__actions {
    flex-direction: column-reverse;
    align-items: stretch;
  }

  .modal-card__actions .btn {
    width: 100%;
    justify-content: center;
  }

  .modal-card__select,
  .modal-card__textarea {
    font-size: 16px;
  }
}
</style>
