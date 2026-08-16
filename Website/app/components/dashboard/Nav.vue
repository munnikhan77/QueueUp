<template>
  <header class="top-nav">
    <!-- Top Glowing Gradient Accent Line -->
    <div class="top-nav__glow-line"></div>

    <div class="top-nav__inner">
      <!-- Left: Brand Logo (QueueUp Beta) -->
      <NuxtLink to="/dashboard" class="top-nav__logo" @click="$emit('tabClick', 'Home')">
        <div class="top-nav__logo-icon">
          <svg width="30" height="26" viewBox="0 0 34 26" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Back controller outline -->
            <path
              d="M7 5C4.8 5 3 6.8 3 9V13C3 14.7 4.2 16 5.5 16C6.4 16 7 15.5 7.5 14.7L8.5 13.5H11.5L12.5 14.7C13 15.5 13.6 16 14.5 16C15.8 16 17 14.7 17 13V9C17 6.8 15.2 5 13 5H7Z"
              stroke="#5056ed"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
              opacity="0.9"
            />
            <!-- Front controller outline -->
            <path
              d="M13 9C10.8 9 9 10.8 9 13V17C9 18.7 10.2 20 11.5 20C12.4 20 13 19.5 13.5 18.7L14.5 17.5H17.5L18.5 18.7C19 19.5 19.6 20 20.5 20C21.8 20 23 18.7 23 17V13C23 10.8 21.2 9 19 9H13Z"
              stroke="#6366f1"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
        <span class="top-nav__logo-text">
          QueueUp
        </span>
      </NuxtLink>

      <!-- Center Nav Links / Tabs -->
      <nav v-if="tabs && tabs.length" class="top-nav__tabs">
        <button
          v-for="tab in tabs"
          :key="tab.label"
          class="top-nav__tab"
          :class="{ 'top-nav__tab--active': tab.active }"
          @click="$emit('tabClick', tab.label)"
        >
          {{ tab.label }}
        </button>
      </nav>

      <!-- Right Actions Area -->
      <div class="top-nav__actions">
        <!-- Find Teammates CTA Button -->
        <button class="top-nav__btn-find" @click="$emit('tabClick', 'Discover')">
          <span>Find teammates</span>
        </button>

        <!-- Notification Bell Icon with Unread Badge -->
        <div class="top-nav__notification-wrap">
          <button
            class="top-nav__icon-btn"
            :title="`${notificationsStore.unreadCount} unread notifications`"
            @click="toggleNotifications"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            <span v-if="notificationsStore.unreadCount > 0" class="top-nav__badge-dot"></span>
          </button>

          <!-- Notifications Dropdown Panel -->
          <Transition name="dropdown-fade">
            <div v-if="notificationsOpen" class="top-nav__notif-panel">
              <div class="top-nav__notif-header">
                <span class="top-nav__notif-title">Notifications</span>
                <button
                  v-if="notificationsStore.unreadCount > 0"
                  class="top-nav__notif-mark-all"
                  @click="notificationsStore.markAllRead()"
                >
                  Mark all read
                </button>
              </div>

              <div v-if="notificationsStore.loading && notificationsStore.items.length === 0" class="top-nav__notif-empty">
                Loading…
              </div>
              <div v-else-if="notificationsStore.items.length === 0" class="top-nav__notif-empty">
                You're all caught up.
              </div>
              <div v-else class="top-nav__notif-list">
                <button
                  v-for="n in notificationsStore.items"
                  :key="n.id"
                  class="top-nav__notif-item"
                  :class="{ 'top-nav__notif-item--unread': !n.readAt }"
                  @click="openNotification(n)"
                >
                  <span class="top-nav__notif-item-dot" :class="{ 'top-nav__notif-item-dot--read': n.readAt }"></span>
                  <span class="top-nav__notif-item-body">
                    <span class="top-nav__notif-item-title">{{ n.title }}</span>
                    <span class="top-nav__notif-item-text">{{ n.body }}</span>
                  </span>
                </button>
              </div>
            </div>
          </Transition>
        </div>

        <!-- User Avatar Circle & Dropdown -->
        <div class="top-nav__user-wrap">
          <button
            class="top-nav__avatar-btn"
            :style="{ background: authStore.user?.avatar ? 'transparent' : (avatarColor || '#22c55e') }"
            @click="dropdownOpen = !dropdownOpen"
          >
            <img v-if="authStore.user?.avatar" :src="authStore.user.avatar" alt="" class="top-nav__avatar-img" />
            <template v-else>{{ avatarInitial || 'U' }}</template>
          </button>

          <!-- Dropdown Menu -->
          <Transition name="dropdown-fade">
            <div v-if="dropdownOpen" class="top-nav__dropdown">
              <button class="top-nav__dropdown-item" @click="handleMyProfile">
                My profile
              </button>
              <div class="top-nav__dropdown-divider"></div>
              <button class="top-nav__dropdown-item" @click="handleFeedback">
                Feedback
              </button>
              <button class="top-nav__dropdown-item" @click="handleSignOut">
                Log out
              </button>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useNotificationsStore, type AppNotification } from '~/stores/notifications'
