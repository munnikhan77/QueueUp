<template>
  <section class="hiw section" id="how-it-works">
    <div class="container">
      <!-- Header -->
      <div class="hiw__header">
        <span class="section-label">{{ store.sectionLabel }}</span>
        <h2 class="section-title hiw__title">{{ store.sectionTitle }}</h2>
        <p class="section-subtitle hiw__subtitle">{{ store.sectionSubtitle }}</p>
      </div>

      <!-- Steps Grid -->
      <div class="hiw__grid">
        <div
          v-for="step in store.steps"
          :key="step.id"
          class="hiw__card card"
          :class="`hiw__card--${step.id}`"
        >
          <!-- Step Number -->
          <span class="hiw__step-num">{{ step.number }}</span>

          <!-- Icon -->
          <div class="hiw__icon-wrap" :class="step.iconBg">
            <span class="hiw__icon" v-html="step.icon"></span>
          </div>

          <!-- Content -->
          <h3 class="hiw__card-title">{{ step.title }}</h3>
          <p class="hiw__card-desc">{{ step.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useHowItWorksStore } from '~/stores/howItWorks'

const store = useHowItWorksStore()
</script>

<style scoped>
/* ── Section ───────────────────────────────── */
.hiw {
  background: #0a0a0f;
}

/* ── Header ────────────────────────────────── */
.hiw__header {
  text-align: center;
  margin-bottom: 56px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.hiw__title {
  margin: 0;
}

.hiw__subtitle {
  margin: 0;
}

/* ── Grid ──────────────────────────────────── */
.hiw__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

/* ── Card ──────────────────────────────────── */
.hiw__card {
  position: relative;
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  overflow: hidden;
}

/* Card border accent variants */
.hiw__card--1 { border-color: rgba(124, 58, 237, 0.3); }
.hiw__card--2 { border-color: rgba(6, 182, 212, 0.2); }
.hiw__card--3 { border-color: rgba(16, 185, 129, 0.2); }

.hiw__card--1:hover { border-color: rgba(124, 58, 237, 0.6); }
.hiw__card--2:hover { border-color: rgba(6, 182, 212, 0.5); }
.hiw__card--3:hover { border-color: rgba(16, 185, 129, 0.5); }

/* ── Step Number ───────────────────────────── */
.hiw__step-num {
  position: absolute;
  top: 20px;
  right: 24px;
  font-size: 40px;
  font-weight: 800;
  color: rgba(255, 255, 255, 0.05);
  letter-spacing: -2px;
  line-height: 1;
  user-select: none;
}

/* ── Icon Wrap ─────────────────────────────── */
.hiw__icon-wrap {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.step-icon-purple { background: rgba(124, 58, 237, 0.18); color: #8b5cf6; }
.step-icon-cyan   { background: rgba(6, 182, 212, 0.15); color: #06b6d4; }
.step-icon-green  { background: rgba(16, 185, 129, 0.15); color: #10b981; }

.hiw__icon {
  display: flex;
  align-items: center;
  justify-content: center;
}

/* ── Card Title ────────────────────────────── */
.hiw__card-title {
  font-size: 17px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: -0.3px;
}

/* ── Card Description ──────────────────────── */
.hiw__card-desc {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
  line-height: 1.7;
}

/* ── Responsive ────────────────────────────── */
@media (max-width: 900px) {
  .hiw__grid {
    grid-template-columns: 1fr;
    max-width: 480px;
    margin: 0 auto;
  }
}
</style>
