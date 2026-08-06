<template>
  <q-page class="admin-page">
    <div class="admin-page__header">
      <div>
        <h1 class="admin-page__title">Squad Lobbies & Invitations</h1>
        <p class="admin-page__sub">Manage live public squad lobbies and player invitations in real time</p>
      </div>
      <q-btn icon="refresh" flat round color="grey-5" @click="loadData" :loading="loading" />
    </div>

    <!-- Mode Selector Tabs -->
    <div class="admin-card mode-tabs-bar" style="margin-bottom: 20px;">
      <q-btn
        flat
        :color="activeTab === 'lobbies' ? 'purple' : 'grey-5'"
        :class="{ 'tab-active': activeTab === 'lobbies' }"
        icon="groups"
        label="Public Squad Lobbies"
        @click="activeTab = 'lobbies'"
        no-caps
      />
      <q-btn
        flat
        :color="activeTab === 'invitations' ? 'purple' : 'grey-5'"
        :class="{ 'tab-active': activeTab === 'invitations' }"
        icon="mark_email_unread"
        label="Team Invitations"
        @click="activeTab = 'invitations'"
        no-caps
      />
    </div>

    <!-- PUBLIC LOBBIES TABLE -->
    <div v-if="activeTab === 'lobbies'" class="admin-card" style="padding: 0; overflow: hidden;">
      <q-table
        :rows="lobbies"
        :columns="lobbyColumns"
        row-key="id"
        :loading="loading"
        dark flat hide-bottom
        :rows-per-page-options="[0]"
        class="admin-table"
      >
        <template #body-cell-host="props">
          <q-td :props="props">
            <div class="user-mini">
              <q-avatar size="26px" style="background: #7c3aed">
                {{ props.row.host_name?.[0]?.toUpperCase() }}
              </q-avatar>
              <span>{{ props.row.host_name }}</span>
              <q-badge color="deep-purple-7" size="sm">{{ props.row.host_rank }}</q-badge>
            </div>
          </q-td>
        </template>

        <template #body-cell-slots="props">
          <q-td :props="props">
            <q-badge color="cyan-9">
              {{ props.row.current_slots }} / {{ props.row.max_slots }} Players
            </q-badge>
          </q-td>
        </template>

        <template #body-cell-party_code="props">
          <q-td :props="props">
            <span class="code-pill">{{ props.row.party_code }}</span>
          </q-td>
        </template>

        <template #body-cell-actions="props">
          <q-td :props="props">
            <q-btn flat dense size="sm" icon="delete" color="red" @click="deleteLobby(props.row.id)" />
          </q-td>
        </template>
      </q-table>
    </div>

    <!-- TEAM INVITATIONS TABLE -->
    <div v-else class="admin-card" style="padding: 0; overflow: hidden;">
      <q-table
        :rows="invitations"
        :columns="invitationColumns"
        row-key="id"
        :loading="loading"
        dark flat hide-bottom
        :rows-per-page-options="[0]"
        class="admin-table"
      >
        <template #body-cell-sender="props">
          <q-td :props="props">
            <div class="user-mini">
              <q-avatar size="26px" style="background: #06b6d4">
                {{ props.row.sender?.username?.[0]?.toUpperCase() || 'P' }}
              </q-avatar>
              <span>{{ props.row.sender?.username || 'Player' }}</span>
            </div>
          </q-td>
        </template>

        <template #body-cell-recipient="props">
          <q-td :props="props">
            <div class="user-mini">
              <q-avatar size="26px" style="background: #10b981">
                {{ props.row.recipient?.username?.[0]?.toUpperCase() || 'P' }}
              </q-avatar>
              <span>{{ props.row.recipient?.username || 'Player' }}</span>
            </div>
          </q-td>
        </template>

        <template #body-cell-status="props">
          <q-td :props="props">
            <q-badge :color="props.row.status === 'accepted' ? 'green-7' : props.row.status === 'declined' ? 'red-7' : 'amber-8'">
              {{ props.row.status }}
            </q-badge>
          </q-td>
        </template>
      </q-table>
    </div>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { api } from '../services/api.js'

const activeTab = ref('lobbies')
const loading = ref(false)
const lobbies = ref([])
const invitations = ref([])

const lobbyColumns = [
  { name: 'host', label: 'Host', field: 'host', align: 'left' },
  { name: 'game', label: 'Game', field: 'game', align: 'left' },
  { name: 'game_mode', label: 'Lobby Title / Mode', field: 'game_mode', align: 'left' },
  { name: 'role_needed', label: 'Role Needed', field: 'role_needed', align: 'left' },
  { name: 'slots', label: 'Squad Slots', field: 'current_slots', align: 'center' },
  { name: 'party_code', label: 'Party Code', field: 'party_code', align: 'center' },
  { name: 'actions', label: 'Actions', field: 'actions', align: 'right' },
]

const invitationColumns = [
  { name: 'sender', label: 'Sender', field: 'sender', align: 'left' },
  { name: 'recipient', label: 'Recipient', field: 'recipient', align: 'left' },
  { name: 'game', label: 'Game', field: 'game', align: 'left' },
  { name: 'role_needed', label: 'Role Needed', field: 'role_needed', align: 'left' },
  { name: 'message', label: 'Message', field: 'message', align: 'left' },
  { name: 'status', label: 'Status', field: 'status', align: 'center' },
]

async function loadData() {
  loading.value = true
  try {
    const resLobbies = await api.getLobbies()
    lobbies.value = resLobbies.data || resLobbies || []

    const resInvs = await api.getInvitations()
    invitations.value = resInvs.data || resInvs || []
  } catch (e) {
    console.error('Failed to load lobbies/invitations', e)
  }
  loading.value = false
}

async function deleteLobby(id) {
  try {
    await api.deleteLobby(id)
    await loadData()
  } catch (e) {
    console.error('Failed to delete lobby', e)
  }
}

onMounted(loadData)
</script>

<style scoped>
.admin-page { padding: 28px 32px; background: #07070f; min-height: 100%; color: #fff; }
.admin-page__header { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 20px; }
.admin-page__title { font-size: 26px; font-weight: 800; margin: 0; letter-spacing: -0.5px; }
.admin-page__sub { font-size: 13px; color: rgba(255,255,255,0.4); margin-top: 4px; }
.admin-card { background: rgba(17,17,28,0.8); border: 1px solid rgba(255,255,255,0.07); border-radius: 14px; padding: 16px 20px; }
.mode-tabs-bar { display: flex; gap: 12px; }
.tab-active { background: rgba(124,58,237,0.15) !important; border: 1px solid rgba(124,58,237,0.3); }
.user-mini { display: flex; align-items: center; gap: 8px; font-size: 13px; color: #fff; }
.code-pill { background: rgba(6,182,212,0.15); border: 1px solid rgba(6,182,212,0.3); color: #22d3ee; padding: 4px 8px; border-radius: 6px; font-family: monospace; font-weight: 700; }
</style>
