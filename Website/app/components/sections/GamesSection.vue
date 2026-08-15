<template>
  <section class="games section" id="games">
    <div class="container">
      <!-- Header -->
      <div class="games__header">
        <span class="section-label">{{ store.sectionLabel }}</span>
        <h2 class="section-title">{{ store.sectionTitle }}</h2>
        <p class="section-subtitle">{{ store.sectionSubtitle }}</p>
      </div>

      <!-- Grid -->
      <div v-if="!loading" class="games__grid">
        <!-- Featured row (4 cols) -->
        <div class="games__row games__row--featured">
          <div
            v-for="game in featuredGames"
            :key="game.id"
            class="games__card card"
          >
            <div class="games__card-top">
              <span class="games__emoji">{{ game.icon }}</span>
            </div>
            <h3 class="games__card-name">{{ game.name }}</h3>
            <span class="games__card-genre">{{ game.genre }}</span>
          </div>
        </div>

        <!-- Secondary row -->
        <div class="games__row games__row--secondary">
          <div
            v-for="game in secondaryGames"
            :key="game.id"
            class="games__card card"
          >
            <div class="games__card-top">
              <span class="games__emoji">{{ game.icon }}</span>
            </div>
            <h3 class="games__card-name">{{ game.name }}</h3>
            <span class="games__card-genre">{{ game.genre }}</span>
          </div>

          <!-- Coming Soon Card -->
          <div class="games__card games__card--coming card">
            <span class="games__emoji games__emoji--muted">{{ store.comingSoon.emoji }}</span>
            <h3 class="games__coming-label">{{ store.comingSoon.label }}</h3>
            <span class="games__coming-sub">{{ store.comingSoon.sublabel }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useGamesStore } from '~/stores/games'

const store = useGamesStore()
const { games, loading } = useGames()

const featuredGames = computed(() => games.value.slice(0, 4))
const secondaryGames = computed(() => games.value.slice(4))
</script>

<style scoped>
.games { background: #0a0a0f; }

.games__header {
  text-align: center;
  margin-bottom: 56px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

/* ── Grid ──────────────────────────────────── */
.games__grid {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.games__row {
  display: grid;
  gap: 16px;
}

.games__row--featured {
  grid-template-columns: repeat(4, 1fr);
}

.games__row--secondary {
  grid-template-columns: repeat(4, 1fr);
}

/* ── Card ──────────────────────────────────── */
.games__card {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  cursor: pointer;
}

.games__card-top {
  display: flex;
  align-items: center;
  margin-bottom: 4px;
}

.games__emoji {
  font-size: 28px;
  line-height: 1;
}

.games__emoji--muted {
  opacity: 0.4;
  font-size: 24px;
}

/* Names */
.games__card-name {
  font-size: 15px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: -0.2px;
}

.games__card-genre {
  font-size: 12px;
  color: rgba(255,255,255,0.4);
}

/* ── Coming Soon ───────────────────────────── */
.games__card--coming {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 6px;
  border-style: dashed;
}

.games__coming-label {
  font-size: 14px;
  font-weight: 600;
  color: rgba(255,255,255,0.5);
}

.games__coming-sub {
  font-size: 12px;
  color: rgba(255,255,255,0.28);
}

/* ── Responsive ────────────────────────────── */
@media (max-width: 900px) {
  .games__row--featured,
  .games__row--secondary {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 480px) {
  .games__row--featured,
  .games__row--secondary {
    grid-template-columns: 1fr;
  }
}
</style>
