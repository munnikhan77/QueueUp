<template>
  <header class="dashboard-header">
    <nav class="dashboard-header__nav">
      <!-- Logo -->
      <NuxtLink to="/" class="dashboard-header__logo">
        <div class="dashboard-header__logo-icon">
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 5L3 15L7 25" stroke="url(#dh1)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M14 5L10 15L14 25" stroke="url(#dh2)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M21 5L17 15L21 25" stroke="url(#dh3)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <defs>
              <linearGradient id="dh1" x1="3" y1="5" x2="7" y2="25" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#7C3AED"/>
                <stop offset="100%" stop-color="#6366F1"/>
              </linearGradient>
              <linearGradient id="dh2" x1="10" y1="5" x2="14" y2="25" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#6366F1"/>
                <stop offset="100%" stop-color="#06B6D4"/>
              </linearGradient>
              <linearGradient id="dh3" x1="17" y1="5" x2="21" y2="25" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#06B6D4"/>
                <stop offset="100%" stop-color="#10B981"/>
              </linearGradient>
            </defs>
          </svg>
        </div>
        <span class="dashboard-header__logo-text">QueueUp</span>
      </NuxtLink>

      <!-- Nav Tabs -->
      <div class="dashboard-header__tabs">
        <button
          v-for="tab in tabs"
          :key="tab.label"
          class="dashboard-header__tab"
          :class="{ 'dashboard-header__tab--active': tab.active }"
          @click="$emit('tabClick', tab.label)"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- User Area -->
      <div class="dashboard-header__user-wrapper" style="position: relative;">
        <div class="dashboard-header__user" @click="dropdownOpen = !dropdownOpen" style="cursor: pointer;">
          <div class="dashboard-header__notification">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            <span class="dashboard-header__badge">{{ notificationCount }}</span>
          </div>
          <div class="dashboard-header__avatar" :style="{ background: avatarColor }">
            {{ avatarInitial }}
          </div>
          <span class="dashboard-header__username">{{ username }}</span>
          <svg class="dashboard-header__chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" :style="{ transform: dropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </div>

        <!-- Dropdown Menu -->
        <div v-if="dropdownOpen" class="dashboard-header__dropdown">
          <!-- User info mini header -->
          <div class="dashboard-header__dropdown-header">
            <div class="dashboard-header__dropdown-avatar" :style="{ background: avatarColor }">
              {{ avatarInitial }}
            </div>
            <div>
              <div class="dashboard-header__dropdown-name">{{ username }}</div>
              <div class="dashboard-header__dropdown-sub">Player Account</div>
            </div>
          </div>
          <div class="dashboard-header__dropdown-divider"></div>

          <!-- Edit Profile -->
          <NuxtLink to="/profile" class="dashboard-header__dropdown-item dashboard-header__dropdown-item--neutral" @click="dropdownOpen = false">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            Edit Profile
          </NuxtLink>

          <div class="dashboard-header__dropdown-divider"></div>

          <!-- Sign out -->
          <button class="dashboard-header__dropdown-item" @click="$emit('logout')">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
            Sign out
          </button>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const dropdownOpen = ref(false)

interface NavTab {
  label: string
  active: boolean
}

defineProps<{
  tabs: NavTab[]
  username: string
  avatarInitial: string
  avatarColor: string
  notificationCount: number
}>()

defineEmits<{
  (e: 'tabClick', label: string): void
  (e: 'logout'): void
}>()
</script>

<style scoped>
.dashboard-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(10, 10, 15, 0.92);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
}

.dashboard-header__nav {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 24px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}

.dashboard-header__logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  flex-shrink: 0;
}

.dashboard-header__logo-icon {
  display: flex;
  align-items: center;
}

.dashboard-header__logo-text {
  font-size: 18px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: -0.3px;
}

.dashboard-header__tabs {
  display: flex;
  align-items: center;
  gap: 4px;
  background: rgba(255, 255, 255, 0.04);
  border-radius: 10px;
  padding: 4px;
}

.dashboard-header__tab {
  font-size: 13px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.5);
  background: transparent;
  border: none;
  padding: 7px 16px;
  border-radius: 7px;
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.dashboard-header__tab:hover {
  color: rgba(255, 255, 255, 0.8);
}

.dashboard-header__tab--active {
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
}

.dashboard-header__user {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.dashboard-header__notification {
  position: relative;
  color: rgba(255, 255, 255, 0.55);
  cursor: pointer;
  transition: color 0.2s;
}

.dashboard-header__notification:hover {
  color: #ffffff;
}

.dashboard-header__badge {
  position: absolute;
  top: -5px;
  right: -6px;
  background: #ef4444;
  color: #ffffff;
  font-size: 9px;
  font-weight: 700;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.dashboard-header__avatar {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 700;
  color: #ffffff;
}

.dashboard-header__username {
  font-size: 13px;
  font-weight: 500;
  color: #ffffff;
}

.dashboard-header__chevron {
  color: rgba(255, 255, 255, 0.4);
}

.dashboard-header__dropdown {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 12px;
  background: rgba(17, 17, 24, 0.95);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  padding: 8px;
  min-width: 160px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(10px);
}

.dashboard-header__dropdown-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  background: transparent;
  border: none;
  color: #ef4444;
  font-size: 13px;
  font-weight: 500;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.2s;
  text-align: left;
}

.dashboard-header__dropdown-item:hover {
  background: rgba(239, 68, 68, 0.1);
}

.dashboard-header__dropdown-item--neutral {
  color: rgba(255, 255, 255, 0.8);
  text-decoration: none;
  font-size: 13px;
  font-weight: 500;
}

.dashboard-header__dropdown-item--neutral:hover {
  background: rgba(255, 255, 255, 0.06);
  color: #ffffff;
}

.dashboard-header__dropdown-header {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px 8px;
}

.dashboard-header__dropdown-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 700;
  color: #ffffff;
  flex-shrink: 0;
}

.dashboard-header__dropdown-name {
  font-size: 13px;
  font-weight: 600;
  color: #ffffff;
}

.dashboard-header__dropdown-sub {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.35);
  margin-top: 1px;
}

.dashboard-header__dropdown-divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.07);
  margin: 4px 0;
}
</style>
