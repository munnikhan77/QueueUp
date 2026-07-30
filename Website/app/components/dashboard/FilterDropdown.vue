<template>
  <div style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 20px;">
    <label style="font-size: 11px; font-weight: 600; color: rgba(255, 255, 255, 0.4); text-transform: uppercase; letter-spacing: 0.5px;">{{ label }}</label>
    <div style="position: relative;">
      <select 
        style="width: 100%; appearance: none; background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 8px; padding: 10px 14px; color: rgba(255, 255, 255, 0.8); font-size: 13px; outline: none; cursor: pointer;"
        @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
      >
        <option v-for="option in options" :key="option" :value="option" style="background: #111118; color: white;">
          {{ option }}
        </option>
      </select>
      <div style="position: absolute; right: 12px; top: 50%; transform: translateY(-50%); pointer-events: none;">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: rgba(255, 255, 255, 0.4);">
          <polyline points="6 9 12 15 18 9"></polyline>
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  label: string
  modelValue?: string
  options: string[]
}>()

defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()
</script>
