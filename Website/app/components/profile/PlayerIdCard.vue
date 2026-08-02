<template>
  <div class="player-card">
    <!-- Banner Image / Gradient -->
    <div class="player-card__banner" :style="{ background: bannerGradient }">
      <div class="player-card__banner-overlay"></div>
      <div class="player-card__status-pill" :class="`player-card__status-pill--${statusSlug}`">
        <span class="player-card__status-dot"></span>
        {{ status }}
      </div>
      <div class="player-card__region-badge">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="10"/>
          <line x1="2" y1="12" x2="22" y2="12"/>
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
        </svg>
        {{ regionShort }}
      </div>
    </div>

    <!-- Header / Avatar section -->
    <div class="player-card__body">
      <div class="player-card__avatar-row">
        <div class="player-card__avatar-wrap" :style="{ borderColor: rankColor || '#7c3aed' }">
          <div class="player-card__avatar" :style="{ background: avatarColor || '#7c3aed' }">
            {{ initial }}
          </div>
          <div class="player-card__mic-badge" v-if="micRequired" title="Mic Required">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/>
              <path d="M19 10v2a7 7 0 0 1-14 0v-2"/>
              <line x1="12" y1="19" x2="12" y2="23"/>
              <line x1="8" y1="23" x2="16" y2="23"/>
            </svg>
          </div>
        </div>

        <div class="player-card__rank-badge" :style="{ background: rankColorBg, borderColor: rankColor }">
          <span class="player-card__rank-icon">⚡</span>
          <span class="player-card__rank-text" :style="{ color: rankColor }">{{ rank || 'Unranked' }}</span>
        </div>
      </div>

      <!-- Identity Info -->
      <div class="player-card__info">
        <div class="player-card__name-row">
          <h2 class="player-card__gamer-tag">{{ gamerTag || 'GamerTag#0000' }}</h2>
          <button class="player-card__copy-btn" @click="copyGamerTag" :title="copied ? 'Copied!' : 'Copy GamerTag'">
            <svg v-if="!copied" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="9" y="9" width="13" height="13" rx="2" ry="2"/>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
            </svg>
            <span v-else class="player-card__copied-text">Copied!</span>
          </button>
        </div>
        <p class="player-card__title">{{ title || 'Competitive Gamer' }}</p>
        <p class="player-card__bio" v-if="bio">{{ bio }}</p>
      </div>

      <!-- Quick Specs / Roles Grid -->
      <div class="player-card__specs">
        <div class="player-card__spec-item">
          <span class="player-card__spec-label">Primary Game</span>
          <span class="player-card__spec-val highlight-game">{{ primaryGame || 'Valorant' }}</span>
        </div>
        <div class="player-card__spec-item">
          <span class="player-card__spec-label">Roles</span>
          <span class="player-card__spec-val">{{ primaryRole }}{{ secondaryRole ? ` / ${secondaryRole}` : '' }}</span>
        </div>
      </div>

      <!-- Stats Bar -->
      <div class="player-card__stats">
        <div class="player-card__stat">
          <span class="player-card__stat-val" style="color: #34d399;">{{ reputationScore }}</span>
          <span class="player-card__stat-lbl">Rep Score</span>
        </div>
        <div class="player-card__stat-divider"></div>
        <div class="player-card__stat">
          <span class="player-card__stat-val" style="color: #a78bfa;">{{ winRate }}</span>
          <span class="player-card__stat-lbl">Win Rate</span>
        </div>
        <div class="player-card__stat-divider"></div>
        <div class="player-card__stat">
          <span class="player-card__stat-val" style="color: #38bdf8;">{{ secondaryGame || 'CS2' }}</span>
          <span class="player-card__stat-lbl">Secondary</span>
        </div>
      </div>

      <!-- Playstyle Tags -->
      <div class="player-card__tags" v-if="playstyleTags && playstyleTags.length">
        <span
          v-for="tag in playstyleTags"
          :key="tag"
          class="player-card__tag"
        >
          #{{ tag }}
        </span>
      </div>

      <!-- Social Handles -->
      <div class="player-card__socials" v-if="discordTag || riotId || steamId">
        <div class="player-card__social-item" v-if="discordTag" title="Discord">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
          </svg>
          <span>{{ discordTag }}</span>
        </div>
        <div class="player-card__social-item" v-if="riotId" title="Riot ID">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          <span>{{ riotId }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{
  gamerTag: string
  title: string
  bio: string
  primaryGame: string
  secondaryGame?: string
  region: string
  rank: string
  rankColor?: string
  primaryRole: string
  secondaryRole?: string
  playstyleTags?: string[]
  micRequired?: boolean
  discordTag?: string
  riotId?: string
  steamId?: string
  avatarColor?: string
  bannerGradient?: string
  reputationScore?: number
  winRate?: string
  status?: string
}>()

const copied = ref(false)

const initial = computed(() => {
  return props.gamerTag ? props.gamerTag.charAt(0).toUpperCase() : 'P'
})

const regionShort = computed(() => {
  if (!props.region) return 'NA'
  const match = props.region.match(/\(([^)]+)\)/)
  return match ? match[1] : props.region
})

const rankColorBg = computed(() => {
  const c = props.rankColor || '#7c3aed'
  return `${c}22`
})

