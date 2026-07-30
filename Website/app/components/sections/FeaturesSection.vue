<template>
  <section class="features section" id="features">
    <div class="container">
      <div class="features__header">
        <span class="section-label">{{ store.sectionLabel }}</span>
        <h2 class="section-title">{{ store.sectionTitle }}</h2>
        <p class="section-subtitle">{{ store.sectionSubtitle }}</p>
      </div>

      <div class="features__grid">
        <div
          v-for="feature in store.features"
          :key="feature.id"
          class="features__card card"
          :class="{ 'features__card--wide': feature.wide }"
        >
          <div class="features__icon-wrap" :class="feature.iconColorClass">
            <span class="features__icon" v-html="feature.icon"></span>
          </div>
          <h3 class="features__card-title">{{ feature.title }}</h3>
          <p class="features__card-desc">{{ feature.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useFeaturesStore } from '~/stores/features'
const store = useFeaturesStore()
</script>

<style scoped>
.features { background: #0d0d14; }

.features__header {
  text-align: center;
  margin-bottom: 56px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.features__grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.features__card--wide { grid-column: span 2; }

.features__card {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.features__icon-wrap {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.feature-icon-purple { background: rgba(124,58,237,0.15); color: #8b5cf6; }
.feature-icon-indigo { background: rgba(99,102,241,0.15); color: #818cf8; }
.feature-icon-yellow { background: rgba(234,179,8,0.15);  color: #eab308; }
.feature-icon-orange { background: rgba(249,115,22,0.15); color: #f97316; }
.feature-icon-cyan   { background: rgba(6,182,212,0.15);  color: #06b6d4; }
.feature-icon-green  { background: rgba(16,185,129,0.15); color: #10b981; }
.feature-icon-red    { background: rgba(239,68,68,0.15);  color: #ef4444; }

.features__icon { display: flex; align-items: center; justify-content: center; }

.features__card-title {
  font-size: 16px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: -0.2px;
}

.features__card-desc {
  font-size: 13.5px;
  color: rgba(255,255,255,0.48);
  line-height: 1.65;
}

@media (max-width: 900px) {
  .features__grid { grid-template-columns: repeat(2,1fr); }
  .features__card--wide { grid-column: span 2; }
}

@media (max-width: 580px) {
  .features__grid { grid-template-columns: 1fr; }
  .features__card--wide { grid-column: span 1; }
}
</style>
