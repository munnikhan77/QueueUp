<template>
  <div class="pc-wrap">
    <!-- Badge above card (optional) -->
    <div v-if="badgeText" class="pc-badge">
      <span>✨</span>
      <span>{{ badgeText }}</span>
    </div>

    <!-- ── Single unified card ─────────────────── -->
    <div class="pc-card">

      <!-- Top row: game icon · name · platform ·· live/timer · bookmark -->
      <div class="pc-top">
        <div class="pc-top__left">
          <!-- Apex icon -->
          <div class="pc-game-icon">
            <svg v-if="game.toLowerCase().includes('apex')" width="20" height="20" viewBox="0 0 24 24" fill="#ef4444">
              <path d="M12 2L2 22h4.5l2.5-5h6l2.5 5H22L12 2zm0 6.5l2.2 4.5h-4.4L12 8.5z"/>
            </svg>
            <svg v-else-if="game.toLowerCase().includes('valorant')" width="20" height="20" viewBox="0 0 24 24" fill="#fa4454">
              <path d="M2 4h6.5L22 20h-6.5L2 4zm13.5 0H22v6.5L15.5 4z"/>
            </svg>
            <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#818cf8" stroke-width="2">
              <rect x="2" y="6" width="20" height="12" rx="4"/>
              <path d="M6 12h4M8 10v4M15 11.5h.01M18 13.5h.01"/>
            </svg>
          </div>
          <span class="pc-game-name">{{ game }}</span>
          <span class="pc-platform">{{ platform || 'PC' }}</span>
        </div>

        <div class="pc-top__right">
          <span v-if="isLive" class="pc-live">
            <span class="pc-live__dot"></span>LIVE
          </span>
          <span v-else-if="liveTimer" class="pc-timer">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            {{ liveTimer }}
          </span>
          <button class="pc-bookmark" :class="{ 'pc-bookmark--on': saved }" @click="saved = !saved">
            <svg width="16" height="16" viewBox="0 0 24 24" :fill="saved ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- User row -->
      <div class="pc-user">
        <div class="pc-avatar" :style="{ background: userAvatarColor || '#2e3050' }">
          {{ userAvatarInitial || userName.charAt(0).toUpperCase() }}
        </div>
        <div class="pc-user__info">
          <span class="pc-user__name">{{ userName }}</span>
          <span class="pc-user__sub">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
              <path d="M12 2a3 3 0 0 0-3 3v4a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/>
              <path d="M19 10v1a7 7 0 0 1-14 0v-1"/>
            </svg>
            {{ userSubtext || 'EN' }}
          </span>
        </div>
      </div>

      <!-- Message -->
      <div class="pc-message">{{ message }}</div>

      <!-- Tags -->
      <div v-if="tags && tags.length" class="pc-tags">
        <span v-for="(tag, i) in tags" :key="i" class="pc-tag">
          <span v-if="tag.icon">{{ tag.icon }}</span>{{ tag.label }}
        </span>
      </div>

      <!-- Schedule strip -->
      <div class="pc-sched">
        <div class="pc-sched__left">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2"/>
            <line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/>
            <line x1="3" y1="10" x2="21" y2="10"/>
          </svg>
          <span>{{ scheduleDate || 'Today' }}</span>
        </div>
        <div class="pc-sched__right">
          <span v-if="duration" class="pc-sched__chip">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
            </svg>
            {{ duration }}
          </span>
          <span v-if="spotsFilled" class="pc-sched__chip">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
            </svg>
            {{ spotsFilled }}
          </span>
        </div>
      </div>

      <!-- Footer -->
      <div class="pc-footer">
        <div class="pc-footer__left">
          <span v-if="sentTimeAgo" class="pc-footer__time">{{ sentTimeAgo }}</span>
          <span v-if="commentCount !== undefined" class="pc-footer__cmt">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
            </svg>
            {{ commentCount }}
          </span>
        </div>
        <!-- Always just "View" -->
        <button class="pc-btn-view" @click="$emit('view', id)">View</button>
      </div>

    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

export interface TagItem {
  label: string
  icon?: string
  color?: string
  bgColor?: string
}

const props = defineProps<{
  id: string | number
  badgeText?: string
  game: string
  platform?: string
  isLive?: boolean
  liveTimer?: string
  isSaved?: boolean
  userName: string
  userAvatarInitial?: string
  userAvatarColor?: string
  userSubtext?: string
  message: string
  tags?: TagItem[]
  scheduleDate?: string
  duration?: string
  spotsFilled?: string
  sentTimeAgo?: string
  commentCount?: number
  isInvitation?: boolean
  status?: string
}>()

const emit = defineEmits<{
  (e: 'view', id: string | number): void
  (e: 'toggleSave', id: string | number): void
  (e: 'accept', id: string | number): void
  (e: 'decline', id: string | number): void
}>()