import { useAuthStore } from '~/stores/auth'

const dropdownOpen = ref(false)
const notificationsOpen = ref(false)
const notificationsStore = useNotificationsStore()
const authStore = useAuthStore()

interface NavTab {
  label: string
  active: boolean
}

defineProps<{
  tabs?: NavTab[]
  username: string
  avatarInitial: string
  avatarColor: string
}>()

const emit = defineEmits<{
  (e: 'tabClick', label: string): void
  (e: 'logout'): void
}>()

function toggleNotifications() {
  notificationsOpen.value = !notificationsOpen.value
  dropdownOpen.value = false
  if (notificationsOpen.value && notificationsStore.items.length === 0) {
    notificationsStore.fetch()
  }
}

async function openNotification(n: AppNotification) {
  notificationsOpen.value = false
  notificationsStore.markRead(n.id)
  emit('tabClick', 'Home')
  await navigateTo('/dashboard')
}

function handleClickOutside(e: MouseEvent) {
  const target = e.target as HTMLElement
  if (!target.closest('.top-nav__notification-wrap')) notificationsOpen.value = false
  if (!target.closest('.top-nav__user-wrap')) dropdownOpen.value = false
}

onMounted(() => document.addEventListener('click', handleClickOutside))
onBeforeUnmount(() => document.removeEventListener('click', handleClickOutside))

function handleMyProfile() {
  dropdownOpen.value = false
  emit('tabClick', 'My profile')
}

function handleFeedback() {
  dropdownOpen.value = false
  emit('tabClick', 'Feedback')
}

function handleSignOut() {
  dropdownOpen.value = false
  emit('logout')
}
</script>

<style scoped>
/* ── Top Navbar Shell ─────────────────────────────────── */
.top-nav {
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: #090a0f;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
}

/* ── Glowing Accent Top Border Line ──────────────────── */
.top-nav__glow-line {
  height: 2px;
  width: 100%;
  background: linear-gradient(90deg, #4338ca 0%, #6366f1 35%, #8b5cf6 65%, #06b6d4 100%);
  box-shadow: 0 0 8px rgba(99, 102, 241, 0.7);
}

/* ── Inner Bar Container ─────────────────────────────── */
.top-nav__inner {
  height: 56px;
  max-width: 1450px;
  margin: 0 auto;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
  gap: 20px;
}

/* ── Brand Logo ──────────────────────────────────────── */
.top-nav__logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  user-select: none;
}

.top-nav__logo-icon {
  display: flex;
  align-items: center;
  justify-content: center;
}

.top-nav__logo-text {
  font-size: 19px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: -0.4px;
  display: flex;
  align-items: flex-start;
  font-family: inherit;
}

/* ── Center Tabs / Links ─────────────────────────────── */
.top-nav__tabs {
  display: flex;
  align-items: center;
  gap: 6px;
}

.top-nav__tab {
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.55);
  font-size: 13.5px;
  font-weight: 500;
  padding: 6px 14px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.18s ease;
  font-family: inherit;
}

.top-nav__tab:hover {
  color: rgba(255, 255, 255, 0.9);
  background: rgba(255, 255, 255, 0.04);
}

.top-nav__tab--active {
  color: #ffffff;
  background: rgba(99, 102, 241, 0.15);
  font-weight: 600;
}

/* ── Right Actions ───────────────────────────────────── */
.top-nav__actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

/* ── Find Teammates Button ───────────────────────────── */
.top-nav__btn-find {
  background: rgba(99, 102, 241, 0.06);
  border: 1px solid rgba(99, 102, 241, 0.35);
  border-radius: 6px;
  color: #818cf8;
  padding: 6px 14px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
  font-family: inherit;
  white-space: nowrap;
}

.top-nav__btn-find:hover {
  background: rgba(99, 102, 241, 0.16);
  border-color: rgba(99, 102, 241, 0.55);
  color: #a5b4fc;
  box-shadow: 0 0 12px rgba(99, 102, 241, 0.25);
  transform: translateY(-1px);
}

/* ── Notification Bell ────────────────────────────────── */
.top-nav__notification-wrap {
  position: relative;
  display: flex;
  align-items: center;
}

.top-nav__icon-btn {
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.75);
  cursor: pointer;
  padding: 6px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  transition: color 0.18s ease, background 0.18s ease;
}

.top-nav__icon-btn:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.05);
}

