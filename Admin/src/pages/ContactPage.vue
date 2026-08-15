<template>
  <q-page class="admin-page">
    <div class="admin-page__header">
      <div>
        <h1 class="admin-page__title">Contact Messages</h1>
        <p class="admin-page__sub">Messages submitted through the website contact form</p>
      </div>
    </div>

    <!-- Filters -->
    <div class="admin-card filters-bar">
      <q-input v-model="search" placeholder="Search by name, email or subject…" dense filled dark debounce="400" @update:model-value="loadContacts" class="filters-bar__search">
        <template #prepend><q-icon name="search" color="grey-6" /></template>
      </q-input>
      <q-select v-model="filterStatus" :options="statusOptions" dense filled dark label="Status" emit-value map-options @update:model-value="loadContacts" style="min-width:140px" />
      <q-btn icon="refresh" flat round color="grey-5" @click="loadContacts" />
    </div>

    <!-- Table -->
    <div class="admin-card" style="margin-top: 16px; padding: 0; overflow: hidden;">
      <q-table
        :rows="contacts"
        :columns="columns"
        row-key="id"
        :loading="loading"
        dark
        flat
        hide-bottom
        :rows-per-page-options="[0]"
        class="admin-table"
      >
        <template #body-cell-name="props">
          <q-td :props="props">
            <div class="user-cell">
              <q-avatar size="32px" :style="{ background: avatarColor(props.row.name) }">
                {{ props.row.name?.[0]?.toUpperCase() }}
              </q-avatar>
              <div>
                <div class="user-cell__name">{{ props.row.name }}</div>
                <div class="user-cell__email">{{ props.row.email }}</div>
              </div>
            </div>
          </q-td>
        </template>

        <template #body-cell-subject="props">
          <q-td :props="props">
            <span class="subject-cell">{{ props.row.subject }}</span>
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
                    <q-item clickable v-close-popup @click="viewContact(props.row)">
                      <q-item-section avatar><q-icon name="visibility" size="16px" /></q-item-section>
                      <q-item-section>View Message</q-item-section>
                    </q-item>
                    <q-item clickable v-close-popup @click="setStatus(props.row, 'read')" v-if="props.row.status !== 'read'">
                      <q-item-section avatar><q-icon name="mark_email_read" size="16px" color="blue" /></q-item-section>
                      <q-item-section>Mark as Read</q-item-section>
                    </q-item>
                    <q-item clickable v-close-popup @click="setStatus(props.row, 'replied')" v-if="props.row.status !== 'replied'">
                      <q-item-section avatar><q-icon name="reply" size="16px" color="green" /></q-item-section>
                      <q-item-section>Mark as Replied</q-item-section>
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
            <q-icon name="mail" size="40px" color="grey-7" />
            <div>No contact messages found</div>
          </div>
        </template>
      </q-table>

      <!-- Pagination -->
      <div class="table-footer" v-if="pagination.last_page > 1">
        <q-pagination v-model="page" :max="pagination.last_page" @update:model-value="loadContacts" dark color="purple" />
        <span class="table-footer__info">{{ pagination.total }} total messages</span>
      </div>
    </div>

    <!-- Message Detail Dialog -->
    <q-dialog v-model="detailOpen" dark>
      <q-card class="detail-card" dark>
        <q-card-section class="detail-card__header">
          <q-avatar size="48px" :style="{ background: selectedContact ? avatarColor(selectedContact.name) : '#7c3aed' }">
            {{ selectedContact?.name?.[0]?.toUpperCase() }}
          </q-avatar>
          <div>
            <div class="detail-card__name">{{ selectedContact?.name }}</div>
            <div class="detail-card__email">{{ selectedContact?.email }}</div>
          </div>
          <q-space />
          <q-btn flat round dense icon="close" v-close-popup color="grey-5" />
        </q-card-section>
        <q-separator dark />
        <q-card-section v-if="selectedContact">
          <div class="detail-row__label">Subject</div>
          <div class="detail-row__val" style="margin-bottom:16px;">{{ selectedContact.subject }}</div>
          <div class="detail-row__label">Message</div>
          <div class="detail-row__val message-body">{{ selectedContact.message }}</div>
        </q-card-section>
      </q-card>
    </q-dialog>

    <!-- Delete Confirm -->
    <q-dialog v-model="deleteOpen" dark>
      <q-card dark class="confirm-card">
        <q-card-section>
          <div class="confirm-title">Delete Message?</div>
          <div class="confirm-sub">This will permanently remove the message from <strong>{{ deleteTarget?.name }}</strong>.</div>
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
import { useQuasar } from 'quasar'
import { api } from '../services/api.js'

