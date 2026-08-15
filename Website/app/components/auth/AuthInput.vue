<template>
  <div class="auth-input" :class="{ 'auth-input--error': error, 'auth-input--focused': isFocused }">
    <label v-if="label" class="auth-input__label" :for="inputId">{{ label }}</label>
    <div class="auth-input__wrapper">
      <div v-if="$slots.icon" class="auth-input__icon">
        <slot name="icon" />
      </div>
      <input
        :id="inputId"
        class="auth-input__field"
        :class="{ 'auth-input__field--has-icon': $slots.icon }"
        :type="computedType"
        :placeholder="placeholder"
        :value="modelValue"
        :autocomplete="autocomplete"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        @focus="isFocused = true"
        @blur="isFocused = false"
      />
      <button
        v-if="type === 'password'"
        type="button"
        class="auth-input__toggle"
        @click="showPassword = !showPassword"
        tabindex="-1"
      >
        <svg v-if="showPassword" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
          <line x1="1" y1="1" x2="23" y2="23"/>
        </svg>
        <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
          <circle cx="12" cy="12" r="3"/>
        </svg>
      </button>
    </div>
    <span v-if="error" class="auth-input__error">{{ error }}</span>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{
  modelValue: string
  label?: string
  type?: string
  placeholder?: string
  error?: string
  autocomplete?: string
  inputId?: string
}>()

defineEmits<{
  (e: 'update:modelValue', value: string): void
}>()

const isFocused = ref(false)
const showPassword = ref(false)

const computedType = computed(() => {
  if (props.type === 'password') {
    return showPassword.value ? 'text' : 'password'
  }
  return props.type || 'text'
})
</script>

<style scoped>
.auth-input {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.auth-input__label {
  font-size: 13px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.7);
}

.auth-input__wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.auth-input__icon {
  position: absolute;
  left: 14px;
  color: rgba(255, 255, 255, 0.3);
  display: flex;
  align-items: center;
  pointer-events: none;
  transition: color 0.2s;
}

.auth-input--focused .auth-input__icon {
  color: #7c3aed;
}

.auth-input__field {
  width: 100%;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 10px;
  padding: 12px 16px;
  font-size: 14px;
  font-family: var(--font-family);
  color: #ffffff;
  outline: none;
  transition: all 0.2s ease;
}

.auth-input__field--has-icon {
  padding-left: 42px;
}

.auth-input__field::placeholder {
  color: rgba(255, 255, 255, 0.25);
}

.auth-input__field:focus {
  border-color: #7c3aed;
  background: rgba(124, 58, 237, 0.06);
  box-shadow: 0 0 0 3px rgba(124, 58, 237, 0.12);
}

.auth-input--error .auth-input__field {
  border-color: #ef4444;
}

.auth-input--error .auth-input__field:focus {
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.12);
}

.auth-input__toggle {
  position: absolute;
  right: 12px;
  background: transparent;
  border: none;
  color: rgba(255, 255, 255, 0.35);
  cursor: pointer;
  display: flex;
  align-items: center;
  padding: 4px;
  transition: color 0.2s;
}

.auth-input__toggle:hover {
  color: rgba(255, 255, 255, 0.7);
}

.auth-input__error {
  font-size: 12px;
  color: #ef4444;
}

@media (max-width: 480px) {
  .auth-input__field {
    font-size: 16px;
  }
}
</style>
