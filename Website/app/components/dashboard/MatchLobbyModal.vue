<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div v-if="isOpen && lobby" class="lobby-modal-backdrop" @click.self="close">
        <div class="lobby-modal">
          <!-- Background Glow Effect -->
          <div class="lobby-modal__glow" :style="{ background: rankGlowColor }"></div>

          <!-- Header -->
          <div class="lobby-modal__header">
            <div class="lobby-modal__game-info">
              <div class="game-badge">{{ lobby.game }}</div>
              <h2 class="lobby-title">{{ lobby.gameMode }}</h2>
              <span class="region-chip">🌐 {{ lobby.region }} Server</span>
            </div>

            <div class="lobby-modal__header-actions">
              <!-- Party Code Box -->
              <div class="party-code-box" @click="copyPartyCode">
                <span class="code-lbl">PARTY CODE</span>
                <span class="code-val">{{ lobby.partyCode || '#QUEUE-8942' }}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
              </div>

              <button class="close-btn" @click="close">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>
          </div>

          <!-- Main Lobby Content -->
          <div class="lobby-modal__body">
            <!-- Squad Members Section -->
            <div class="squad-section">
              <div class="section-title-row">
                <h3>Squad Members <span class="squad-count">({{ filledSlots.length }}/5)</span></h3>
                <span class="ready-status-all">🟢 All Members Ready to Launch</span>
              </div>

              <div class="squad-grid">
                <!-- Squad Slot Cards -->
                <div
                  v-for="(member, idx) in 5"
                  :key="idx"
                  class="squad-slot-card"
                  :class="{ 'squad-slot-card--filled': filledSlots[idx], 'squad-slot-card--empty': !filledSlots[idx] }"
                >
                  <template v-if="filledSlots[idx]">
                    <div class="member-header">
                      <div class="member-avatar" :style="{ background: filledSlots[idx].avatarColor }">
                        {{ filledSlots[idx].avatarInitial }}
                        <span class="ready-badge">✓</span>
                      </div>
                      <div class="member-meta">
                        <span class="member-name">{{ filledSlots[idx].name }}</span>
                        <span class="member-role">{{ filledSlots[idx].role }}</span>
                      </div>
                    </div>

                    <div class="member-rank-row">
                      <span class="member-rank" :style="{ color: filledSlots[idx].rankColor }">
                        🏆 {{ filledSlots[idx].rank }}
                      </span>
                      <span class="member-mic" :class="{ active: filledSlots[idx].isSpeaking }">
                        🎤 {{ filledSlots[idx].isSpeaking ? 'Speaking...' : 'Mic On' }}
                      </span>
                    </div>
                  </template>

                  <template v-else>
                    <div class="empty-slot-content">
                      <div class="plus-icon">+</div>
                      <span>Open Squad Slot</span>
                      <span class="inviting-sub">Waiting for player...</span>
                    </div>
                  </template>
                </div>
              </div>
            </div>

            <!-- Voice & Game Communication Control -->
            <div class="comms-panel">
              <div class="comms-panel__voice-status">
                <div class="voice-indicator" :class="{ 'voice-indicator--active': isMicActive }">
                  <div class="pulse-ring"></div>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"></path>
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2"></path>
                    <line x1="12" y1="19" x2="12" y2="23"></line>
                    <line x1="8" y1="23" x2="16" y2="23"></line>
                  </svg>
                </div>
                <div>
                  <div class="comms-title">QueueUp Ultra-Low Latency Voice Connected</div>
                  <div class="comms-sub">Channel: Ranked Squad #1 · Ping: 14ms</div>
                </div>
              </div>

              <div class="comms-actions">
                <button
                  class="comms-btn"
                  :class="{ muted: !isMicActive }"
                  @click="isMicActive = !isMicActive"
                >
                  🎤 {{ isMicActive ? 'Mute Mic' : 'Unmute Mic' }}
                </button>
                <button class="comms-btn discord" @click="openDiscord">
                  🎧 Discord Channel
                </button>
              </div>
            </div>

            <!-- Game Launch Section -->
            <div class="launch-footer">
              <div class="launch-info">
                <span class="match-mode-label">Rank Match Ready</span>
                <p>Click Launch Game to copy party code & start game client automatically.</p>
              </div>

              <div class="launch-buttons">
                <button
                  class="btn-launch-game"
                  :class="{ 'btn-launch-game--launching': isLaunching }"
                  @click="triggerLaunch"
                >
                  <template v-if="!isLaunching">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                      <polygon points="5 3 19 12 5 21 5 3"></polygon>
                    </svg>
                    <span>🚀 LAUNCH {{ lobby.game.toUpperCase() }}</span>
                  </template>
                  <template v-else>
                    <span class="launching-spinner"></span>
                    <span>Starting Game Client in {{ launchCountdown }}s...</span>
                  </template>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

