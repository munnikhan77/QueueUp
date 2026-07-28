<template>
  <div class="activity-item">
    <div class="activity-item__icon" :style="{ background: iconBgColor }">
      <span>{{ icon }}</span>
    </div>
    <div class="activity-item__content">
      <p class="activity-item__text">{{ text }}</p>
      <span class="activity-item__time">{{ time }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  icon: string
  iconColor: string
  iconBgColor: string
  text: string
  time: string
}>()
</script>

<style scoped>
.activity-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 10px 0;
}

.activity-item__icon {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  flex-shrink: 0;
}

.activity-item__content {
  flex: 1;
  min-width: 0;
}

.activity-item__text {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.75);
  line-height: 1.4;
}

.activity-item__time {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.3);
  margin-top: 2px;
  display: block;
}
</style>
