<template>
  <q-page class="admin-page">
    <div class="admin-page__header">
      <div>
        <h1 class="admin-page__title">Users</h1>
        <p class="admin-page__sub">Manage all registered players and admins</p>
      </div>
    </div>

    <!-- Filters -->
    <div class="admin-card filters-bar">
      <q-input v-model="search" placeholder="Search by name, email or username…" dense filled dark debounce="400" @update:model-value="loadUsers" class="filters-bar__search">
        <template #prepend><q-icon name="search" color="grey-6" /></template>
      </q-input>
      <q-select v-model="filterRole" :options="roleOptions" dense filled dark label="Role" emit-value map-options @update:model-value="loadUsers" style="min-width:120px" />
      <q-select v-model="filterStatus" :options="statusOptions" dense filled dark label="Status" emit-value map-options @update:model-value="loadUsers" style="min-width:130px" />
      <q-btn icon="refresh" flat round color="grey-5" @click="loadUsers" />
    </div>

    <!-- Table -->
    <div class="admin-card" style="margin-top: 16px; padding: 0; overflow: hidden;">
      <q-table
        :rows="users"
        :columns="columns"
        row-key="id"
        :loading="loading"
        dark
        flat
        hide-bottom
        :rows-per-page-options="[0]"
        class="admin-table"
      >
        <template #body-cell-username="props">
          <q-td :props="props">
            <div class="user-cell">
              <q-avatar size="32px" :style="{ background: avatarColor(props.row.username) }">
                {{ props.row.username?.[0]?.toUpperCase() }}
              </q-avatar>
              <div>
                <div class="user-cell__name">{{ props.row.username }}</div>
                <div class="user-cell__email">{{ props.row.email }}</div>
              </div>
            </div>
          </q-td>
        </template>

        <template #body-cell-role="props">
          <q-td :props="props">
            <q-badge :color="props.row.role === 'admin' ? 'purple' : 'blue-grey'" :label="props.row.role" />
          </q-td>
        </template>

        <template #body-cell-status="props">
          <q-td :props="props">
            <q-badge :color="statusColor(props.row.status)" :label="props.row.status" />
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
              <q-btn flat round dense icon="more_vert" color="grey-5" size="sm">
                <q-menu dark class="action-menu">
                  <q-list dense>
                    <q-item clickable v-close-popup @click="viewUser(props.row)">
                      <q-item-section avatar><q-icon name="visibility" size="16px" /></q-item-section>
                      <q-item-section>View Details</q-item-section>
                    </q-item>
                    <q-item clickable v-close-popup @click="toggleBan(props.row)" v-if="props.row.role !== 'admin'">
                      <q-item-section avatar><q-icon :name="props.row.status === 'banned' ? 'check_circle' : 'block'" size="16px" :color="props.row.status === 'banned' ? 'green' : 'red'" /></q-item-section>
                      <q-item-section :style="{ color: props.row.status === 'banned' ? '#34d399' : '#f87171' }">
                        {{ props.row.status === 'banned' ? 'Unban User' : 'Ban User' }}
                      </q-item-section>
                    </q-item>
                    <q-item clickable v-close-popup @click="promoteToAdmin(props.row)" v-if="props.row.role !== 'admin'">
                      <q-item-section avatar><q-icon name="admin_panel_settings" size="16px" color="purple" /></q-item-section>
                      <q-item-section>Make Admin</q-item-section>
                    </q-item>
                    <q-separator dark spaced />
                    <q-item clickable v-close-popup @click="confirmDelete(props.row)">
                      <q-item-section avatar><q-icon name="delete" size="16px" color="red" /></q-item-section>
                      <q-item-section style="color:#f87171;">Delete</q-item-section>
                    </q-item>
                  </q-list>
                </q-menu>
              </q-btn>
            </div>
          </q-td>
        </template>

        <template #no-data>
          <div class="no-data">
            <q-icon name="group_off" size="40px" color="grey-7" />
            <div>No users found</div>
          </div>
        </template>
      </q-table>

      <!-- Pagination -->
      <div class="table-footer" v-if="pagination.last_page > 1">
        <q-pagination v-model="page" :max="pagination.last_page" @update:model-value="loadUsers" dark color="purple" />
        <span class="table-footer__info">{{ pagination.total }} total users</span>
      </div>
    </div>

    <!-- User Detail Dialog -->
    <q-dialog v-model="detailOpen" dark>
      <q-card class="detail-card" dark>
        <q-card-section class="detail-card__header">
          <q-avatar size="48px" :style="{ background: selectedUser ? avatarColor(selectedUser.username) : '#7c3aed' }">
            {{ selectedUser?.username?.[0]?.toUpperCase() }}
          </q-avatar>
          <div>
            <div class="detail-card__name">{{ selectedUser?.username }}</div>
            <div class="detail-card__email">{{ selectedUser?.email }}</div>
          </div>
          <q-space />
          <q-btn flat round dense icon="close" v-close-popup color="grey-5" />
        </q-card-section>
        <q-separator dark />
        <q-card-section>
          <div class="detail-row" v-if="selectedUser">
            <div class="detail-row__item" v-for="(val, key) in detailFields" :key="key">
              <div class="detail-row__label">{{ key }}</div>
              <div class="detail-row__val">{{ val }}</div>
            </div>
          </div>
        </q-card-section>
      </q-card>
    </q-dialog>

    <!-- Delete Confirm -->
    <q-dialog v-model="deleteOpen" dark>
      <q-card dark class="confirm-card">
        <q-card-section>
          <div class="confirm-title">Delete User?</div>
          <div class="confirm-sub">This will permanently remove <strong>{{ deleteTarget?.username }}</strong> and all their data.</div>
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
import { ref, computed, onMounted } from 'vue'
import { api } from '../services/api.js'

