<template>
  <div>
    <div class="admin-page-header">
      <div>
        <h1 class="admin-page-title">Users</h1>
        <p class="admin-page-sub">Manage accounts, roles, and bans.</p>
      </div>
    </div>

    <div class="admin-toolbar users-page__toolbar">
      <input
        v-model="search"
        type="text"
        class="admin-search-input"
        placeholder="Search by name, username, or email…"
        @input="debouncedFetch"
      />
      <select v-model="roleFilter" class="admin-select users-page__filter" @change="fetchUsers">
        <option value="">All roles</option>
        <option value="player">Player</option>
        <option value="admin">Admin</option>
      </select>
      <select v-model="statusFilter" class="admin-select users-page__filter" @change="fetchUsers">
        <option value="">All statuses</option>
        <option value="active">Active</option>
        <option value="banned">Banned</option>
        <option value="suspended">Suspended</option>
      </select>
    </div>

    <AdminEntityTable
      :items="users"
      :columns="columns"
      :loading="loading"
      :error="listError"
      empty-text="No users match these filters."
    >
      <template #cell-role="{ item }">
        <span class="admin-badge" :class="item.role === 'admin' ? 'admin-badge--green' : 'admin-badge--gray'">
          {{ item.role }}
        </span>
      </template>
      <template #cell-status="{ item }">
        <span class="admin-badge" :class="item.status === 'banned' ? 'admin-badge--red' : 'admin-badge--green'">
          {{ item.status }}
        </span>
      </template>
      <template #actions="{ item }">
        <button
          v-if="item.status === 'banned'"
          class="admin-icon-btn"
          title="Unban"
          @click="runAction(item, 'unban')"
        >✅</button>
        <button
          v-else
          class="admin-icon-btn admin-icon-btn--danger"
          title="Ban"
          @click="runAction(item, 'ban')"
        >⛔</button>
        <button
          v-if="item.role !== 'admin'"
          class="admin-icon-btn"
          title="Promote to admin"
          @click="runAction(item, 'make-admin')"
        >⭐</button>
        <button class="admin-icon-btn admin-icon-btn--danger" title="Delete" @click="confirmDelete(item)">🗑</button>
      </template>
    </AdminEntityTable>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: ['auth', 'admin'], ssr: false })

interface AdminUser {
  id: number
  name: string
  username: string
  email: string
  role: string
  status: string
}

const columns = [
  { key: 'username', label: 'Username' },
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' },
  { key: 'status', label: 'Status' },
]

const users = ref<AdminUser[]>([])
const loading = ref(true)
const listError = ref('')
const search = ref('')
const roleFilter = ref('')
const statusFilter = ref('')

async function fetchUsers() {
  loading.value = true
  listError.value = ''
  try {
    const res = await useApi<any>('/admin/users', {
      params: {
        search: search.value || undefined,
        role: roleFilter.value || undefined,
        status: statusFilter.value || undefined,
      },
    })
    users.value = res.data
  } catch (err: any) {
    listError.value = err?.response?._data?.message || 'Could not load users.'
  } finally {
    loading.value = false
  }
}

let debounceTimer: ReturnType<typeof setTimeout> | null = null
function debouncedFetch() {
  if (debounceTimer) clearTimeout(debounceTimer)
  debounceTimer = setTimeout(fetchUsers, 300)
}

onMounted(fetchUsers)

async function runAction(user: AdminUser, action: 'ban' | 'unban' | 'make-admin') {
  try {
    await useApi(`/admin/users/${user.id}/${action}`, { method: 'POST' })
    await fetchUsers()
  } catch (err: any) {
    listError.value = err?.response?._data?.message || 'Action failed.'
  }
}

async function confirmDelete(user: AdminUser) {
  if (!confirm(`Delete "${user.username}"? This can't be undone.`)) return
  try {
    await useApi(`/admin/users/${user.id}`, { method: 'DELETE' })
    await fetchUsers()
  } catch (err: any) {
    listError.value = err?.response?._data?.message || 'Could not delete user.'
  }
}
</script>

<style scoped>
.users-page__toolbar {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.users-page__filter {
  max-width: 160px;
}
</style>
