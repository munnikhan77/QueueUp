<template>
  <div class="teammate-card">
    <div class="teammate-card__top">
      <div class="teammate-card__avatar" :style="{ background: avatarColor }">
        {{ avatarInitial }}
      </div>
      <div class="teammate-card__info">
        <h4 class="teammate-card__name">{{ name }}</h4>
        <p class="teammate-card__role">{{ region }} · {{ role }}</p>
      </div>
    </div>

    <div class="teammate-card__tags">
      <span class="teammate-card__game-tag">{{ game }}</span>
      <span class="teammate-card__rank-tag" :style="{ background: rankBgColor, color: rankColor }">
        {{ rank }}
      </span>
    </div>

    <div class="teammate-card__stats">
      <div class="teammate-card__stars">
        <span
          v-for="n in 5"
          :key="n"
          class="teammate-card__star"
          :class="{ 'teammate-card__star--filled': n <= stars }"
        >★</span>
        <span class="teammate-card__rating-value">{{ rating }}</span>
      </div>
      <span class="teammate-card__win-rate">
        <span class="teammate-card__wr-label">WR</span> {{ winRate }}
      </span>
    </div>

    <div class="teammate-card__actions">
      <button
        class="teammate-card__invite-btn"
        :class="{ 'teammate-card__invite-btn--sent': isInvited }"
        :disabled="isInvited"
        @click="$emit('invite')"
      >
        <svg v-if="!isInvited" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
          <circle cx="8.5" cy="7" r="4"/>
          <line x1="20" y1="8" x2="20" y2="14"/>
          <line x1="23" y1="11" x2="17" y2="11"/>
        </svg>
        <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
        {{ isInvited ? 'Invite Sent' : 'Invite' }}
      </button>
      <button class="teammate-card__more-btn">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="1"/>
          <circle cx="19" cy="12" r="1"/>
          <circle cx="5" cy="12" r="1"/>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  name: string
  region: string
  role: string
  game: string
  rank: string
  rankColor: string
  stars: number
  rating: number
  winRate: string
  avatarInitial: string
  avatarColor: string
  isInvited?: boolean
}>()

defineEmits<{
  (e: 'invite'): void
}>()

const rankBgColor = computed(() => {
  return props.rankColor + '22'
})
</script>

<style scoped>
.teammate-card {
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}

.teammate-card:hover {
  border-color: rgba(99, 102, 241, 0.3);
  box-shadow: 0 4px 20px rgba(99, 102, 241, 0.08);
}

.teammate-card__top {
  display: flex;
  align-items: center;
  gap: 10px;
}

.teammate-card__avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 700;
  color: #ffffff;
  flex-shrink: 0;
}

.teammate-card__info {
  min-width: 0;
}

.teammate-card__name {
  font-size: 13px;
  font-weight: 600;
  color: #ffffff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.teammate-card__role {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.4);
  margin-top: 1px;
}

.teammate-card__tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.teammate-card__game-tag {
  font-size: 11px;
  font-weight: 500;
  color: #ef4444;
  background: rgba(239, 68, 68, 0.12);
  padding: 2px 8px;
  border-radius: 4px;
}

.teammate-card__rank-tag {
  font-size: 11px;
  font-weight: 500;
  padding: 2px 8px;
  border-radius: 4px;
}

.teammate-card__stats {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.teammate-card__stars {
  display: flex;
  align-items: center;
  gap: 1px;
}

.teammate-card__star {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.15);
}

.teammate-card__star--filled {
  color: #eab308;
}

.teammate-card__rating-value {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.5);
  margin-left: 6px;
}

.teammate-card__win-rate {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.5);
}

.teammate-card__wr-label {
  color: rgba(255, 255, 255, 0.3);
}

.teammate-card__actions {
  display: flex;
  gap: 8px;
  align-items: center;
}

.teammate-card__invite-btn {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 500;
  color: #ffffff;
  background: linear-gradient(135deg, #7c3aed, #6366f1);
  border: none;
  padding: 7px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.teammate-card__invite-btn--sent {
  background: rgba(16, 185, 129, 0.15) !important;
  color: #10b981 !important;
  border: 1px solid rgba(16, 185, 129, 0.3) !important;
  cursor: default !important;
}

.teammate-card__more-btn {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  transition: all 0.2s ease;
}

.teammate-card__more-btn:hover {
  background: rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.7);
}
</style>
