<template>
  <div class="invitation-card">
    <div class="invitation-card__header">
      <div class="invitation-card__avatar" :style="{ background: avatarColor }">
        {{ avatarInitial }}
      </div>
      <div class="invitation-card__meta">
        <h4 class="invitation-card__name">{{ name }}</h4>
        <p class="invitation-card__message">{{ message }}</p>
      </div>
      <span class="invitation-card__time">{{ timeAgo }}</span>
    </div>

    <div class="invitation-card__tags">
      <span
        v-for="(tag, i) in tags"
        :key="i"
        class="invitation-card__tag"
        :style="{ color: tag.color, background: tag.bgColor }"
      >
        {{ tag.label }}
      </span>
    </div>

    <div class="invitation-card__actions">
      <button class="invitation-card__accept-btn" @click="$emit('accept')">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
        Accept
      </button>
      <button class="invitation-card__decline-btn" @click="$emit('decline')">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
        Decline
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Tag {
  label: string
  color: string
  bgColor: string
}

defineProps<{
  name: string
  message: string
  tags: Tag[]
  timeAgo: string
  avatarInitial: string
  avatarColor: string
}>()

defineEmits<{
  (e: 'accept'): void
  (e: 'decline'): void
}>()
</script>

<style scoped>
.invitation-card {
  padding: 14px 16px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.invitation-card:last-child {
  border-bottom: none;
}

.invitation-card__header {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.invitation-card__avatar {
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

.invitation-card__meta {
  flex: 1;
  min-width: 0;
}

.invitation-card__name {
  font-size: 13px;
  font-weight: 600;
  color: #ffffff;
}

.invitation-card__message {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.45);
  margin-top: 2px;
  line-height: 1.4;
}

.invitation-card__time {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.3);
  white-space: nowrap;
  flex-shrink: 0;
}

.invitation-card__tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.invitation-card__tag {
  font-size: 10px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 4px;
}

.invitation-card__actions {
  display: flex;
  gap: 8px;
}

.invitation-card__accept-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-size: 12px;
  font-weight: 500;
  color: #10b981;
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.2);
  padding: 6px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.invitation-card__accept-btn:hover {
  background: rgba(16, 185, 129, 0.18);
  border-color: rgba(16, 185, 129, 0.35);
}

.invitation-card__decline-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  font-size: 12px;
  font-weight: 500;
  color: #ef4444;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.2);
  padding: 6px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.invitation-card__decline-btn:hover {
  background: rgba(239, 68, 68, 0.18);
  border-color: rgba(239, 68, 68, 0.35);
}
</style>
