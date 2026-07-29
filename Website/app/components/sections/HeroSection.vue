<template>
  <section class="hero" id="home">
    <!-- Radial glow background -->
    <div class="hero__glow"></div>

    <div class="hero__inner container">
      <!-- Live badge -->
      <div class="hero__badge">
        <span class="hero__badge-dot"></span>
        <span class="hero__badge-text">{{ store.playersOnline.toLocaleString() }} players online right now</span>
      </div>

      <!-- Headline -->
      <h1 class="hero__headline">
        <span class="hero__headline-line hero__headline-white">Find Your Squad.</span>
        <span class="hero__headline-line hero__headline-gradient">Queue Up.</span>
        <span class="hero__headline-line hero__headline-white">Play Better.</span>
      </h1>

      <!-- Subtitle -->
      <p class="hero__subtitle">{{ store.subtitle }}</p>

      <!-- CTA Buttons -->
      <div class="hero__actions">
        <button class="btn btn-primary hero__btn-primary">
          Find Teammates Now
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"/>
            <polyline points="12 5 19 12 12 19"/>
          </svg>
        </button>
        <button class="btn btn-ghost hero__btn-ghost">Browse Players</button>
      </div>

      <!-- Mini stats -->
      <div class="hero__mini-stats">
        <div class="hero__mini-stat">
          <svg class="hero__mini-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
          <span class="hero__mini-label">84,000+ registered players</span>
        </div>
        <span class="hero__mini-divider"></span>
        <div class="hero__mini-stat">
          <svg class="hero__mini-icon hero__mini-icon--cyan" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
          </svg>
          <span class="hero__mini-label">Match in under 60 seconds</span>
        </div>
        <span class="hero__mini-divider"></span>
        <div class="hero__mini-stat">
          <svg class="hero__mini-icon hero__mini-icon--purple" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
          <span class="hero__mini-label">Reputation-verified players</span>
        </div>
      </div>

      <!-- Player Cards Preview -->
      <div class="hero__players">
        <div
          v-for="player in store.featuredPlayers"
          :key="player.id"
          class="hero__player-card"
        >
          <div class="hero__player-top">
            <div class="hero__player-avatar" :class="`hero__avatar--${player.id}`">
              <span class="hero__avatar-initial">{{ player.initial }}</span>
              <span class="hero__avatar-dot"></span>
            </div>
            <div class="hero__player-info">
              <span class="hero__player-name">{{ player.name }}</span>
              <span class="hero__player-game">{{ player.game }}</span>
            </div>
          </div>
          <div class="hero__player-tags">
            <span
              v-for="tag in player.tags"
              :key="tag"
              class="hero__player-tag"
            >{{ tag }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useHeroStore } from '~/stores/hero'

const store = useHeroStore()

onMounted(() => store.startLiveCounter())
onUnmounted(() => store.stopLiveCounter())
</script>

<style scoped>
/* ── Section Shell ─────────────────────────── */
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding-top: 60px;
  overflow: hidden;
}

/* ── Glow Bg ───────────────────────────────── */
.hero__glow {
  position: absolute;
  top: 10%;
  left: 50%;
  transform: translateX(-50%);
  width: 700px;
  height: 500px;
  background: radial-gradient(ellipse at center, rgba(99, 102, 241, 0.12) 0%, rgba(6, 182, 212, 0.06) 40%, transparent 70%);
  pointer-events: none;
  z-index: 0;
}

/* ── Inner ─────────────────────────────────── */
.hero__inner {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0;
  padding-top: 48px;
  padding-bottom: 80px;
}

/* ── Badge ─────────────────────────────────── */
.hero__badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 9999px;
  padding: 6px 16px;
  margin-bottom: 32px;
}

.hero__badge-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #10b981;
  box-shadow: 0 0 8px rgba(16, 185, 129, 0.6);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.7; transform: scale(1.15); }
}

.hero__badge-text {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.7);
  font-weight: 400;
}

/* ── Headline ──────────────────────────────── */
.hero__headline {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 24px;
}

.hero__headline-line {
  display: block;
  font-size: clamp(42px, 7vw, 84px);
  font-weight: 800;
  line-height: 1.1;
  letter-spacing: -2px;
}

.hero__headline-white {
  color: #ffffff;
}

.hero__headline-gradient {
  background: linear-gradient(135deg, #06b6d4, #14b8a6, #10b981);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* ── Subtitle ──────────────────────────────── */
.hero__subtitle {
  font-size: 16px;
  color: rgba(255, 255, 255, 0.55);
  line-height: 1.7;
  max-width: 480px;
  margin-bottom: 36px;
}

/* ── Actions ───────────────────────────────── */
.hero__actions {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: center;
  margin-bottom: 32px;
}

.hero__btn-primary {
  padding: 13px 28px;
  border-radius: 9999px;
  font-size: 15px;
}

.hero__btn-ghost {
  padding: 13px 28px;
  border-radius: 9999px;
  font-size: 15px;
}

/* ── Mini Stats ────────────────────────────── */
.hero__mini-stats {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 52px;
  flex-wrap: wrap;
  justify-content: center;
}

.hero__mini-stat {
  display: flex;
  align-items: center;
  gap: 7px;
}

.hero__mini-divider {
  width: 1px;
  height: 16px;
  background: rgba(255, 255, 255, 0.15);
}

.hero__mini-icon {
  color: rgba(255, 255, 255, 0.45);
  flex-shrink: 0;
}

.hero__mini-icon--cyan {
  color: #06b6d4;
}

.hero__mini-icon--purple {
  color: #8b5cf6;
}

.hero__mini-label {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.55);
}

/* ── Player Cards ──────────────────────────── */
.hero__players {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: center;
}

.hero__player-card {
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 12px;
  padding: 14px 16px;
  width: 200px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: border-color 0.25s ease, transform 0.25s ease;
}

.hero__player-card:hover {
  border-color: rgba(124, 58, 237, 0.4);
  transform: translateY(-2px);
}

.hero__player-top {
  display: flex;
  align-items: center;
  gap: 10px;
}

.hero__player-avatar {
  position: relative;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.hero__avatar--1 { background: #064e3b; }
.hero__avatar--2 { background: #1e3a8a; }
.hero__avatar--3 { background: #78350f; }

.hero__avatar-initial {
  font-size: 15px;
  font-weight: 700;
  color: #ffffff;
}

.hero__avatar-dot {
  position: absolute;
  bottom: 1px;
  right: 1px;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #10b981;
  border: 2px solid #0a0a0f;
}

.hero__player-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  text-align: left;
}

.hero__player-name {
  font-size: 13px;
  font-weight: 600;
  color: #ffffff;
}

.hero__player-game {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.4);
}

.hero__player-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.hero__player-tag {
  font-size: 11px;
  font-weight: 500;
  padding: 3px 8px;
  border-radius: 4px;
  background: rgba(124, 58, 237, 0.15);
  color: rgba(139, 92, 246, 0.9);
  border: 1px solid rgba(124, 58, 237, 0.25);
}

/* ── Responsive ────────────────────────────── */
@media (max-width: 600px) {
  .hero__headline-line {
    letter-spacing: -1px;
  }

  .hero__mini-stats {
    gap: 12px;
  }

  .hero__mini-divider {
    display: none;
  }
}
</style>