export interface LobbyDetails {
  id: number | string
  game: string
  gameMode: string
  region: string
  partyCode?: string
  senderName: string
  senderRank: string
  senderRole: string
  senderAvatarColor?: string
  senderAvatarInitial?: string
  myRank?: string
  myRole?: string
}

const props = defineProps<{
  isOpen: boolean
  lobby: LobbyDetails | null
}>()

const emit = defineEmits<{(e: 'close'): void}>()

const isMicActive = ref(true)
const isLaunching = ref(false)
const launchCountdown = ref(3)

const filledSlots = computed(() => {
  if (!props.lobby) return []
  return [
    {
      name: 'You (Me)',
      role: props.lobby.myRole || 'Flex Leader',
      rank: props.lobby.myRank || 'Diamond II',
      rankColor: '#06b6d4',
      avatarInitial: 'Y',
      avatarColor: '#7c3aed',
      isSpeaking: false,
    },
    {
      name: props.lobby.senderName || 'NightOwl_77',
      role: props.lobby.senderRole || 'Controller',
      rank: props.lobby.senderRank || 'Diamond I',
      rankColor: '#a78bfa',
      avatarInitial: (props.lobby.senderName || 'N').charAt(0).toUpperCase(),
      avatarColor: props.lobby.senderAvatarColor || '#ef4444',
      isSpeaking: true,
    },
    {
      name: 'ViperMain_99',
      role: 'Initiator',
      rank: 'Diamond III',
      rankColor: '#06b6d4',
      avatarInitial: 'V',
      avatarColor: '#10b981',
      isSpeaking: false,
    }
  ]
})

const rankGlowColor = computed(() => {
  if (!props.lobby) return 'radial-gradient(ellipse at center, rgba(124, 58, 237, 0.25) 0%, transparent 70%)'
  if (props.lobby.senderRank.includes('Immortal')) {
    return 'radial-gradient(ellipse at center, rgba(239, 68, 68, 0.3) 0%, transparent 70%)'
  }
  return 'radial-gradient(ellipse at center, rgba(6, 182, 212, 0.25) 0%, transparent 70%)'
})

function close() {
  emit('close')
}

function copyPartyCode() {
  const code = props.lobby?.partyCode || '#QUEUE-8942'
  navigator.clipboard.writeText(code)
  alert(`Party Code ${code} copied to clipboard! Share or paste in game client.`)
}

function openDiscord() {
  window.open('https://discord.com', '_blank')
}

function triggerLaunch() {
  if (isLaunching.value) return
  isLaunching.value = true
  launchCountdown.value = 3

  const timer = setInterval(() => {
    launchCountdown.value -= 1
    if (launchCountdown.value <= 0) {
      clearInterval(timer)
      isLaunching.value = false
      alert(`🎮 Launching ${props.lobby?.game || 'Game'}! Party code ${props.lobby?.partyCode || '#QUEUE-8942'} copied. Good luck in your rank match!`)
      close()
    }
  }, 1000)
}
</script>

<style scoped>
.lobby-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: rgba(5, 5, 10, 0.85);
  backdrop-filter: blur(16px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.lobby-modal {
  width: 100%;
  max-width: 860px;
  background: #0d0d14;
  border: 1px solid rgba(124, 58, 237, 0.4);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.7);
  position: relative;
}

.lobby-modal__glow {
  position: absolute;
  top: -20%;
  left: 20%;
  width: 500px;
  height: 400px;
  pointer-events: none;
  z-index: 0;
}