const users = ref([])
const loading = ref(false)
const actionLoading = ref(false)
const search = ref('')
const filterRole = ref(null)
const filterStatus = ref(null)
const page = ref(1)
const pagination = ref({ last_page: 1, total: 0 })

const detailOpen = ref(false)
const deleteOpen = ref(false)
const selectedUser = ref(null)
const deleteTarget = ref(null)

const roleOptions = [
  { label: 'All Roles', value: null },
  { label: 'Player', value: 'player' },
  { label: 'Admin', value: 'admin' },
]
const statusOptions = [
  { label: 'All Statuses', value: null },
  { label: 'Active', value: 'active' },
  { label: 'Banned', value: 'banned' },
  { label: 'Suspended', value: 'suspended' },
]

const columns = [
  { name: 'username', label: 'User', field: 'username', align: 'left', sortable: true },
  { name: 'role', label: 'Role', field: 'role', align: 'left' },
  { name: 'status', label: 'Status', field: 'status', align: 'left' },
  { name: 'created_at', label: 'Joined', field: 'created_at', align: 'left', sortable: true },
  { name: 'actions', label: '', field: 'actions', align: 'right' },
]

const detailFields = computed(() => {
  if (!selectedUser.value) return {}
  const u = selectedUser.value
  return {
    'Full Name': u.name,
    'Username': u.username,
    'Email': u.email,
    'Role': u.role,
    'Status': u.status,
    'Joined': formatDate(u.created_at),
    'Primary Game': u.profile?.primary_game || '—',
    'Region': u.profile?.region || '—',
    'Rank': u.profile?.rank || '—',
    'Reputation': u.profile?.reputation_score ?? '—',
  }
})

const avatarColors = ['#7c3aed','#6366f1','#06b6d4','#10b981','#f97316','#ef4444','#a855f7']
function avatarColor(name = '') {
  return avatarColors[name.charCodeAt(0) % avatarColors.length]
}

function statusColor(s) {
  return s === 'active' ? 'green-7' : s === 'banned' ? 'red-7' : 'orange-7'
}

function formatDate(d) {
  if (!d) return '—'
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

async function loadUsers() {
  loading.value = true
  try {
    const params = { page: page.value }
    if (search.value) params.search = search.value
    if (filterRole.value) params.role = filterRole.value
    if (filterStatus.value) params.status = filterStatus.value
    const res = await api.getUsers(params)
    users.value = res.data || []
    pagination.value = { last_page: res.last_page || 1, total: res.total || 0 }
  } catch (e) {
    console.error(e)
  }
  loading.value = false
}

function viewUser(u) {
  selectedUser.value = u
  detailOpen.value = true
}

async function toggleBan(u) {
  actionLoading.value = true
  try {
    if (u.status === 'banned') {
      await api.unbanUser(u.id)
    } else {
      await api.banUser(u.id)
    }
    await loadUsers()
  } catch (e) { console.error(e) }
  actionLoading.value = false
}

async function promoteToAdmin(u) {
  await api.makeAdmin(u.id)
  await loadUsers()
}

function confirmDelete(u) {
  deleteTarget.value = u
  deleteOpen.value = true
}

async function doDelete() {
  actionLoading.value = true
  try {
    await api.deleteUser(deleteTarget.value.id)
    deleteOpen.value = false
    await loadUsers()
  } catch (e) { console.error(e) }
  actionLoading.value = false
}

onMounted(loadUsers)
</script>

<style scoped>
.admin-page { padding: 28px 32px; background: #07070f; min-height: 100%; color: #fff; }
.admin-page__header { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 20px; }
.admin-page__title { font-size: 26px; font-weight: 800; color: #fff; margin: 0; letter-spacing: -0.5px; }
.admin-page__sub { font-size: 13px; color: rgba(255,255,255,0.4); margin-top: 4px; }

.admin-card { background: rgba(17,17,28,0.8); border: 1px solid rgba(255,255,255,0.07); border-radius: 14px; padding: 16px 20px; }
.filters-bar { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.filters-bar__search { flex: 1; min-width: 200px; }

.user-cell { display: flex; align-items: center; gap: 10px; }
.user-cell__name { font-size: 13px; font-weight: 600; color: #fff; }
.user-cell__email { font-size: 11px; color: rgba(255,255,255,0.4); }
.table-date { font-size: 12px; color: rgba(255,255,255,0.4); }
.row-actions { display: flex; justify-content: flex-end; }

.no-data { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 40px; color: rgba(255,255,255,0.3); font-size: 14px; }

.table-footer { display: flex; align-items: center; justify-content: space-between; padding: 12px 20px; border-top: 1px solid rgba(255,255,255,0.07); }
.table-footer__info { font-size: 12px; color: rgba(255,255,255,0.35); }

.detail-card { background: #111120; min-width: 420px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.1); }
.detail-card__header { display: flex; align-items: center; gap: 14px; }
.detail-card__name { font-size: 16px; font-weight: 700; color: #fff; }
.detail-card__email { font-size: 12px; color: rgba(255,255,255,0.4); }
.detail-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.detail-row__label { font-size: 11px; color: rgba(255,255,255,0.35); margin-bottom: 2px; }
.detail-row__val { font-size: 14px; color: #fff; font-weight: 500; }

.confirm-card { background: #111120; min-width: 340px; border: 1px solid rgba(255,255,255,0.1); border-radius: 14px; }
.confirm-title { font-size: 18px; font-weight: 700; color: #fff; margin-bottom: 8px; }
.confirm-sub { font-size: 13px; color: rgba(255,255,255,0.5); }

.action-menu { background: #1a1a2e !important; border: 1px solid rgba(255,255,255,0.1) !important; }
</style>