const saved = ref(props.isSaved || false)
</script>

<style scoped>
/* ─── Wrapper ───────────────────────────────────── */
.pc-wrap {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}

/* ─── Badge ─────────────────────────────────────── */
.pc-badge {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 600;
  color: #7c85f5;
}

/* ─── Card: one unified bg ──────────────────────── */
.pc-card {
  background: #1e1f30;
  border: 1px solid rgba(255, 255, 255, 0.07);
  border-radius: 12px;
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  width: 100%;
  box-sizing: border-box;
  transition: border-color 0.2s ease;
}
.pc-card:hover {
  border-color: rgba(99, 102, 241, 0.3);
}

/* ─── Top row ───────────────────────────────────── */
.pc-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.pc-top__left {
  display: flex;
  align-items: center;
  gap: 8px;
}
.pc-game-icon {
  display: flex;
  align-items: center;
}
.pc-game-name {
  font-size: 15px;
  font-weight: 700;
  color: #ffffff;
}
.pc-platform {
  font-size: 13px;
  color: #5a5c78;
  font-weight: 500;
}
.pc-top__right {
  display: flex;
  align-items: center;
  gap: 10px;
}

/* LIVE badge */
.pc-live {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: #0e3422;
  color: #22c55e;
  font-size: 10px;
  font-weight: 800;
  padding: 3px 9px;
  border-radius: 10px;
  letter-spacing: 0.8px;
}
.pc-live__dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #22c55e;
  box-shadow: 0 0 5px #22c55e;
  animation: blink 1.8s infinite;
}
@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }

/* Timer badge */
.pc-timer {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: #2d2010;
  color: #f59e0b;
  font-size: 10px;
  font-weight: 700;
  padding: 3px 9px;
  border-radius: 10px;
}

/* Bookmark */
.pc-bookmark {
  background: none;
  border: none;
  padding: 2px;
  cursor: pointer;
  color: #3e405a;
  display: flex;
  align-items: center;
  transition: color 0.15s;
}
.pc-bookmark:hover { color: #ffffff; }
.pc-bookmark--on   { color: #6366f1; }

/* ─── User row ──────────────────────────────────── */
.pc-user {
  display: flex;
  align-items: center;
  gap: 12px;
}
.pc-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 17px;
  font-weight: 700;
  color: #fff;
}
.pc-user__info {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.pc-user__name {
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.15;
}
.pc-user__sub {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: #5a5c78;
}

/* ─── Message ───────────────────────────────────── */
.pc-message {
  background: #252640;
  border-radius: 8px;
  padding: 12px 14px;
  font-size: 13.5px;
  line-height: 1.6;
  color: #c8cadf;
  white-space: pre-line;
}

/* ─── Tags ──────────────────────────────────────── */
.pc-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.pc-tag {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #282a42;
  border-radius: 8px;
  padding: 5px 12px;
  font-size: 12px;
  color: #a8aac5;
  font-weight: 500;
  white-space: nowrap;
}

/* ─── Schedule strip ────────────────────────────── */
.pc-sched {
  background: #2c1520;
  border-radius: 8px;
  padding: 10px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.pc-sched__left {
  display: flex;
  align-items: center;
  gap: 7px;
  font-size: 13px;
  font-weight: 600;
  color: #e2d0d6;
}
.pc-sched__right {
  display: flex;
  align-items: center;
  gap: 14px;
}
.pc-sched__chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12.5px;
  color: #c0a8af;
  font-weight: 500;
}

/* ─── Footer ────────────────────────────────────── */
.pc-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.pc-footer__left {
  display: flex;
  align-items: center;
  gap: 12px;
}
.pc-footer__time {
  font-size: 12px;
  color: #3e405a;
}
.pc-footer__cmt {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  color: #3e405a;
}

/* View button */
.pc-btn-view {
  background: #4338ca;
  color: #ffffff;
  border: none;
  padding: 8px 28px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  transition: background 0.15s, transform 0.12s;
}
.pc-btn-view:hover {
  background: #3730a3;
  transform: translateY(-1px);
}

/* ── Responsive ─────────────────────────────────── */
@media (max-width: 480px) {
  .pc-card {
    padding: 14px 14px;
    gap: 12px;
  }

  .pc-top {
    flex-wrap: wrap;
    row-gap: 8px;
  }

  .pc-user__name {
    font-size: 16px;
  }

  .pc-avatar {
    width: 40px;
    height: 40px;
    font-size: 15px;
  }

  .pc-sched {
    flex-wrap: wrap;
    gap: 8px;
  }

  .pc-footer {
    flex-wrap: wrap;
    gap: 10px;
  }

  .pc-btn-view {
    width: 100%;
    text-align: center;
  }
}
</style>
