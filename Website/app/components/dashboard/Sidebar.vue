<template>
  <aside class="sidebar" :class="{ 'sidebar--collapsed': collapsed }">
    <!-- Nav Items -->
    <nav class="sidebar__nav">
      <button
        v-for="tab in tabs"
        :key="tab.label"
        class="sidebar__nav-item"
        :class="{ 'sidebar__nav-item--active': tab.active }"
        @click="$emit('tabClick', tab.label)"
        :title="collapsed ? tab.label : ''"
      >
        <span class="sidebar__icon">
          <!-- Home -->
          <svg v-if="tab.label === 'Home'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
          <!-- Discover -->
          <svg v-else-if="tab.label === 'Discover'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="10"/>
            <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>
          </svg>
          <!-- Chats -->
          <svg v-else-if="tab.label === 'Chats'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          <!-- Settings -->
          <svg v-else-if="tab.label === 'Settings'" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
        </span>
        <span v-show="!collapsed" class="sidebar__label">{{ tab.label }}</span>
      </button>
    </nav>

    <!-- Spacer -->
    <div class="sidebar__spacer"></div>

    <!-- Feedback CTA Card -->
    <Transition name="cta-fade">
      <div v-if="!collapsed" class="sidebar__cta">
        <!-- Speech Bubble Badge -->
        <div class="sidebar__speech-bubble">
          <div class="sidebar__speech-title">Got 2 minutes?</div>
          <div class="sidebar__speech-sub">Help us get better</div>
        </div>

        <!-- Gamer Girl Graphic -->
        <div class="sidebar__graphic-wrap">
          <img
            src="/images/gamer_girl_feedback.png"
            alt="Feedback"
            class="sidebar__gamer-img"
          />
        </div>

        <button class="sidebar__cta-btn" @click="handleFeedback">
          Share feedback
        </button>
      </div>
    </Transition>

    <!-- Divider -->
    <div v-if="!collapsed" class="sidebar__divider"></div>

    <!-- Collapse Toggle -->
    <button class="sidebar__collapse-btn" @click="collapsed = !collapsed">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" :style="{ transform: collapsed ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }">
        <polyline points="15 18 9 12 15 6"/>
      </svg>
      <span v-show="!collapsed" class="sidebar__collapse-label">Collapse menu</span>
    </button>
  </aside>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useDashboardStore } from '~/stores/dashboard'

const store = useDashboardStore()
const collapsed = ref(false)

interface NavTab {
  label: string
  active: boolean
}

defineProps<{
  tabs: NavTab[]
}>()

defineEmits<{
  (e: 'tabClick', label: string): void
}>()

function handleFeedback() {
  store.toastMessage = 'Thank you for your feedback!'
  setTimeout(() => { store.toastMessage = '' }, 3000)
}
</script>

<style scoped>
/* ── Sidebar Shell ─────────────────────────────────────── */
.sidebar {
  width: 224px;
  background: #11121a;
  border: 1px solid rgba(255, 255, 255, 0.05);
  border-radius: 14px;
  display: flex;
  flex-direction: column;
  padding: 12px 10px;
  gap: 12px;
  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  flex-shrink: 0;
  align-self: flex-start;
  min-height: calc(100vh - 80px);
}

.sidebar--collapsed {
  width: 64px;
}

/* ── Nav Items ─────────────────────────────────────────── */
.sidebar__nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.sidebar__nav-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 16px;
  border-radius: 10px;
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.55);
  font-size: 14.5px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s ease;
  white-space: nowrap;
  text-align: left;
  width: 100%;
  font-family: inherit;
}

.sidebar__nav-item:hover {
  background: rgba(255, 255, 255, 0.04);
  color: rgba(255, 255, 255, 0.85);
}

.sidebar__nav-item--active {
  background: #23253b;
  color: #ffffff;
  font-weight: 600;
}

.sidebar__nav-item--active .sidebar__icon {
  color: #ffffff;
}

.sidebar__icon {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  color: rgba(255, 255, 255, 0.55);
}

.sidebar__nav-item--active .sidebar__icon {
  color: #ffffff;
}

.sidebar__label {
  overflow: hidden;
}

/* ── Spacer ───────────────────────────────────────────── */
.sidebar__spacer {
  flex: 1;
}

/* ── Feedback CTA Card ────────────────────────────────── */
.sidebar__cta {
  position: relative;
  background: #161725;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  padding: 14px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow: hidden;
}

.sidebar__speech-bubble {
  background: linear-gradient(135deg, #7c3aed 0%, #3b82f6 100%);
  border-radius: 10px;
  padding: 10px 14px;
  width: 100%;
  text-align: center;
  position: relative;
  box-shadow: 0 4px 14px rgba(124, 58, 237, 0.3);
}

.sidebar__speech-bubble::after {
  content: '';
  position: absolute;
  bottom: -6px;
  left: 24px;
  width: 10px;
  height: 10px;
  background: #5b55f0;
  transform: rotate(45deg);
}

.sidebar__speech-title {
  font-size: 12.5px;
  font-weight: 700;
  color: #ffffff;
}

.sidebar__speech-sub {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.85);
  font-weight: 500;
}

.sidebar__graphic-wrap {
  width: 100%;
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -4px 0 -8px;
}

.sidebar__gamer-img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  filter: drop-shadow(0 6px 12px rgba(124, 58, 237, 0.4));
}

.sidebar__cta-btn {
  width: 100%;
  padding: 10px 0;
  background: #4044ed;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  transition: all 0.2s ease;
  box-shadow: 0 4px 14px rgba(64, 68, 237, 0.45);
}

.sidebar__cta-btn:hover {
  background: #3337db;
  transform: translateY(-1px);
}

/* ── Divider ─────────────────────────────────────────── */
.sidebar__divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.05);
  margin: 2px 0;
}

/* ── Collapse Button ──────────────────────────────────── */
.sidebar__collapse-btn {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border-radius: 10px;
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.45);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.18s ease;
  width: 100%;
  font-family: inherit;
  white-space: nowrap;
  overflow: hidden;
}

.sidebar__collapse-btn:hover {
  background: rgba(255, 255, 255, 0.04);
  color: rgba(255, 255, 255, 0.75);
}

.sidebar__collapse-label {
  overflow: hidden;
}

/* ── Transitions ─────────────────────────────────────── */
.cta-fade-enter-active,
.cta-fade-leave-active {
  transition: opacity 0.2s ease, transform 0.25s ease;
}

.cta-fade-enter-from,
.cta-fade-leave-to {
  opacity: 0;
  transform: translateY(6px);
}

/* ── Responsive: bottom tab bar on small screens ──────── */
@media (max-width: 768px) {
  .sidebar,
  .sidebar--collapsed {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    top: auto;
    width: 100%;
    min-height: 0;
    flex-direction: row;
    align-items: center;
    justify-content: space-around;
    gap: 0;
    padding: 6px 4px calc(6px + env(safe-area-inset-bottom));
    border-radius: 0;
    border-left: none;
    border-right: none;
    border-bottom: none;
    z-index: 900;
  }

  .sidebar__nav {
    flex-direction: row;
    justify-content: space-around;
    flex: 1;
    gap: 0;
  }

  .sidebar__nav-item {
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 3px;
    padding: 6px 4px;
    width: auto;
    flex: 1;
    min-width: 0;
  }

  .sidebar__label {
    display: block !important;
    font-size: 10px;
    max-width: 100%;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .sidebar__spacer,
  .sidebar__cta,
  .sidebar__divider,
  .sidebar__collapse-btn {
    display: none;
  }
}
</style>
