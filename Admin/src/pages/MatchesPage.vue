<template>
  <q-page class="admin-page">
    <div class="admin-page__header">
      <div>
        <h1 class="admin-page__title">Match Requests</h1>
        <p class="admin-page__sub">Manage all scrim and squad match requests</p>
      </div>
      <q-btn icon="refresh" flat round color="grey-5" @click="loadMatches" :loading="loading" />
    </div>

    <!-- Filters -->
    <div class="admin-card filters-bar">
      <q-select v-model="filterStatus" :options="statusOptions" dense filled dark label="Status" emit-value map-options @update:model-value="loadMatches" style="min-width:140px" />
      <q-select v-model="filterGame" :options="gameOptions" dense filled dark label="Game" emit-value map-options @update:model-value="loadMatches" style="min-width:180px" />
      <q-btn icon="clear" flat round color="grey-5" size="sm" @click="() => { filterStatus = null; filterGame = null; loadMatches() }" />
    </div>

    <!-- Table -->
    <div class="admin-card" style="margin-top: 16px; padding: 0; overflow: hidden;">
      <q-table
        :rows="matches"
        :columns="columns"
        row-key="id"
        :loading="loading"
        dark flat hide-bottom
        :rows-per-page-options="[0]"
        class="admin-table"
      >
        <template #body-cell-user="props">
          <q-td :props="props">
            <div class="user-mini">
              <q-avatar size="26px" :style="{ background: avatarColor(props.row.user?.username) }">
                {{ props.row.user?.username?.[0]?.toUpperCase() }}
              </q-avatar>
              <span>{{ props.row.user?.username || '—' }}</span>
            </div>
          </q-td>
        </template>

        <template #body-cell-status="props">
          <q-td :props="props">
            <q-badge :color="statusColor(props.row.status)" :label="props.row.status" />
          </q-td>
        </template>

        <template #body-cell-mic_required="props">
          <q-td :props="props">
            <q-icon :name="props.row.mic_required ? 'mic' : 'mic_off'" :color="props.row.mic_required ? 'green-5' : 'grey-6'" size="18px" />
          </q-td>
        </template>

        <template #body-cell-created_at="props">
          <q-td :props="props">
            <span class="table-date">{{ formatDate(props.row.created_at) }}</span>
          </q-td>
        </template>

        <template #body-cell-actions="props">
          <q-td :props="props">
            <div class="row-actions">
              <q-btn-group flat>
                <q-btn
                  v-if="props.row.status !== 'open'"
                  flat dense size="sm" label="Open" color="green" no-caps
                  @click="updateStatus(props.row, 'open')"
                />
                <q-btn
                  v-if="props.row.status !== 'filled'"
                  flat dense size="sm" label="Filled" color="blue" no-caps
                  @click="updateStatus(props.row, 'filled')"
                />
                <q-btn
                  v-if="props.row.status !== 'cancelled'"
                  flat dense size="sm" label="Cancel" color="orange" no-caps
                  @click="updateStatus(props.row, 'cancelled')"
                />
                <q-btn flat dense size="sm" icon="delete" color="red" @click="confirmDelete(props.row)" />
              </q-btn-group>
            </div>
          </q-td>
        </template>

        <template #no-data>
          <div class="no-data">
            <q-icon name="sports_esports" size="40px" color="grey-7" />
            <div>No match requests found</div>
          </div>
        </template>
      </q-table>

      <div class="table-footer" v-if="pagination.last_page > 1">
        <q-pagination v-model="page" :max="pagination.last_page" @update:model-value="loadMatches" dark color="purple" />
        <span class="table-footer__info">{{ pagination.total }} total requests</span>
      </div>
    </div>

    <!-- Delete Confirm -->
    <q-dialog v-model="deleteOpen" dark>
      <q-card dark class="confirm-card">
        <q-card-section>
          <div class="confirm-title">Delete Match Request?</div>
          <div class="confirm-sub">This will permanently remove this match request.</div>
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

const matches = ref([])
const loading = ref(false)
const actionLoading = ref(false)
const filterStatus = ref(null)
const filterGame = ref(null)
const page = ref(1)
const pagination = ref({ last_page: 1, total: 0 })
const deleteOpen = ref(false)
const deleteTarget = ref(null)

