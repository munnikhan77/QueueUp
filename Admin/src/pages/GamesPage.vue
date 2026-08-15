<template>
  <q-page class="games-page">
    <!-- ── Header ── -->
    <div class="games-page__header">
      <div>
        <h1 class="games-page__title">
          <q-icon name="sports_esports" size="28px" color="purple-4" style="margin-right:10px;vertical-align:middle;" />
          Games
        </h1>
        <p class="games-page__subtitle">Manage the game catalog shown across the platform</p>
      </div>
      <q-btn
        unelevated
        color="purple"
        icon="add"
        label="Add Game"
        class="games-page__add-btn"
        @click="openCreate"
      />
    </div>

    <!-- ── Search Bar ── -->
    <div class="games-page__toolbar">
      <q-input
        v-model="search"
        dense
        outlined
        placeholder="Search games..."
        bg-color="transparent"
        class="games-search"
        @update:model-value="fetchGames"
        debounce="300"
      >
        <template #prepend><q-icon name="search" color="grey-6" /></template>
        <template #append v-if="search">
          <q-icon name="close" class="cursor-pointer" color="grey-5" @click="search = ''; fetchGames()" />
        </template>
      </q-input>
      <div class="games-page__count" v-if="!loading">
        <q-icon name="gamepad" size="14px" color="purple-4" />
        {{ total }} game{{ total !== 1 ? 's' : '' }}
      </div>
    </div>

    <!-- ── Games Grid ── -->
    <div v-if="loading" class="games-page__loading">
      <q-spinner-orbit color="purple" size="48px" />
      <p>Loading games…</p>
    </div>

    <div v-else-if="games.length === 0" class="games-page__empty">
      <q-icon name="sports_esports" size="64px" color="grey-7" />
      <p>No games found. Add your first game!</p>
    </div>

    <div v-else class="games-grid">
      <div
        v-for="game in games"
        :key="game.id"
        class="game-card"
        :class="{ 'game-card--inactive': !game.is_active }"
      >
        <div class="game-card__icon">{{ game.icon || '🎮' }}</div>
        <div class="game-card__body">
          <div class="game-card__name">{{ game.name }}</div>
          <div class="game-card__genre">{{ game.genre || '—' }}</div>
          <div class="game-card__slug">{{ game.slug }}</div>
        </div>
        <div class="game-card__status">
          <q-badge
            :color="game.is_active ? 'green-9' : 'grey-7'"
            :label="game.is_active ? 'Active' : 'Inactive'"
            class="game-card__badge"
          />
          <div class="game-card__order">#{{ game.sort_order }}</div>
        </div>
        <div class="game-card__actions">
          <q-btn flat round dense icon="edit" color="purple-4" size="sm" @click="openEdit(game)" />
          <q-btn flat round dense icon="delete" color="red-4" size="sm" @click="confirmDelete(game)" />
        </div>
      </div>
    </div>

    <!-- ── Pagination ── -->
    <div class="games-page__pagination" v-if="lastPage > 1">
      <q-pagination
        v-model="page"
        :max="lastPage"
        :max-pages="6"
        boundary-numbers
        color="purple"
        @update:model-value="fetchGames"
      />
    </div>

    <!-- ── Create / Edit Dialog ── -->
    <q-dialog v-model="dialog" persistent>
      <q-card class="game-dialog">
        <q-card-section class="game-dialog__header">
          <div class="game-dialog__title">
            <q-icon :name="editingGame ? 'edit' : 'add_circle'" color="purple-4" size="20px" />
            {{ editingGame ? 'Edit Game' : 'Add New Game' }}
          </div>
          <q-btn flat round dense icon="close" color="grey-5" v-close-popup />
        </q-card-section>

        <q-separator color="white" style="opacity:0.06" />

        <q-card-section class="game-dialog__body">
          <div class="game-form__row">
            <!-- Icon picker -->
            <div class="game-form__field game-form__field--icon">
              <label class="game-form__label">Icon (emoji)</label>
              <q-input
                v-model="form.icon"
                dense
                outlined
                bg-color="transparent"
                placeholder="🎮"
                class="game-form__input"
                maxlength="2"
              />
            </div>
            <!-- Name -->
            <div class="game-form__field game-form__field--name">
              <label class="game-form__label">Game Name <span class="required">*</span></label>
              <q-input
                v-model="form.name"
                dense
                outlined
                bg-color="transparent"
                placeholder="e.g. Valorant"
                class="game-form__input"
                :error="!!errors.name"
                :error-message="errors.name"
              />
            </div>
          </div>

          <!-- Genre -->
          <div class="game-form__field">
            <label class="game-form__label">Genre</label>
            <q-input
              v-model="form.genre"
              dense
              outlined
              bg-color="transparent"
              placeholder="e.g. Tactical FPS"
              class="game-form__input"
            />
          </div>

          <!-- Sort Order + Active -->
          <div class="game-form__row">
            <div class="game-form__field">
              <label class="game-form__label">Sort Order</label>
              <q-input
                v-model.number="form.sort_order"
                dense
                outlined
                type="number"
                bg-color="transparent"
                placeholder="1"
                class="game-form__input"
              />
            </div>
            <div class="game-form__field game-form__field--toggle">
              <label class="game-form__label">Status</label>
              <q-toggle
                v-model="form.is_active"
                :label="form.is_active ? 'Active' : 'Inactive'"
                color="purple"
                class="game-form__toggle"
              />
            </div>
          </div>
        </q-card-section>

        <q-separator color="white" style="opacity:0.06" />

        <q-card-actions class="game-dialog__actions">
          <q-btn flat label="Cancel" color="grey-5" v-close-popup />
          <q-btn
            unelevated
            :label="editingGame ? 'Save Changes' : 'Create Game'"
            color="purple"
            :loading="saving"
            @click="submitForm"
          />
        </q-card-actions>
      </q-card>
    </q-dialog>

    <!-- ── Delete Confirm ── -->
    <q-dialog v-model="deleteDialog" persistent>
      <q-card class="delete-dialog">
        <q-card-section class="delete-dialog__header">
          <q-icon name="warning" color="red-4" size="24px" />
          <span>Delete Game</span>
        </q-card-section>
        <q-card-section>
          <p class="delete-dialog__text">
            Are you sure you want to delete
            <strong>{{ deletingGame?.icon }} {{ deletingGame?.name }}</strong>?
            This action cannot be undone.
          </p>
        </q-card-section>
        <q-card-actions align="right">
          <q-btn flat label="Cancel" color="grey-5" v-close-popup />
          <q-btn unelevated label="Delete" color="red-6" :loading="deleting" @click="executeDelete" />
        </q-card-actions>
      </q-card>
    </q-dialog>
  </q-page>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useQuasar } from 'quasar'
