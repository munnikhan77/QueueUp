<template>
  <div>
    <div class="admin-page-header">
      <div>
        <h1 class="admin-page-title">Games</h1>
        <p class="admin-page-sub">The catalog that powers game filters and selects across the app.</p>
      </div>
      <button class="admin-add-btn" @click="openCreate">+ Add Game</button>
    </div>

    <div class="admin-toolbar">
      <input
        v-model="search"
        type="text"
        class="admin-search-input"
        placeholder="Search games…"
        @input="debouncedFetch"
      />
    </div>

    <AdminEntityTable
      :items="games"
      :columns="columns"
      :loading="loading"
      :error="listError"
      empty-text="No games yet — add one to get started."
    >
      <template #cell-icon="{ item }">
        <span class="games-page__icon">{{ item.icon }}</span>
      </template>
      <template #cell-is_active="{ item }">
        <span class="admin-badge" :class="item.is_active ? 'admin-badge--green' : 'admin-badge--gray'">
          {{ item.is_active ? 'Active' : 'Hidden' }}
        </span>
      </template>
      <template #actions="{ item }">
        <button class="admin-icon-btn" title="Edit" @click="openEdit(item)">✎</button>
        <button class="admin-icon-btn admin-icon-btn--danger" title="Delete" @click="confirmDelete(item)">🗑</button>
      </template>
    </AdminEntityTable>

    <AdminFormModal
      :open="showModal"
      :title="editingGame ? 'Edit Game' : 'Add Game'"
      submit-label="Save Game"
      :saving="saving"
      :error="formError"
      @close="showModal = false"
      @submit="submitForm"
    >
      <div class="admin-row">
        <div class="admin-field">
          <label>Name</label>
          <input v-model="form.name" type="text" class="admin-input" required maxlength="255" />
        </div>
        <div class="admin-field" style="flex: 0 0 90px;">
          <label>Icon</label>
          <input v-model="form.icon" type="text" class="admin-input" maxlength="10" placeholder="🎮" />
        </div>
      </div>
      <div class="admin-field">
        <label>Genre</label>
        <input v-model="form.genre" type="text" class="admin-input" placeholder="e.g. Tactical FPS" maxlength="255" />
      </div>
      <div class="admin-row">
        <div class="admin-field">
          <label>Sort order</label>
          <input v-model.number="form.sort_order" type="number" class="admin-input" />
        </div>
        <div class="admin-checkbox-field">
          <label>
            <input v-model="form.is_active" type="checkbox" />
            Active (visible to players)
          </label>
        </div>
      </div>
    </AdminFormModal>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: ['auth', 'admin'], ssr: false })

interface Game {
  id: number
  name: string
  icon: string
  genre: string | null
  is_active: boolean
  sort_order: number
}

const columns = [
  { key: 'icon', label: '' },
  { key: 'name', label: 'Name' },
  { key: 'genre', label: 'Genre' },
  { key: 'sort_order', label: 'Order' },
  { key: 'is_active', label: 'Status' },
]

const games = ref<Game[]>([])
const loading = ref(true)
const listError = ref('')
const search = ref('')

async function fetchGames() {
  loading.value = true
  listError.value = ''
  try {
    const res = await useApi<any>('/admin/games', { params: { search: search.value || undefined } })
    games.value = res.data
  } catch (err: any) {
    listError.value = err?.response?._data?.message || 'Could not load games.'
  } finally {
    loading.value = false
  }
}

let debounceTimer: ReturnType<typeof setTimeout> | null = null
function debouncedFetch() {
  if (debounceTimer) clearTimeout(debounceTimer)
  debounceTimer = setTimeout(fetchGames, 300)
}

onMounted(fetchGames)

const showModal = ref(false)
const editingGame = ref<Game | null>(null)
const saving = ref(false)
const formError = ref('')
const form = reactive({
  name: '',
  icon: '🎮',
  genre: '',
  sort_order: 0,
  is_active: true,
})

function resetForm() {
  form.name = ''
  form.icon = '🎮'
  form.genre = ''
  form.sort_order = 0
  form.is_active = true
  formError.value = ''
}

function openCreate() {
  editingGame.value = null
  resetForm()
  showModal.value = true
}

function openEdit(game: Game) {
  editingGame.value = game
  form.name = game.name
  form.icon = game.icon
  form.genre = game.genre || ''
  form.sort_order = game.sort_order
  form.is_active = game.is_active
  formError.value = ''
  showModal.value = true
}

async function submitForm() {
  saving.value = true
  formError.value = ''
  try {
    if (editingGame.value) {
      await useApi(`/admin/games/${editingGame.value.id}`, { method: 'PUT', body: { ...form } })
    } else {
      await useApi('/admin/games', { method: 'POST', body: { ...form } })
    }
    showModal.value = false
    await fetchGames()
  } catch (err: any) {
    formError.value = err?.response?._data?.message || 'Could not save game.'
  } finally {
    saving.value = false
  }
}

async function confirmDelete(game: Game) {
  if (!confirm(`Delete "${game.name}"? This can't be undone.`)) return
  try {
    await useApi(`/admin/games/${game.id}`, { method: 'DELETE' })
    await fetchGames()
  } catch (err: any) {
    listError.value = err?.response?._data?.message || 'Could not delete game.'
  }
}
</script>

<style scoped>
.games-page__icon {
  font-size: 18px;
}
</style>
