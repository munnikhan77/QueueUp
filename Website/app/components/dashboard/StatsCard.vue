<template>
  <div class="stats-card">
    <div class="stats-card__icon" :style="{ background: iconBgColor }">
      <span class="stats-card__icon-emoji">{{ icon }}</span>
      <span v-if="showBadge" class="stats-card__badge"></span>
    </div>
    <div class="stats-card__value" :style="{ color: valueColor }">{{ value }}</div>
    <div class="stats-card__label">{{ label }}</div>
    <div class="stats-card__trend" :class="trendClass">
      <span class="stats-card__trend-arrow">{{ trendDirection === 'up' ? '↗' : '↘' }}</span>
      {{ trendText }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  icon: string
  iconBgColor: string
  value: string
  valueColor: string
  label: string
  trendDirection: 'up' | 'down'
  trendText: string
  showBadge?: boolean
}>()

const trendClass = computed(() => ({
  'stats-card__trend--up': props.trendDirection === 'up',
  'stats-card__trend--down': props.trendDirection === 'down',
}))
</script>

<style scoped>
.stats-card {
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
}

.stats-card:hover {
  border-color: rgba(99, 102, 241, 0.25);
  box-shadow: 0 4px 20px rgba(99, 102, 241, 0.06);
}

.stats-card__icon {
  position: relative;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
}

.stats-card__icon-emoji {
  font-size: 16px;
  line-height: 1;
}

.stats-card__badge {
  position: absolute;
  top: -2px;
  right: -2px;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ef4444;
  border: 2px solid var(--color-bg-card);
}

.stats-card__value {
  font-size: 26px;
  font-weight: 700;
  letter-spacing: -0.5px;
  line-height: 1.1;
}

.stats-card__label {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.45);
  font-weight: 400;
}

.stats-card__trend {
  font-size: 11px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 3px;
  margin-top: 2px;
}

.stats-card__trend--up {
  color: #10b981;
}

.stats-card__trend--down {
  color: #ef4444;
}

.stats-card__trend-arrow {
  font-size: 13px;
}
</style>