import { api } from '../services/api.js'

const $q = useQuasar()

// ── State ──
const games    = ref([])
const loading  = ref(false)
const search   = ref('')
const page     = ref(1)
const lastPage = ref(1)
const total    = ref(0)

// Dialog state
const dialog      = ref(false)
const saving      = ref(false)
const editingGame = ref(null)
const errors      = reactive({})
const form        = reactive({ name: '', icon: '🎮', genre: '', sort_order: 1, is_active: true })

// Delete state
const deleteDialog  = ref(false)
const deleting      = ref(false)
const deletingGame  = ref(null)

// ── Fetch ──
async function fetchGames() {
  loading.value = true
  try {
    const params = { page: page.value }
    if (search.value) params.search = search.value
    const res = await api.getGames(params)
    games.value    = res.data
    lastPage.value = res.last_page
    total.value    = res.total
  } catch (e) {
    $q.notify({ type: 'negative', message: e?.message || 'Failed to load games.' })
  } finally {
    loading.value = false
  }
}

// ── Create ──
function openCreate() {
  editingGame.value = null
  Object.assign(form, { name: '', icon: '🎮', genre: '', sort_order: games.value.length + 1, is_active: true })
  Object.keys(errors).forEach(k => delete errors[k])
  dialog.value = true
}

// ── Edit ──
function openEdit(game) {
  editingGame.value = game
  Object.assign(form, {
    name:       game.name,
    icon:       game.icon || '🎮',
    genre:      game.genre || '',
    sort_order: game.sort_order,
    is_active:  !!game.is_active,
  })
  Object.keys(errors).forEach(k => delete errors[k])
  dialog.value = true
}

// ── Submit ──
async function submitForm() {
  Object.keys(errors).forEach(k => delete errors[k])
  if (!form.name.trim()) { errors.name = 'Game name is required.'; return }

  saving.value = true
  try {
    const payload = {
      name:       form.name.trim(),
      icon:       form.icon.trim(),
      genre:      form.genre.trim(),
      sort_order: form.sort_order,
      is_active:  form.is_active,
    }
    if (editingGame.value) {
      await api.updateGame(editingGame.value.id, payload)
      $q.notify({ type: 'positive', message: `${payload.name} updated!` })
    } else {
      await api.createGame(payload)
      $q.notify({ type: 'positive', message: `${payload.name} created!` })
    }
    dialog.value = false
    fetchGames()
  } catch (e) {
    if (e?.errors) {
      Object.assign(errors, Object.fromEntries(
        Object.entries(e.errors).map(([k, v]) => [k, Array.isArray(v) ? v[0] : v])
      ))
    } else {
      $q.notify({ type: 'negative', message: e?.message || 'Failed to save game.' })
    }
  } finally {
    saving.value = false
  }
}

// ── Delete ──
function confirmDelete(game) {
  deletingGame.value = game
  deleteDialog.value = true
}

async function executeDelete() {
  deleting.value = true
  try {
    await api.deleteGame(deletingGame.value.id)
    $q.notify({ type: 'positive', message: `${deletingGame.value.name} deleted.` })
    deleteDialog.value = false
    fetchGames()
  } catch (e) {
    $q.notify({ type: 'negative', message: e?.message || 'Failed to delete game.' })
  } finally {
    deleting.value = false
  }
}

