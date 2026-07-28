<template>
  <div class="welcome-banner">
    <div class="welcome-banner__left">
      <span class="welcome-banner__date">{{ date }}</span>
      <h2 class="welcome-banner__greeting">
        Welcome back, <span class="welcome-banner__name">{{ username }}</span> 👋
      </h2>
      <p class="welcome-banner__sub">{{ subtitle }}</p>
    </div>
    <div class="welcome-banner__actions">
      <button class="welcome-banner__btn-ghost" @click="$emit('discord')">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
        Join Discord
      </button>
      <button class="welcome-banner__btn-primary" @click="$emit('findTeammates')">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="8.5" cy="7" r="4"/>
          <line x1="20" y1="8" x2="20" y2="14"/>
          <line x1="23" y1="11" x2="17" y2="11"/>
        </svg>
        Find Teammates
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  date: string
  username: string
  subtitle: string
}>()

defineEmits<{
  (e: 'discord'): void
  (e: 'findTeammates'): void
}>()
</script>

<style scoped>
.welcome-banner {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 20px;
}

.welcome-banner__date {
  font-size: 11px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.3);
  letter-spacing: 0.5px;
  text-transform: uppercase;
  display: block;
  margin-bottom: 4px;
}

.welcome-banner__greeting {
  font-size: 22px;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.3;
}

.welcome-banner__name {
  background: linear-gradient(135deg, #7c3aed, #06b6d4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.welcome-banner__sub {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.4);
  margin-top: 4px;
}

.welcome-banner__actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.welcome-banner__btn-ghost {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.65);
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.12);
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.welcome-banner__btn-ghost:hover {
  border-color: rgba(255, 255, 255, 0.25);
  color: #ffffff;
  background: rgba(255, 255, 255, 0.04);
}

.welcome-banner__btn-primary {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  font-weight: 500;
  color: #ffffff;
  background: linear-gradient(135deg, #7c3aed, #6366f1);
  border: none;
  padding: 8px 18px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.welcome-banner__btn-primary:hover {
  background: linear-gradient(135deg, #6d28d9, #4f46e5);
  box-shadow: 0 4px 16px rgba(124, 58, 237, 0.4);
  transform: translateY(-1px);
}
</style>
