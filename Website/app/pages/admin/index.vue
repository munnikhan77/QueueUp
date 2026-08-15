<template>
  <div class="admin-dashboard">
    <h1 class="admin-dashboard__title">Overview</h1>
    <p class="admin-dashboard__sub">A snapshot of QueueUp right now.</p>

    <div v-if="loading" class="admin-dashboard__loading">Loading stats…</div>
    <div v-else-if="error" class="admin-dashboard__error">{{ error }}</div>

    <div v-else class="admin-dashboard__grid">
      <div v-for="tile in tiles" :key="tile.label" class="admin-stat-tile">
        <div class="admin-stat-tile__icon" :style="{ background: tile.color }">{{ tile.icon }}</div>
        <div class="admin-stat-tile__value">{{ tile.value }}</div>
        <div class="admin-stat-tile__label">{{ tile.label }}</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: ['auth', 'admin'], ssr: false })

interface AdminStats {
  total_users: number
  active_users: number
  banned_users: number
  total_profiles: number
  total_match_requests: number
  open_match_requests: number
  new_users_today: number
  new_users_this_week: number
}

const loading = ref(true)
const error = ref('')
const stats = ref<AdminStats | null>(null)

const tiles = computed(() => {
  if (!stats.value) return []
  return [
    { label: 'Total users', value: stats.value.total_users, icon: '👥', color: '#6366f1' },
    { label: 'Active users', value: stats.value.active_users, icon: '✅', color: '#10b981' },
    { label: 'Banned users', value: stats.value.banned_users, icon: '⛔', color: '#ef4444' },
    { label: 'Player profiles', value: stats.value.total_profiles, icon: '🪪', color: '#06b6d4' },
    { label: 'Match requests', value: stats.value.total_match_requests, icon: '🎮', color: '#f97316' },
    { label: 'Open match requests', value: stats.value.open_match_requests, icon: '🟢', color: '#14b8a6' },
    { label: 'New users today', value: stats.value.new_users_today, icon: '🆕', color: '#7c3aed' },
    { label: 'New users this week', value: stats.value.new_users_this_week, icon: '📈', color: '#8b5cf6' },
  ]
})

onMounted(async () => {
  try {
    stats.value = await useApi<AdminStats>('/admin/stats')
  } catch (err: any) {
    error.value = err?.response?._data?.message || err?.data?.message || 'Could not load stats.'
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.admin-dashboard__title {
  font-size: 22px;
  font-weight: 700;
  color: var(--color-text);
  margin: 0 0 4px;
}

.admin-dashboard__sub {
  font-size: 13.5px;
  color: var(--color-text-muted);
  margin: 0 0 24px;
}

.admin-dashboard__loading,
.admin-dashboard__error {
  color: var(--color-text-muted);
  font-size: 14px;
  padding: 40px 0;
  text-align: center;
}

.admin-dashboard__error {
  color: #f87171;
}

.admin-dashboard__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 14px;
}

.admin-stat-tile {
  background: var(--color-bg-card);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  transition: border-color 0.15s;
}

.admin-stat-tile:hover {
  border-color: var(--color-border-hover);
}

.admin-stat-tile__icon {
  width: 34px;
  height: 34px;
  border-radius: 9px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 15px;
  margin-bottom: 4px;
}

.admin-stat-tile__value {
  font-size: 24px;
  font-weight: 700;
  color: var(--color-text);
  letter-spacing: -0.4px;
}

.admin-stat-tile__label {
  font-size: 12px;
  color: var(--color-text-muted);
}
</style>
