<template>
  <section class="stats">
    <div class="stats__inner container">
      <div
        v-for="stat in store.stats"
        :key="stat.id"
        class="stats__item"
      >
        <span class="stats__value" :class="stat.colorClass">{{ stat.value }}</span>
        <span class="stats__label">{{ stat.label }}</span>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useStatsStore } from '~/stores/stats'

const store = useStatsStore()
onMounted(() => store.fetchStats())
</script>

<style scoped>
/* ── Shell ─────────────────────────────────── */
.stats {
  background: #0e0e16;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
  padding: 40px 24px;
}

/* ── Inner ─────────────────────────────────── */
.stats__inner {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0;
}

/* ── Item ──────────────────────────────────── */
.stats__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 8px 24px;
  border-right: 1px solid rgba(255, 255, 255, 0.06);
}

.stats__item:last-child {
  border-right: none;
}

/* ── Value ─────────────────────────────────── */
.stats__value {
  font-size: clamp(28px, 4vw, 42px);
  font-weight: 800;
  letter-spacing: -1px;
  line-height: 1;
}

/* Color variants */
.stat-purple { color: #8b5cf6; }
.stat-cyan   { color: #06b6d4; }
.stat-green  { color: #10b981; }
.stat-orange { color: #f97316; }

/* ── Label ─────────────────────────────────── */
.stats__label {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.45);
  font-weight: 400;
  text-align: center;
}

/* ── Responsive ────────────────────────────── */
@media (max-width: 640px) {
  .stats__inner {
    grid-template-columns: repeat(2, 1fr);
    gap: 1px;
    background: rgba(255, 255, 255, 0.06);
  }

  .stats__item {
    background: #0e0e16;
    border-right: none;
    padding: 20px 16px;
  }
}
</style>
