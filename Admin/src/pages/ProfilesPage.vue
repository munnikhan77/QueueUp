<template>
  <q-page class="admin-page">
    <div class="admin-page__header">
      <div>
        <h1 class="admin-page__title">Player Profiles</h1>
        <p class="admin-page__sub">Browse and manage all gaming profiles</p>
      </div>
      <q-btn icon="refresh" flat round color="grey-5" @click="loadProfiles" :loading="loading" />
    </div>

    <!-- Filters -->
    <div class="admin-card filters-bar">
      <q-select v-model="filterGame" :options="gameOptions" dense filled dark label="Game" emit-value map-options @update:model-value="loadProfiles" style="min-width:180px" />
      <q-btn icon="refresh" flat round color="grey-5" @click="() => { filterGame = null; loadProfiles() }" />
    </div>

    <!-- Profile Cards Grid -->
    <div class="profiles-grid" v-if="!loading">
      <div class="profile-card" v-for="p in profiles" :key="p.id">
        <div class="profile-card__banner" :style="{ background: p.banner_gradient || 'linear-gradient(135deg,#7c3aed,#06b6d4)' }">
          <q-btn flat round dense icon="delete" size="sm" color="white" class="profile-card__delete" @click="confirmDelete(p)" />
        </div>
        <div class="profile-card__body">
          <div class="profile-card__avatar" :style="{ background: p.avatar_color || '#7c3aed' }">
            {{ p.gamer_tag?.[0]?.toUpperCase() || '?' }}
          </div>
          <div class="profile-card__tag">{{ p.gamer_tag || '—' }}</div>
          <div class="profile-card__title">{{ p.title || '—' }}</div>
          <div class="profile-card__meta">
            <span>{{ p.primary_game || '—' }}</span>
            <span class="dot">·</span>
            <span>{{ p.region || '—' }}</span>
            <span class="dot">·</span>
            <span :style="{ color: p.rank_color || '#fff' }">{{ p.rank || '—' }}</span>
          </div>
          <div class="profile-card__user">
            <q-icon name="person" size="12px" color="grey-6" />
            {{ p.user?.username || '—' }}
          </div>
        </div>
      </div>
    </div>
    <div class="profiles-grid" v-else>
      <q-skeleton v-for="i in 6" :key="i" class="profile-skeleton" />
    </div>

    <div class="no-data" v-if="!loading && profiles.length === 0">
      <q-icon name="person_off" size="40px" color="grey-7" />
      <div>No profiles found</div>
    </div>

    <!-- Pagination -->
    <div class="table-footer" v-if="pagination.last_page > 1">
      <q-pagination v-model="page" :max="pagination.last_page" @update:model-value="loadProfiles" dark color="purple" />
      <span class="table-footer__info">{{ pagination.total }} total profiles</span>
    </div>

    <!-- Delete Confirm -->
    <q-dialog v-model="deleteOpen" dark>
      <q-card dark class="confirm-card">
        <q-card-section>
          <div class="confirm-title">Delete Profile?</div>
          <div class="confirm-sub">Remove <strong>{{ deleteTarget?.gamer_tag }}</strong>'s profile permanently?</div>
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Cancel" v-close-popup color="grey-5" no-caps />
          <q-btn flat label="Delete" color="red" @click="doDelete" :loading="actionLoading" no-caps />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { api } from '../services/api.js'

const profiles = ref([])
const loading = ref(false)
const actionLoading = ref(false)
const filterGame = ref(null)
const page = ref(1)
const pagination = ref({ last_page: 1, total: 0 })
const deleteOpen = ref(false)
const deleteTarget = ref(null)

const gameOptions = [
  { label: 'All Games', value: null },
  { label: 'Valorant', value: 'Valorant' },
  { label: 'Counter-Strike 2', value: 'Counter-Strike 2' },
  { label: 'Apex Legends', value: 'Apex Legends' },
  { label: 'League of Legends', value: 'League of Legends' },
  { label: 'PUBG', value: 'PUBG: Battlegrounds' },
]

async function loadProfiles() {
  loading.value = true
  try {
    const params = { page: page.value }
    if (filterGame.value) params.game = filterGame.value
    const res = await api.getProfiles(params)
    profiles.value = res.data || []
    pagination.value = { last_page: res.last_page || 1, total: res.total || 0 }
  } catch (e) { console.error(e) }
  loading.value = false
}

function confirmDelete(p) {
  deleteTarget.value = p
  deleteOpen.value = true
}

async function doDelete() {
  actionLoading.value = true
  try {
    await api.deleteProfile(deleteTarget.value.id)
    deleteOpen.value = false
    await loadProfiles()
  } catch (e) { console.error(e) }
  actionLoading.value = false
}

onMounted(loadProfiles)
</script>

<style scoped>
.admin-page { padding: 28px 32px; background: #07070f; min-height: 100%; color: #fff; }
.admin-page__header { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 20px; }
.admin-page__title { font-size: 26px; font-weight: 800; margin: 0; letter-spacing: -0.5px; }
.admin-page__sub { font-size: 13px; color: rgba(255,255,255,0.4); margin-top: 4px; }

.admin-card { background: rgba(17,17,28,0.8); border: 1px solid rgba(255,255,255,0.07); border-radius: 14px; padding: 16px 20px; }
.filters-bar { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 20px; }

.profiles-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; margin-top: 20px; }
.profile-skeleton { height: 240px; border-radius: 14px; background: rgba(255,255,255,0.04); }

.profile-card { background: rgba(17,17,28,0.9); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; overflow: hidden; transition: border-color 0.2s; }
.profile-card:hover { border-color: rgba(124,58,237,0.4); }
.profile-card__banner { height: 64px; position: relative; }
.profile-card__delete { position: absolute; top: 4px; right: 4px; opacity: 0; transition: opacity 0.2s; background: rgba(0,0,0,0.4) !important; }
.profile-card:hover .profile-card__delete { opacity: 1; }
.profile-card__body { padding: 14px; }
.profile-card__avatar { width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 700; color: #fff; margin-top: -28px; margin-bottom: 8px; border: 2px solid rgba(255,255,255,0.2); }
.profile-card__tag { font-size: 14px; font-weight: 700; color: #fff; }
.profile-card__title { font-size: 11px; color: rgba(255,255,255,0.4); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.profile-card__meta { display: flex; align-items: center; gap: 4px; font-size: 11px; color: rgba(255,255,255,0.5); margin-top: 8px; flex-wrap: wrap; }
.dot { color: rgba(255,255,255,0.2); }
.profile-card__user { display: flex; align-items: center; gap: 4px; font-size: 11px; color: rgba(255,255,255,0.35); margin-top: 6px; }

.no-data { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 60px 40px; color: rgba(255,255,255,0.3); font-size: 14px; }
.table-footer { display: flex; align-items: center; justify-content: space-between; padding: 16px 0 0; }
.table-footer__info { font-size: 12px; color: rgba(255,255,255,0.35); }

.confirm-card { background: #111120; min-width: 340px; border: 1px solid rgba(255,255,255,0.1); border-radius: 14px; }
.confirm-title { font-size: 18px; font-weight: 700; color: #fff; margin-bottom: 8px; }
.confirm-sub { font-size: 13px; color: rgba(255,255,255,0.5); }
</style>
