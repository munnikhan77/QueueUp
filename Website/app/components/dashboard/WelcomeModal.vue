<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div v-if="show" class="welcome-modal__overlay">
        <div class="welcome-modal__card">
          <div class="welcome-modal__header">
            <h2 class="welcome-modal__title">Welcome to QueueUp!</h2>
            <p class="welcome-modal__subtitle">
              Complete your profile and create your first LFG post to improve your chances of finding the perfect match
            </p>
          </div>

          <div class="welcome-modal__progress-section">
            <div class="welcome-modal__progress-text">{{ completedCount }}/2 Completed</div>
            <div class="welcome-modal__progress-bar">
              <div
                class="welcome-modal__progress-fill"
                :style="{ width: `${(completedCount / 2) * 100}%` }"
              ></div>
            </div>
          </div>

          <div class="welcome-modal__steps">
            <!-- Step 1: Complete your profile -->
            <div
              class="welcome-modal__step-item"
              :class="{ 'welcome-modal__step-item--done': step1Done }"
              @click="handleStep1"
            >
              <div class="welcome-modal__step-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
              <span class="welcome-modal__step-label">Complete your profile</span>
              <div v-if="step1Done" class="welcome-modal__check-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
            </div>

            <!-- Step 2: Post your first LFG -->
            <div
              class="welcome-modal__step-item"
              :class="{ 'welcome-modal__step-item--done': step2Done }"
              @click="handleStep2"
            >
              <div class="welcome-modal__step-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
              </div>
              <span class="welcome-modal__step-label">Post your first LFG</span>
              <div v-if="step2Done" class="welcome-modal__check-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
              </div>
            </div>
          </div>

          <div class="welcome-modal__footer">
            <button type="button" class="welcome-modal__next-btn" @click="handleNext">
              Next
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const props = defineProps<{
  show: boolean
}>()

const emit = defineEmits(['close', 'open-create-post', 'open-edit-profile'])

const step1Done = ref(true) // Profile initialized
const step2Done = ref(false)

const completedCount = computed(() => {
  let c = 0
  if (step1Done.value) c++
  if (step2Done.value) c++
  return c
})

function handleStep1() {
  emit('open-edit-profile')
}

function handleStep2() {
  emit('open-create-post')
  step2Done.value = true
}

function handleNext() {
  if (!step2Done.value) {
    emit('open-create-post')
    step2Done.value = true
  } else {
    emit('close')
  }
}
</script>

<style scoped>
.welcome-modal__overlay {
  position: fixed;
  inset: 0;
  background: rgba(8, 9, 15, 0.85);
  backdrop-filter: blur(10px);
  z-index: 99999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.welcome-modal__card {
  width: 100%;
  max-width: 440px;
  background: #161726;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 32px 28px 28px;
  box-shadow: 0 24px 60px rgba(0, 0, 0, 0.7);
  display: flex;
  flex-direction: column;
  gap: 20px;
  color: #ffffff;
  font-family: inherit;
}

.welcome-modal__header {
  text-align: center;
}

.welcome-modal__title {
  font-size: 22px;
  font-weight: 800;
  color: #ffffff;
  margin: 0 0 8px;
  letter-spacing: -0.3px;
}

.welcome-modal__subtitle {
  font-size: 13.5px;
  color: rgba(255, 255, 255, 0.6);
  line-height: 1.45;
  margin: 0;
}

.welcome-modal__progress-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 4px;
}

.welcome-modal__progress-text {
  font-size: 14px;
  font-weight: 700;
  color: #ffffff;
  text-align: center;
}

.welcome-modal__progress-bar {
  width: 100%;
  height: 6px;
  background: rgba(255, 255, 255, 0.08);
  border-radius: 3px;
  overflow: hidden;
}

.welcome-modal__progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #4f46e5, #6366f1);
  border-radius: 3px;
  transition: width 0.3s ease;
  box-shadow: 0 0 12px rgba(99, 102, 241, 0.5);
}

.welcome-modal__steps {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.welcome-modal__step-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 16px;
  background: #1f2035;
  border: 1px solid rgba(255, 255, 255, 0.06);
  border-radius: 10px;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
}

.welcome-modal__step-item:hover {
  background: #272944;
  border-color: rgba(255, 255, 255, 0.12);
}

.welcome-modal__step-item--done {
  background: rgba(67, 56, 202, 0.35);
  border-color: rgba(99, 102, 241, 0.4);
}

.welcome-modal__step-icon {
  color: #a5b4fc;
  display: flex;
  align-items: center;
  justify-content: center;
}

.welcome-modal__step-label {
  flex: 1;
  font-size: 14px;
  font-weight: 600;
  color: #ffffff;
}

.welcome-modal__check-icon {
  color: #6366f1;
  display: flex;
  align-items: center;
  justify-content: center;
}

.welcome-modal__footer {
  display: flex;
  justify-content: center;
  margin-top: 6px;
}

.welcome-modal__next-btn {
  width: 120px;
  background: #4f46e5;
  color: #ffffff;
  border: none;
  border-radius: 8px;
  padding: 10px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.15s, transform 0.1s;
}

.welcome-modal__next-btn:hover {
  background: #4338ca;
  transform: translateY(-1px);
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.25s ease;
}
.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

@media (max-width: 420px) {
  .welcome-modal__overlay {
    padding: 12px;
  }

  .welcome-modal__card {
    padding: 24px 18px 20px;
  }

  .welcome-modal__next-btn {
    width: 100%;
  }
}
</style>