const $q = useQuasar()

const contacts = ref([])
const loading = ref(false)
const actionLoading = ref(false)
const search = ref('')
const filterStatus = ref(null)
const page = ref(1)
const pagination = ref({ last_page: 1, total: 0 })

const detailOpen = ref(false)
const deleteOpen = ref(false)
const selectedContact = ref(null)
const deleteTarget = ref(null)

const statusOptions = [
  { label: 'All Statuses', value: null },
  { label: 'New', value: 'new' },
  { label: 'Read', value: 'read' },
  { label: 'Replied', value: 'replied' },
]

const columns = [
  { name: 'name', label: 'From', field: 'name', align: 'left', sortable: true },
  { name: 'subject', label: 'Subject', field: 'subject', align: 'left' },
  { name: 'status', label: 'Status', field: 'status', align: 'left' },
  { name: 'created_at', label: 'Received', field: 'created_at', align: 'left', sortable: true },
  { name: 'actions', label: '', field: 'actions', align: 'right' },
]

const avatarColors = ['#7c3aed','#6366f1','#06b6d4','#10b981','#f97316','#ef4444','#a855f7']
function avatarColor(name = '') {
  return avatarColors[name.charCodeAt(0) % avatarColors.length]
}

function statusColor(s) {
  return s === 'new' ? 'purple-7' : s === 'replied' ? 'green-7' : 'blue-grey-7'
}

function formatDate(d) {
  if (!d) return '—'
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

async function loadContacts() {
  loading.value = true
  try {
    const params = { page: page.value }
    if (search.value) params.search = search.value
    if (filterStatus.value) params.status = filterStatus.value
    const res = await api.getContacts(params)
    contacts.value = res.data || []
    pagination.value = { last_page: res.last_page || 1, total: res.total || 0 }
  } catch (e) {
    console.error(e)
  }
  loading.value = false
}

async function viewContact(c) {
  selectedContact.value = c
  detailOpen.value = true
  if (c.status === 'new') {
    await setStatus(c, 'read', false)
  }
}

async function setStatus(c, status, notify = true) {
  try {
    await api.updateContact(c.id, { status })
    c.status = status
    if (notify) $q.notify({ type: 'positive', message: `Marked as ${status}.` })
  } catch (e) { console.error(e) }
}

function confirmDelete(c) {
  deleteTarget.value = c
  deleteOpen.value = true
}

async function doDelete() {
  actionLoading.value = true
  try {
    await api.deleteContact(deleteTarget.value.id)
    deleteOpen.value = false
    await loadContacts()
  } catch (e) { console.error(e) }
  actionLoading.value = false
}

onMounted(loadContacts)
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
.subject-cell { font-size: 13px; color: rgba(255,255,255,0.8); }
.table-date { font-size: 12px; color: rgba(255,255,255,0.4); }
.row-actions { display: flex; justify-content: flex-end; }

.no-data { display: flex; flex-direction: column; align-items: center; gap: 10px; padding: 40px; color: rgba(255,255,255,0.3); font-size: 14px; }

.table-footer { display: flex; align-items: center; justify-content: space-between; padding: 12px 20px; border-top: 1px solid rgba(255,255,255,0.07); }
.table-footer__info { font-size: 12px; color: rgba(255,255,255,0.35); }

.detail-card { background: #111120; min-width: 420px; max-width: 560px; border-radius: 14px; border: 1px solid rgba(255,255,255,0.1); }
.detail-card__header { display: flex; align-items: center; gap: 14px; }
.detail-card__name { font-size: 16px; font-weight: 700; color: #fff; }
.detail-card__email { font-size: 12px; color: rgba(255,255,255,0.4); }
.detail-row__label { font-size: 11px; color: rgba(255,255,255,0.35); margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.5px; }
.detail-row__val { font-size: 14px; color: #fff; font-weight: 500; }
.message-body { white-space: pre-wrap; line-height: 1.6; font-weight: 400; color: rgba(255,255,255,0.85); }

.confirm-card { background: #111120; min-width: 340px; border: 1px solid rgba(255,255,255,0.1); border-radius: 14px; }
.confirm-title { font-size: 18px; font-weight: 700; color: #fff; margin-bottom: 8px; }
.confirm-sub { font-size: 13px; color: rgba(255,255,255,0.5); }

.action-menu { background: #1a1a2e !important; border: 1px solid rgba(255,255,255,0.1) !important; }
</style>