.lobby-modal__header {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 30px;
  background: rgba(255, 255, 255, 0.03);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.game-badge {
  font-size: 11px;
  font-weight: 800;
  color: #a78bfa;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.lobby-title {
  font-size: 22px;
  font-weight: 800;
  color: #ffffff;
  margin: 2px 0 4px;
}

.region-chip {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}

.lobby-modal__header-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.party-code-box {
  background: rgba(124, 58, 237, 0.15);
  border: 1px dashed rgba(124, 58, 237, 0.4);
  padding: 8px 14px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: background 0.2s;
}

.party-code-box:hover {
  background: rgba(124, 58, 237, 0.25);
}

.code-lbl {
  font-size: 9px;
  font-weight: 700;
  color: rgba(255, 255, 255, 0.5);
}

.code-val {
  font-size: 14px;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: 0.5px;
}

.close-btn {
  background: rgba(255, 255, 255, 0.06);
  border: none;
  color: white;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background 0.2s;
}

.close-btn:hover {
  background: rgba(239, 68, 68, 0.2);
  color: #f87171;
}

.lobby-modal__body {
  position: relative;
  z-index: 1;
  padding: 26px 30px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.section-title-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.section-title-row h3 {
  font-size: 16px;
  font-weight: 700;
  color: white;
}

.squad-count {
  color: #a78bfa;
}

.ready-status-all {
  font-size: 12px;
  color: #34d399;
  font-weight: 600;
}

.squad-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
}

.squad-slot-card {
  height: 130px;
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.squad-slot-card--filled {
  background: rgba(17, 17, 26, 0.9);
  border-color: rgba(124, 58, 237, 0.3);
}

.member-avatar {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 800;
  color: white;
  position: relative;
}

.ready-badge {
  position: absolute;
  bottom: -4px;
  right: -4px;
  width: 16px;
  height: 16px;
  background: #10b981;
  color: white;
  border-radius: 50%;
  font-size: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
}

.member-meta {
  margin-top: 8px;
  display: flex;
  flex-direction: column;
}

.member-name {
  font-size: 12px;
  font-weight: 700;
  color: white;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.member-role {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.5);
}

.member-rank-row {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 6px;
}

.member-rank {
  font-size: 10px;
  font-weight: 700;
}

.member-mic {
  font-size: 9px;
  color: rgba(255, 255, 255, 0.4);
}

.member-mic.active {
  color: #34d399;
  font-weight: 700;
}

.empty-slot-content {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  color: rgba(255, 255, 255, 0.3);
  font-size: 11px;
}

.plus-icon {
  font-size: 20px;
  margin-bottom: 2px;
}

.inviting-sub {
  font-size: 9px;
  opacity: 0.6;
}

/* Comms Panel */
.comms-panel {
  background: rgba(17, 17, 26, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  padding: 16px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.comms-panel__voice-status {
  display: flex;
  align-items: center;
  gap: 14px;
}

.voice-indicator {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(16, 185, 129, 0.15);
  color: #34d399;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.voice-indicator--active .pulse-ring {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  border: 2px solid rgba(16, 185, 129, 0.5);
  animation: pulse-ring-anim 1.5s infinite;
}

@keyframes pulse-ring-anim {
  0% { transform: scale(0.95); opacity: 0.8; }
  100% { transform: scale(1.3); opacity: 0; }
}

.comms-title {
  font-size: 13px;
  font-weight: 700;
  color: white;
}

.comms-sub {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.5);
}

.comms-actions {
  display: flex;
  gap: 10px;
}

.comms-btn {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: white;
  font-size: 12px;
  font-weight: 600;
  padding: 8px 14px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}

.comms-btn:hover {
  background: rgba(255, 255, 255, 0.12);
}

.comms-btn.muted {
  background: rgba(239, 68, 68, 0.2);
  color: #f87171;
  border-color: rgba(239, 68, 68, 0.4);
}

.comms-btn.discord {
  background: rgba(88, 101, 242, 0.2);
  color: #818cf8;
  border-color: rgba(88, 101, 242, 0.4);
}

/* Launch Footer */
.launch-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(135deg, rgba(124, 58, 237, 0.15), rgba(6, 182, 212, 0.15));
  border: 1px solid rgba(124, 58, 237, 0.3);
  border-radius: 16px;
  padding: 18px 24px;
}

.match-mode-label {
  font-size: 11px;
  font-weight: 800;
  color: #67e8f9;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.launch-info p {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
  margin-top: 2px;
}

.btn-launch-game {
  background: linear-gradient(135deg, #10b981, #059669);
  border: none;
  border-radius: 12px;
  padding: 14px 28px;
  color: white;
  font-size: 15px;
  font-weight: 800;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
  box-shadow: 0 8px 24px rgba(16, 185, 129, 0.4);
  transition: all 0.25s ease;
}

.btn-launch-game:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 30px rgba(16, 185, 129, 0.6);
}

.btn-launch-game--launching {
  background: linear-gradient(135deg, #7c3aed, #6366f1);
  box-shadow: 0 8px 24px rgba(124, 58, 237, 0.4);
}

.launching-spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.modal-fade-enter-active, .modal-fade-leave-active {
  transition: opacity 0.3s ease;
}
.modal-fade-enter-from, .modal-fade-leave-to {
  opacity: 0;
}

@media (max-width: 768px) {
  .squad-grid { grid-template-columns: repeat(2, 1fr); }
  .launch-footer { flex-direction: column; gap: 14px; text-align: center; }
  .comms-panel { flex-direction: column; gap: 14px; text-align: center; }
}

@media (max-width: 560px) {
  .lobby-modal-backdrop {
    padding: 0;
    align-items: flex-end;
  }

  .lobby-modal {
    max-height: 92vh;
    overflow-y: auto;
    border-radius: 20px 20px 0 0;
  }

  .lobby-modal__header {
    flex-wrap: wrap;
    gap: 12px;
    padding: 18px 16px;
  }

  .lobby-modal__header-actions {
    width: 100%;
    justify-content: space-between;
  }

  .lobby-modal__body {
    padding: 18px 16px;
  }

  .squad-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
  }

  .squad-slot-card {
    height: 116px;
    padding: 10px;
  }

  .comms-actions {
    flex-wrap: wrap;
  }

  .comms-btn {
    flex: 1;
  }

  .btn-launch-game {
    width: 100%;
    justify-content: center;
  }
}

@media (max-width: 360px) {
  .squad-grid {
    grid-template-columns: 1fr;
  }
}
</style>