onMounted(fetchGames)
</script>

<style scoped>
.games-page {
  padding: 32px 28px;
  max-width: 1100px;
  margin: 0 auto;
}

/* ── Header ── */
.games-page__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 28px;
  flex-wrap: wrap;
}
.games-page__title {
  font-size: 24px;
  font-weight: 800;
  color: #fff;
  margin: 0 0 4px;
  letter-spacing: -0.5px;
}
.games-page__subtitle {
  font-size: 13px;
  color: rgba(255,255,255,0.4);
  margin: 0;
}
.games-page__add-btn {
  border-radius: 10px;
  font-weight: 700;
  padding: 0 20px;
  height: 42px;
}

/* ── Toolbar ── */
.games-page__toolbar {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
}
.games-search {
  flex: 1;
  max-width: 380px;
}
:deep(.games-search .q-field__control) {
  background: rgba(255,255,255,0.04);
  border-radius: 10px;
  color: #fff;
}
:deep(.games-search .q-field__control:before) {
  border-color: rgba(255,255,255,0.1);
  border-radius: 10px;
}
:deep(.games-search input) { color: #fff; }
.games-page__count {
  font-size: 12px;
  color: rgba(255,255,255,0.4);
  display: flex;
  align-items: center;
  gap: 6px;
}

/* ── Loading / Empty ── */
.games-page__loading,
.games-page__empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 80px 20px;
  color: rgba(255,255,255,0.3);
  font-size: 14px;
}

/* ── Grid ── */
.games-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 14px;
  margin-bottom: 28px;
}

.game-card {
  display: flex;
  align-items: center;
  gap: 14px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 14px;
  padding: 16px;
  transition: all 0.2s ease;
}
.game-card:hover {
  background: rgba(124,58,237,0.1);
  border-color: rgba(167,139,250,0.25);
  transform: translateY(-1px);
}
.game-card--inactive {
  opacity: 0.5;
}

.game-card__icon {
  font-size: 28px;
  min-width: 40px;
  text-align: center;
}
.game-card__body {
  flex: 1;
  min-width: 0;
}
.game-card__name {
  font-size: 15px;
  font-weight: 700;
  color: #fff;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.game-card__genre {
  font-size: 12px;
  color: rgba(255,255,255,0.45);
  margin-top: 2px;
}
.game-card__slug {
  font-size: 10px;
  color: rgba(167,139,250,0.5);
  font-family: monospace;
  margin-top: 2px;
}

.game-card__status {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 4px;
}
.game-card__badge {
  font-size: 10px;
  border-radius: 6px;
}
.game-card__order {
  font-size: 10px;
  color: rgba(255,255,255,0.25);
}

.game-card__actions {
  display: flex;
  flex-direction: column;
  gap: 4px;
  opacity: 0;
  transition: opacity 0.2s;
}
.game-card:hover .game-card__actions {
  opacity: 1;
}

/* ── Pagination ── */
.games-page__pagination {
  display: flex;
  justify-content: center;
  margin-top: 12px;
}

/* ── Dialog ── */
.game-dialog {
  width: 480px;
  max-width: 95vw;
  background: #13131f;
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 16px;
  color: #fff;
}
.game-dialog__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 20px 14px;
}
.game-dialog__title {
  font-size: 16px;
  font-weight: 700;
  color: #fff;
  display: flex;
  align-items: center;
  gap: 8px;
}
.game-dialog__body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.game-dialog__actions {
  padding: 14px 20px;
  justify-content: flex-end;
  gap: 8px;
}

.game-form__row {
  display: flex;
  gap: 14px;
}
.game-form__field {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.game-form__field--icon { max-width: 100px; }
.game-form__field--toggle {
  justify-content: flex-end;
  padding-bottom: 4px;
}
.game-form__label {
  font-size: 12px;
  font-weight: 600;
  color: rgba(255,255,255,0.5);
  letter-spacing: 0.3px;
}
.game-form__label .required { color: #f87171; }
:deep(.game-form__input .q-field__control) {
  background: rgba(255,255,255,0.05);
  border-radius: 10px;
  color: #fff;
}
:deep(.game-form__input .q-field__control:before) {
  border-color: rgba(255,255,255,0.12);
  border-radius: 10px;
}
:deep(.game-form__input input) { color: #fff; }
:deep(.game-form__toggle .q-toggle__label) { color: rgba(255,255,255,0.7); font-size: 13px; }

/* ── Delete Dialog ── */
.delete-dialog {
  background: #13131f;
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 14px;
  color: #fff;
  min-width: 340px;
}
.delete-dialog__header {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  font-weight: 700;
}
.delete-dialog__text {
  font-size: 14px;
  color: rgba(255,255,255,0.65);
  line-height: 1.6;
}
.delete-dialog__text strong { color: #fff; }
</style>