const statusOptions = [
  { label: 'All Statuses', value: null },
  { label: 'Open', value: 'open' },
  { label: 'Filled', value: 'filled' },
  { label: 'Cancelled', value: 'cancelled' },
]
const gameOptions = [
  { label: 'All Games', value: null },
  { label: 'Valorant', value: 'Valorant' },
  { label: 'CS2', value: 'Counter-Strike 2' },
  { label: 'Apex Legends', value: 'Apex Legends' },
  { label: 'PUBG', value: 'PUBG: Battlegrounds' },
]

const columns = [
  { name: 'user', label: 'Player', field: 'user', align: 'left' },
  { name: 'game', label: 'Game', field: 'game', align: 'left', sortable: true },
  { name: 'game_mode', label: 'Mode', field: 'game_mode', align: 'left' },
  { name: 'role_needed', label: 'Role Needed', field: 'role_needed', align: 'left' },
  { name: 'region', label: 'Region', field: 'region', align: 'left' },
  { name: 'mic_required', label: 'Mic', field: 'mic_required', align: 'center' },
  { name: 'status', label: 'Status', field: 'status', align: 'left' },
  { name: 'created_at', label: 'Created', field: 'created_at', align: 'left', sortable: true },
  { name: 'actions', label: 'Actions', field: 'actions', align: 'right' },
]

const avatarColors = ['#7c3aed','#6366f1','#06b6d4','#10b981','#f97316','#ef4444','#a855f7']
function avatarColor(name = '') {
  return avatarColors[(name?.charCodeAt(0) || 0) % avatarColors.length]
}
function statusColor(s) {
  return s === 'open' ? 'green-7' : s === 'filled' ? 'blue-7' : 'orange-7'
}
function formatDate(d) {
  if (!d) return '—'
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

async function loadMatches() {
  loading.value = true
  try {
    const params = { page: page.value }
    if (filterStatus.value) params.status = filterStatus.value
    if (filterGame.value) params.game = filterGame.value
    const res = await api.getMatchRequests(params)
    matches.value = res.data || []
    pagination.value = { last_page: res.last_page || 1, total: res.total || 0 }
  } catch (e) { console.error(e) }
  loading.value = false
}

async function updateStatus(row, status) {
  await api.updateMatchRequest(row.id, { status })
  await loadMatches()
}

function confirmDelete(m) {
  deleteTarget.value = m
  deleteOpen.value = true
}
async function doDelete() {
  actionLoading.value = true
  try {
    await api.deleteMatchRequest(deleteTarget.value.id)
    deleteOpen.value = false
    await loadMatches()
  } catch (e) { console.error(e) }
  actionLoading.value = false
}

onMounted(loadMatches)
</script>

<style scoped>
.admin-page { padding: 28px 32px; background: #07070f; min-height: 100%; color: #fff; }
.admin-page__header { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 20px; }
.admin-page__title { font-size: 26px; font-weight: 800; margin: 0; letter-spacing: -0.5px; }
.admin-page__sub { font-size: 13px; color: rgba(255,255,255,0.4); margin-top: 4px; }
.admin-card { background: rgba(17,17,28,0.8); border: 1px solid rgba(255,255,255,0.07); border-radius: 14px; padding: 16px 20px; }
.filters-bar { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 0; }
.user-mini { display: flex; align-items: center; gap: 8px; font-size: 13px; color: #fff; }
.table-date { font-size: 12px; color: rgba(255,255,255,0.4); }
.row-actions { display: flex; justify-content: flex-end; }
.no-data { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 40px; color: rgba(255,255,255,0.3); font-size: 14px; }
.table-footer { display: flex; align-items: center; justify-content: space-between; padding: 12px 20px; border-top: 1px solid rgba(255,255,255,0.07); }
.table-footer__info { font-size: 12px; color: rgba(255,255,255,0.35); }
.confirm-card { background: #111120; min-width: 340px; border: 1px solid rgba(255,255,255,0.1); border-radius: 14px; }
.confirm-title { font-size: 18px; font-weight: 700; color: #fff; margin-bottom: 8px; }
.confirm-sub { font-size: 13px; color: rgba(255,255,255,0.5); }
</style>