.top-nav__badge-dot {
  position: absolute;
  top: 5px;
  right: 5px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #f59e0b;
  box-shadow: 0 0 6px rgba(245, 158, 11, 0.8);
}

/* ── Notifications Panel ──────────────────────────────── */
.top-nav__notif-panel {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: 320px;
  max-width: calc(100vw - 24px);
  max-height: 420px;
  display: flex;
  flex-direction: column;
  background: rgba(14, 15, 22, 0.98);
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 10px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(12px);
  z-index: 1050;
}

.top-nav__notif-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 14px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  flex-shrink: 0;
}

.top-nav__notif-title {
  font-size: 13.5px;
  font-weight: 700;
  color: #ffffff;
}

.top-nav__notif-mark-all {
  background: transparent;
  border: none;
  color: #818cf8;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  font-family: inherit;
  padding: 2px 4px;
}

.top-nav__notif-mark-all:hover {
  color: #a5b4fc;
  text-decoration: underline;
}

.top-nav__notif-empty {
  padding: 28px 14px;
  text-align: center;
  color: rgba(255, 255, 255, 0.4);
  font-size: 12.5px;
}

.top-nav__notif-list {
  overflow-y: auto;
}

.top-nav__notif-item {
  width: 100%;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px 14px;
  background: transparent;
  border: none;
  border-bottom: 1px solid rgba(255, 255, 255, 0.04);
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  transition: background 0.15s ease;
}

.top-nav__notif-item:last-child {
  border-bottom: none;
}

.top-nav__notif-item:hover {
  background: rgba(255, 255, 255, 0.04);
}

.top-nav__notif-item--unread {
  background: rgba(99, 102, 241, 0.06);
}

.top-nav__notif-item-dot {
  flex-shrink: 0;
  width: 7px;
  height: 7px;
  margin-top: 5px;
  border-radius: 50%;
  background: #f59e0b;
  box-shadow: 0 0 6px rgba(245, 158, 11, 0.7);
}

.top-nav__notif-item-dot--read {
  background: transparent;
  box-shadow: none;
}

.top-nav__notif-item-body {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.top-nav__notif-item-title {
  font-size: 12.5px;
  font-weight: 700;
  color: #ffffff;
}

.top-nav__notif-item-text {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.55);
  line-height: 1.4;
}

/* ── User Avatar ──────────────────────────────────────── */
.top-nav__user-wrap {
  position: relative;
}

.top-nav__avatar-btn {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: none;
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.top-nav__avatar-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 0 12px rgba(6, 182, 212, 0.4);
}

.top-nav__avatar-img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

/* ── Dropdown Menu ────────────────────────────────────── */
.top-nav__dropdown {
  position: absolute;
  top: calc(100% + 10px);
  right: 0;
  width: 200px;
  background: rgba(14, 15, 22, 0.98);
  border: 1px solid rgba(255, 255, 255, 0.09);
  border-radius: 10px;
  padding: 6px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(12px);
  z-index: 1050;
}

.top-nav__dropdown-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 10px;
}

.top-nav__dropdown-avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  color: #ffffff;
  flex-shrink: 0;
}

.top-nav__dropdown-name {
  font-size: 13px;
  font-weight: 600;
  color: #ffffff;
}

.top-nav__dropdown-sub {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.4);
  margin-top: 1px;
}

.top-nav__dropdown-divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.07);
  margin: 4px 0;
}

.top-nav__dropdown-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 10px;
  background: transparent;
  border: none;
  color: #ef4444;
  font-size: 13px;
  font-weight: 500;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.15s ease;
  text-align: left;
  font-family: inherit;
}

.top-nav__dropdown-item:hover {
  background: rgba(239, 68, 68, 0.1);
}

.top-nav__dropdown-item--neutral {
  color: rgba(255, 255, 255, 0.8);
}

.top-nav__dropdown-item--neutral:hover {
  background: rgba(255, 255, 255, 0.05);
  color: #ffffff;
}

/* ── Dropdown Transition ──────────────────────────────── */
.dropdown-fade-enter-active,
.dropdown-fade-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.dropdown-fade-enter-from,
.dropdown-fade-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

/* ── Responsive ───────────────────────────────────────── */
@media (max-width: 640px) {
  .top-nav__inner {
    padding: 0 14px;
    gap: 8px;
  }

  .top-nav__tabs {
    display: none;
  }

  .top-nav__actions {
    gap: 8px;
  }

  .top-nav__logo-text {
    font-size: 16px;
  }
}

@media (max-width: 400px) {
  .top-nav__btn-find {
    padding: 6px 10px;
    font-size: 12px;
  }
}

@media (max-width: 340px) {
  .top-nav__btn-find {
    display: none;
  }
}
</style>