const statusSlug = computed(() => {
  if (!props.status) return 'looking'
  const s = props.status.toLowerCase()
  if (s.includes('squad') || s.includes('looking')) return 'looking'
  if (s.includes('online')) return 'online'
  if (s.includes('game')) return 'ingame'
  return 'offline'
})

function copyGamerTag() {
  if (import.meta.client && props.gamerTag) {
    navigator.clipboard.writeText(props.gamerTag)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2000)
  }
}
</script>

<style scoped>
.player-card {
  width: 100%;
  background: rgba(17, 17, 24, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.4), 0 0 30px rgba(124, 58, 237, 0.1);
  backdrop-filter: blur(12px);
  transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
  position: relative;
}

.player-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 48px rgba(0, 0, 0, 0.5), 0 0 40px rgba(124, 58, 237, 0.2);
  border-color: rgba(124, 58, 237, 0.4);
}

.player-card__banner {
  height: 120px;
  width: 100%;
  position: relative;
  transition: background 0.4s ease;
}

.player-card__banner-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(17, 17, 24, 0.95) 100%);
}

.player-card__status-pill {
  position: absolute;
  top: 14px;
  left: 16px;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 600;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(8px);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.15);
}

.player-card__status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 8px #10b981;
}

.player-card__status-pill--looking .player-card__status-dot {
  background: #10b981;
  box-shadow: 0 0 10px #10b981;
  animation: pulse-dot 1.8s infinite;
}

.player-card__status-pill--ingame .player-card__status-dot {
  background: #f97316;
  box-shadow: 0 0 10px #f97316;
}

.player-card__status-pill--offline .player-card__status-dot {
  background: #6b7280;
  box-shadow: none;
}

@keyframes pulse-dot {
  0% { transform: scale(0.95); opacity: 0.8; }
  50% { transform: scale(1.3); opacity: 1; }
  100% { transform: scale(0.95); opacity: 0.8; }
}

.player-card__region-badge {
  position: absolute;
  top: 14px;
  right: 16px;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 9999px;
  font-size: 11px;
  font-weight: 600;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(8px);
  color: rgba(255, 255, 255, 0.85);
  border: 1px solid rgba(255, 255, 255, 0.15);
}

.player-card__body {
  padding: 0 20px 20px 20px;
  position: relative;
  margin-top: -40px;
}

.player-card__avatar-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  margin-bottom: 14px;
}

.player-card__avatar-wrap {
  width: 72px;
  height: 72px;
  border-radius: 50%;
  padding: 3px;
  background: rgba(17, 17, 24, 1);
  border: 2px solid #7c3aed;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
  position: relative;
}

.player-card__avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  font-weight: 800;
  color: #ffffff;
  text-shadow: 0 2px 4px rgba(0,0,0,0.3);
}

.player-card__mic-badge {
  position: absolute;
  bottom: 0;
  right: -2px;
  background: #10b981;
  color: #ffffff;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #111118;
}

.player-card__rank-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 9999px;
  border: 1px solid;
  font-size: 13px;
  font-weight: 700;
  backdrop-filter: blur(8px);
}

.player-card__info {
  margin-bottom: 16px;
}

.player-card__name-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 2px;
}

.player-card__gamer-tag {
  font-size: 20px;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: -0.4px;
}

.player-card__copy-btn {
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.7);
  padding: 4px 8px;
  border-radius: 6px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  transition: all 0.2s ease;
}

.player-card__copy-btn:hover {
  background: rgba(255, 255, 255, 0.15);
  color: #ffffff;
}

.player-card__copied-text {
  font-size: 10px;
  font-weight: 600;
  color: #10b981;
}

.player-card__title {
  font-size: 13px;
  font-weight: 500;
  color: var(--color-indigo);
  margin-bottom: 8px;
}

.player-card__bio {
  font-size: 12px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.7);
  background: rgba(255, 255, 255, 0.03);
  border-left: 2px solid var(--color-primary);
  padding: 8px 12px;
  border-radius: 0 8px 8px 0;
}

.player-card__specs {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 14px;
  background: rgba(255, 255, 255, 0.03);
  padding: 10px 14px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.05);
}

.player-card__spec-item {
  display: flex;
  flex-direction: column;
}

.player-card__spec-label {
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: rgba(255, 255, 255, 0.4);
  margin-bottom: 2px;
}

.player-card__spec-val {
  font-size: 13px;
  font-weight: 600;
  color: #ffffff;
}

.player-card__spec-val.highlight-game {
  color: #38bdf8;
}

.player-card__stats {
  display: flex;
  align-items: center;
  justify-content: space-around;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 12px;
  padding: 10px 12px;
  margin-bottom: 14px;
  border: 1px solid rgba(255, 255, 255, 0.04);
}

.player-card__stat {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.player-card__stat-val {
  font-size: 16px;
  font-weight: 800;
}

.player-card__stat-lbl {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.45);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.player-card__stat-divider {
  width: 1px;
  height: 24px;
  background: rgba(255, 255, 255, 0.08);
}

.player-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 14px;
}

.player-card__tag {
  font-size: 11px;
  font-weight: 500;
  padding: 3px 10px;
  border-radius: 9999px;
  background: rgba(124, 58, 237, 0.15);
  color: #c4b5fd;
  border: 1px solid rgba(124, 58, 237, 0.3);
}

.player-card__socials {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding-top: 10px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
}

.player-card__social-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  color: rgba(255, 255, 255, 0.6);
}

.player-card__social-item svg {
  color: var(--color-indigo);
}
</style>
