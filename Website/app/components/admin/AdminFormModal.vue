<template>
  <Teleport to="body">
    <div v-if="open" class="afm-overlay" @click.self="$emit('close')">
      <div class="afm-modal">
        <div class="afm-header">
          <h3>{{ title }}</h3>
          <button class="afm-close" @click="$emit('close')">✕</button>
        </div>
        <form class="afm-body" @submit.prevent="$emit('submit')">
          <slot />
          <p v-if="error" class="afm-error">{{ error }}</p>
          <div class="afm-footer">
            <button type="button" class="afm-cancel-btn" @click="$emit('close')">Cancel</button>
            <button type="submit" class="afm-submit-btn" :disabled="saving">
              {{ saving ? 'Saving…' : submitLabel }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
defineProps<{
  open: boolean
  title: string
  submitLabel?: string
  saving?: boolean
  error?: string
}>()

defineEmits<{
  (e: 'close'): void
  (e: 'submit'): void
}>()
</script>

<style scoped>
/* Visual pattern reused from the "Create Post" modal (dashboard.vue's
   .cpm-* classes) — same overlay/header/body/footer skeleton and tokens,
   generalized so every admin entity screen shares one modal shell. */
.afm-overlay {
  position: fixed;
  inset: 0;
  z-index: 999;
  background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.afm-modal {
  background: #161728;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  width: 100%;
  max-width: 520px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
  overflow: hidden;
}

.afm-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  background: #121320;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  flex-shrink: 0;
}

.afm-header h3 {
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
  margin: 0;
}

.afm-close {
  background: none;
  border: none;
  color: #6b6d87;
  font-size: 16px;
  cursor: pointer;
}

.afm-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  overflow-y: auto;
}

.afm-error {
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
  color: #f87171;
  font-size: 12.5px;
  padding: 8px 12px;
  border-radius: 8px;
  margin: 0;
}

.afm-footer {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 6px;
}

.afm-cancel-btn {
  background: #252640;
  border: none;
  color: #a8aac5;
  padding: 8px 16px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
}

.afm-submit-btn {
  background: #6366f1;
  border: none;
  color: #ffffff;
  padding: 8px 20px;
  border-radius: 8px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 700;
}

.afm-submit-btn:hover {
  background: #4f46e5;
}

.afm-submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
