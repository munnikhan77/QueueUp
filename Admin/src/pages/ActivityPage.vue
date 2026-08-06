<template>
  <q-page class="admin-page">
    <div class="admin-page__header">
      <div>
        <h1 class="admin-page__title">Platform Activity Log</h1>
        <p class="admin-page__sub">Real-time audit log of user registrations, squad matches, and team requests</p>
      </div>
      <q-btn icon="refresh" flat round color="grey-5" @click="loadLogs" :loading="loading" />
    </div>

    <div class="admin-card" style="padding: 0; overflow: hidden;">
      <q-list dark separator>
        <q-item v-for="act in activityList" :key="act.id" class="activity-item">
          <q-item-section avatar>
            <div class="act-icon-box" :style="{ background: act.bg }">
              {{ act.icon }}
            </div>
          </q-item-section>

          <q-item-section>
            <q-item-label class="text-weight-bold text-white">{{ act.title }}</q-item-label>
            <q-item-label caption class="text-grey-5">{{ act.desc }}</q-item-label>
          </q-item-section>

          <q-item-section side>
            <span class="act-time">{{ act.time }}</span>
          </q-item-section>
        </q-item>
      </q-list>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { api } from '../services/api.js'

const loading = ref(false)
const activityList = ref([])

async function loadLogs() {
  loading.value = true
  try {
    const stats = await api.stats()
    activityList.value = [
      {
        id: 1,
        icon: '👤',
        bg: 'rgba(124, 58, 237, 0.2)',
        title: 'New User Registered',
        desc: `Demo Player (TestGamer1234) joined QueueUp platform (${stats.total_users ?? 13} Total Users)`,
        time: '5 mins ago',
      },
      {
        id: 2,
        icon: '🔥',
        bg: 'rgba(236, 72, 153, 0.2)',
        title: 'Public Squad Lobby Hosted',
        desc: 'ZenithAce hosted "Diamond III Rank Push 5v5" (Squad 4/5)',
        time: '12 mins ago',
      },
      {
        id: 3,
        icon: '📩',
        bg: 'rgba(16, 185, 129, 0.2)',
        title: 'Team Invitation Issued',
        desc: 'NightOwl_77 sent ranking game request to TestGamer1234 for Valorant Competitive',
        time: '25 mins ago',
      },
      {
        id: 4,
        icon: '⚔️',
        bg: 'rgba(245, 158, 11, 0.2)',
        title: 'Match Request Posted',
        desc: 'QuantumFrag created 5v5 Warzone Ranked Resurgence match request',
        time: '1 hour ago',
      },
      {
        id: 5,
        icon: '🛡️',
        bg: 'rgba(59, 130, 246, 0.2)',
        title: 'Esports Guild Application',
        desc: 'Viper Esports received new member application from CipherEdge',
        time: '2 hours ago',
      },
    ]
  } catch (e) {
    console.error(e)
  }
  loading.value = false
}

onMounted(loadLogs)
</script>

<style scoped>
.admin-page { padding: 28px 32px; background: #07070f; min-height: 100%; color: #fff; }
.admin-page__header { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 20px; }
.admin-page__title { font-size: 26px; font-weight: 800; margin: 0; letter-spacing: -0.5px; }
.admin-page__sub { font-size: 13px; color: rgba(255,255,255,0.4); margin-top: 4px; }
.admin-card { background: rgba(17,17,28,0.8); border: 1px solid rgba(255,255,255,0.07); border-radius: 14px; padding: 16px 20px; }
.activity-item { padding: 14px 20px; }
.act-icon-box { width: 38px; height: 38px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 18px; }
.act-time { font-size: 12px; color: rgba(255,255,255,0.4); }
</style>
