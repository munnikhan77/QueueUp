<template>
  <q-page class="admin-page">
    <div class="admin-page__header">
      <div>
        <h1 class="admin-page__title">Dashboard</h1>
        <p class="admin-page__sub">QueueUp platform overview — real-time data</p>
      </div>
      <q-btn @click="loadStats" icon="refresh" flat round color="grey-5" size="sm" :loading="loading" />
    </div>

    <!-- Stats Cards -->
    <div class="stats-grid" v-if="!loading">
      <div class="stat-card" v-for="card in statCards" :key="card.label">
        <div class="stat-card__icon" :style="{ background: card.iconBg }">{{ card.icon }}</div>
        <div class="stat-card__info">
          <div class="stat-card__value" :style="{ color: card.color }">{{ card.value }}</div>
          <div class="stat-card__label">{{ card.label }}</div>
        </div>
      </div>
    </div>
    <div v-else class="stats-grid">
      <q-skeleton v-for="i in 6" :key="i" class="stat-card-skeleton" />
    </div>

    <!-- Charts Row -->
    <div class="charts-row">
      <!-- User Growth -->
      <div class="admin-card charts-row__chart">
        <div class="admin-card__header">
          <span class="admin-card__title">User Registrations</span>
          <q-badge color="purple" label="Last 7 days" />
        </div>
        <div class="simple-bars">
          <div
            v-for="(d, i) in weeklyData"
            :key="i"
            class="simple-bars__col"
          >
            <div class="simple-bars__bar" :style="{ height: (d.users / maxWeekly * 100) + '%' }"></div>
            <div class="simple-bars__label">{{ d.day }}</div>
          </div>
        </div>
      </div>

      <!-- Platform breakdown -->
      <div class="admin-card charts-row__breakdown">
        <div class="admin-card__header">
          <span class="admin-card__title">Platform Status</span>
        </div>
        <div class="breakdown-list">
          <div class="breakdown-item" v-for="b in breakdown" :key="b.label">
            <span class="breakdown-item__dot" :style="{ background: b.color }"></span>
            <span class="breakdown-item__label">{{ b.label }}</span>
            <span class="breakdown-item__val">{{ b.value }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="admin-card" style="margin-top: 24px;">
      <div class="admin-card__header">
        <span class="admin-card__title">Quick Actions</span>
      </div>
      <div class="quick-actions">
        <q-btn to="/users" icon="group" label="Manage Users" flat class="quick-action-btn" no-caps />
        <q-btn to="/profiles" icon="person_pin" label="View Profiles" flat class="quick-action-btn" no-caps />
        <q-btn to="/matches" icon="sports_esports" label="Match Requests" flat class="quick-action-btn" no-caps />
        <q-btn to="/lobbies" icon="groups" label="Squad Lobbies & Invites" flat class="quick-action-btn" no-caps />
        <q-btn to="/activity" icon="timeline" label="Activity Log" flat class="quick-action-btn" no-caps />
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { api } from '../services/api.js'

const loading = ref(false)
const stats = ref({})

const statCards = computed(() => [
  { icon: '👥', label: 'Total Users',      value: stats.value.total_users ?? '—',         color: '#a78bfa', iconBg: 'rgba(124,58,237,0.15)' },
  { icon: '✅', label: 'Active Users',     value: stats.value.active_users ?? '—',        color: '#34d399', iconBg: 'rgba(16,185,129,0.15)' },
  { icon: '🎮', label: 'Player Profiles',  value: stats.value.total_profiles ?? '—',      color: '#60a5fa', iconBg: 'rgba(59,130,246,0.15)' },
  { icon: '🔥', label: 'Public Lobbies',   value: stats.value.total_public_lobbies ?? '—', color: '#ec4899', iconBg: 'rgba(236,72,153,0.15)' },
  { icon: '📩', label: 'Team Invitations', value: stats.value.total_invitations ?? '—',   color: '#a78bfa', iconBg: 'rgba(124,58,237,0.15)' },
  { icon: '⚔️', label: 'Match Requests',   value: stats.value.total_match_requests ?? '—', color: '#fbbf24', iconBg: 'rgba(234,179,8,0.15)' },
  { icon: '🟢', label: 'Open Matches',     value: stats.value.open_match_requests ?? '—', color: '#34d399', iconBg: 'rgba(16,185,129,0.15)' },
  { icon: '📈', label: 'New This Week',    value: stats.value.new_users_this_week ?? '—', color: '#fb923c', iconBg: 'rgba(249,115,22,0.15)' },
])

const weeklyData = [
  { day: 'Mon', users: 12 }, { day: 'Tue', users: 19 }, { day: 'Wed', users: 8 },
  { day: 'Thu', users: 27 }, { day: 'Fri', users: 35 }, { day: 'Sat', users: 42 }, { day: 'Sun', users: 31 },
]
const maxWeekly = computed(() => Math.max(...weeklyData.map(d => d.users)))

const breakdown = computed(() => [
  { label: 'Active Users',      value: stats.value.active_users ?? '—',        color: '#34d399' },
  { label: 'Public Lobbies',    value: stats.value.total_public_lobbies ?? '—', color: '#ec4899' },
  { label: 'Team Invitations',  value: stats.value.total_invitations ?? '—',   color: '#a78bfa' },
  { label: 'Open Matches',     value: stats.value.open_match_requests ?? '—', color: '#fbbf24' },
])

async function loadStats() {
  loading.value = true
  try {
    stats.value = await api.stats()
  } catch (e) {
    console.error('Failed to load stats', e)
  }
  loading.value = false
}

onMounted(loadStats)
</script>

<style scoped>
.admin-page { padding: 28px 32px; background: #07070f; min-height: 100%; color: #fff; }

.admin-page__header { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 28px; }
.admin-page__title { font-size: 26px; font-weight: 800; color: #fff; margin: 0; letter-spacing: -0.5px; }
.admin-page__sub { font-size: 13px; color: rgba(255,255,255,0.4); margin-top: 4px; }

.stats-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; margin-bottom: 24px; }

.stat-card {
  background: rgba(17,17,28,0.8);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 14px;
  padding: 20px;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: border-color 0.2s;
}
.stat-card:hover { border-color: rgba(124,58,237,0.3); }
.stat-card__icon { width: 44px; height: 44px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 20px; flex-shrink: 0; }
.stat-card__value { font-size: 26px; font-weight: 800; line-height: 1; }
.stat-card__label { font-size: 12px; color: rgba(255,255,255,0.4); margin-top: 4px; }
.stat-card-skeleton { height: 88px; border-radius: 14px; background: rgba(255,255,255,0.04); }

.charts-row { display: grid; grid-template-columns: 1fr 280px; gap: 20px; }

.admin-card {
  background: rgba(17,17,28,0.8);
  border: 1px solid rgba(255,255,255,0.07);
  border-radius: 14px;
  padding: 20px 24px;
}
.admin-card__header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
.admin-card__title { font-size: 14px; font-weight: 700; color: #fff; }

.simple-bars { display: flex; align-items: flex-end; gap: 8px; height: 120px; padding-top: 10px; }
.simple-bars__col { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; height: 100%; justify-content: flex-end; }
.simple-bars__bar { width: 100%; border-radius: 4px 4px 0 0; background: linear-gradient(180deg, #7c3aed, #6366f1); min-height: 4px; transition: height 0.5s ease; }
.simple-bars__label { font-size: 10px; color: rgba(255,255,255,0.3); }

.breakdown-list { display: flex; flex-direction: column; gap: 12px; }
.breakdown-item { display: flex; align-items: center; gap: 10px; }
.breakdown-item__dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
.breakdown-item__label { font-size: 13px; color: rgba(255,255,255,0.6); flex: 1; }
.breakdown-item__val { font-size: 15px; font-weight: 700; color: #fff; }

.quick-actions { display: flex; gap: 12px; flex-wrap: wrap; }
.quick-action-btn { background: rgba(124,58,237,0.1) !important; color: #a78bfa !important; border-radius: 8px !important; border: 1px solid rgba(124,58,237,0.2) !important; }
.quick-action-btn:hover { background: rgba(124,58,237,0.2) !important; }
</style>
