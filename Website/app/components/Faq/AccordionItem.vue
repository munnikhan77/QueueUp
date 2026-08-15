<template>
  <div class="faq-item" :class="{ 'faq-item--open': open }">
    <button class="faq-item__question" @click="$emit('toggle')">
      <span>{{ question }}</span>
      <span class="faq-item__chevron">⌄</span>
    </button>
    <div v-show="open" class="faq-item__answer">{{ answer }}</div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  question: string
  answer: string
  open: boolean
}>()

defineEmits<{
  (e: 'toggle'): void
}>()
</script>

<style scoped>
.faq-item {
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  overflow: hidden;
  transition: border-color 0.15s;
}

.faq-item--open {
  border-color: var(--color-border-hover);
}

.faq-item__question {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  background: none;
  border: none;
  color: var(--color-text);
  font-size: 14.5px;
  font-weight: 600;
  text-align: left;
  padding: 18px 20px;
  cursor: pointer;
  font-family: inherit;
}

.faq-item__chevron {
  color: var(--color-text-muted);
  font-size: 18px;
  line-height: 1;
  transition: transform 0.2s;
  flex-shrink: 0;
}

.faq-item--open .faq-item__chevron {
  transform: rotate(180deg);
  color: var(--color-indigo);
}

.faq-item__answer {
  padding: 0 20px 18px;
  font-size: 13.5px;
  line-height: 1.7;
  color: var(--color-text-muted);
}
</style>
