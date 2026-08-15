<template>
  <q-page class="cookie-page">
    <!-- ── Header ── -->
    <div class="cookie-page__header">
      <div>
        <h1 class="cookie-page__title">
          <q-icon name="cookie" size="26px" color="purple-4" style="margin-right:10px;vertical-align:middle;" />
          Cookie Policy
        </h1>
        <p class="cookie-page__subtitle">Edit the public-facing Cookie Policy shown on the website</p>
      </div>
      <div class="cookie-page__header-actions">
        <q-chip
          square
          :color="form.is_published ? 'green-9' : 'grey-7'"
          text-color="white"
          :icon="form.is_published ? 'public' : 'visibility_off'"
          size="sm"
        >{{ form.is_published ? 'Published' : 'Draft' }}</q-chip>
        <q-btn
          unelevated
          color="purple"
          icon="save"
          label="Save Changes"
          :loading="saving"
          :disable="loading"
          class="cookie-page__save-btn"
          @click="save"
        />
      </div>
    </div>

    <!-- ── Loading ── -->
    <div v-if="loading" class="cookie-page__loading">
      <q-spinner-orbit color="purple" size="48px" />
      <p>Loading…</p>
    </div>

    <template v-else>
      <!-- ── Meta Row ── -->
      <div class="cookie-meta">
        <div class="cookie-meta__field">
          <label class="cookie-meta__label">Page Title</label>
          <q-input
            v-model="form.title"
            dense outlined
            bg-color="transparent"
            class="cookie-meta__input"
          />
        </div>
        <div class="cookie-meta__field cookie-meta__field--sm">
          <label class="cookie-meta__label">Version</label>
          <q-input
            v-model="form.version"
            dense outlined
            bg-color="transparent"
            class="cookie-meta__input"
            placeholder="e.g. 1.1"
          />
        </div>
        <div class="cookie-meta__field cookie-meta__field--sm">
          <label class="cookie-meta__label">Effective Date</label>
          <q-input
            v-model="form.effective_date"
            dense outlined type="date"
            bg-color="transparent"
            class="cookie-meta__input"
          />
        </div>
        <div class="cookie-meta__field cookie-meta__field--toggle">
          <label class="cookie-meta__label">Published</label>
          <q-toggle
            v-model="form.is_published"
            :label="form.is_published ? 'Live on website' : 'Hidden (draft)'"
            color="purple"
          />
        </div>
      </div>

      <!-- ── Editor Tabs ── -->
      <div class="cookie-editor">
        <div class="cookie-editor__tabs">
          <button
            class="cookie-editor__tab"
            :class="{ 'cookie-editor__tab--active': tab === 'write' }"
            @click="tab = 'write'"
          >✏️ Edit</button>
          <button
            class="cookie-editor__tab"
            :class="{ 'cookie-editor__tab--active': tab === 'preview' }"
            @click="tab = 'preview'"
          >👁 Preview</button>
        </div>

        <!-- Write -->
        <div v-if="tab === 'write'" class="cookie-editor__write">
          <q-input
            v-model="form.content"
            type="textarea"
            outlined
            bg-color="transparent"
            autogrow
            input-class="cookie-editor__textarea"
            placeholder="Write your Cookie Policy here. You can use HTML tags like <h2>, <p>, <ul>, <li>, <strong>."
          />
          <p class="cookie-editor__hint">
            <q-icon name="info" size="13px" color="purple-4" /> Supports HTML. Use <code>&lt;h2&gt;</code> for section headings, <code>&lt;p&gt;</code> for paragraphs, <code>&lt;ul&gt;&lt;li&gt;</code> for lists, <code>&lt;strong&gt;</code> for bold.
          </p>
        </div>

        <!-- Preview -->
        <div v-else class="cookie-editor__preview">
          <div class="cookie-editor__preview-inner" v-html="form.content" />
        </div>
      </div>

      <!-- ── Save Footer ── -->
      <div class="cookie-page__footer">
        <span class="cookie-page__last-saved" v-if="lastSaved">
          <q-icon name="check_circle" size="14px" color="green-5" /> Last saved {{ lastSaved }}
        </span>
        <q-btn
          unelevated
          color="purple"
          icon="save"
          label="Save Changes"
          :loading="saving"
          @click="save"
        />
      </div>
    </template>
  </q-page>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useQuasar } from 'quasar'
import { api } from '../services/api.js'

const $q = useQuasar()

const loading  = ref(false)
const saving   = ref(false)
const tab      = ref('write')
const lastSaved = ref('')

const form = reactive({
  title:          'Cookie Policy',
  content:        '',
  version:        '1.0',
  effective_date: '',
  is_published:   false,
})

async function load() {
  loading.value = true
  try {
    const data = await api.getCookiePolicy()
    if (data) {
      form.title          = data.title          || 'Cookie Policy'
      form.content        = data.content        || ''
      form.version        = data.version        || '1.0'
      form.effective_date = data.effective_date ? data.effective_date.substring(0, 10) : ''
      form.is_published   = !!data.is_published
    }
  } catch {
    $q.notify({ type: 'warning', message: 'No Cookie Policy found — start writing below.' })
  } finally {
    loading.value = false
  }
}

async function save() {
  if (!form.content.trim()) {
    $q.notify({ type: 'warning', message: 'Content cannot be empty.' })
    return
  }
  saving.value = true
  try {
    await api.saveCookiePolicy({
      title:          form.title,
      content:        form.content,
      version:        form.version,
      effective_date: form.effective_date || null,
      is_published:   form.is_published,
    })
    const now = new Date()
    lastSaved.value = now.toLocaleTimeString()
    $q.notify({ type: 'positive', message: 'Cookie Policy saved!' })
  } catch (e) {
    $q.notify({ type: 'negative', message: e?.message || 'Failed to save.' })
  } finally {
    saving.value = false
  }
}

onMounted(load)
</script>

<style scoped>
.cookie-page {
  padding: 32px 28px;
  max-width: 1000px;
  margin: 0 auto;
}

/* ── Header ── */
.cookie-page__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 28px;
  flex-wrap: wrap;
}
.cookie-page__title {
  font-size: 24px;
  font-weight: 800;
  color: #fff;
  margin: 0 0 4px;
  letter-spacing: -0.5px;
}
.cookie-page__subtitle {
  font-size: 13px;
  color: rgba(255,255,255,0.4);
  margin: 0;
}
.cookie-page__header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}
.cookie-page__save-btn {
  border-radius: 10px;
  font-weight: 700;
  height: 42px;
  padding: 0 20px;
}

/* ── Loading ── */
.cookie-page__loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 80px 0;
  color: rgba(255,255,255,0.3);
}

/* ── Meta Row ── */
.cookie-meta {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}
.cookie-meta__field {
  flex: 1;
  min-width: 180px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.cookie-meta__field--sm { max-width: 160px; }
.cookie-meta__field--toggle { justify-content: flex-end; padding-bottom: 4px; }
.cookie-meta__label {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: rgba(255,255,255,0.4);
  text-transform: uppercase;
}
:deep(.cookie-meta__input .q-field__control) {
  background: rgba(255,255,255,0.04);
  border-radius: 10px;
  color: #fff;
}
:deep(.cookie-meta__input .q-field__control:before) {
  border-color: rgba(255,255,255,0.1);
  border-radius: 10px;
}
:deep(.cookie-meta__input input) { color: #fff; }

/* ── Editor ── */
.cookie-editor {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 20px;
}
.cookie-editor__tabs {
  display: flex;
  border-bottom: 1px solid rgba(255,255,255,0.07);
  padding: 0 8px;
}
.cookie-editor__tab {
  background: none;
  border: none;
  border-bottom: 2px solid transparent;
  color: rgba(255,255,255,0.4);
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  padding: 14px 18px;
  transition: all 0.2s;
}
.cookie-editor__tab:hover { color: rgba(255,255,255,0.7); }
.cookie-editor__tab--active {
  color: #c4b5fd;
  border-bottom-color: #7c3aed;
}

.cookie-editor__write { padding: 16px; }
:deep(.cookie-editor__write .q-field__control) {
  background: rgba(255,255,255,0.03);
  border-radius: 10px;
  color: #fff;
}
:deep(.cookie-editor__write .q-field__control:before) {
  border-color: rgba(255,255,255,0.1);
  border-radius: 10px;
}
:deep(.cookie-editor__textarea) {
  color: #e2e2f0 !important;
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
  font-size: 13px;
  line-height: 1.7;
  min-height: 420px;
}
.cookie-editor__hint {
  font-size: 12px;
  color: rgba(255,255,255,0.3);
  margin: 10px 0 0;
  line-height: 1.6;
}
.cookie-editor__hint code {
  background: rgba(124,58,237,0.15);
  color: #c4b5fd;
  padding: 1px 5px;
  border-radius: 4px;
  font-size: 11px;
}

.cookie-editor__preview {
  padding: 28px 32px;
  min-height: 420px;
}
.cookie-editor__preview-inner {
  color: rgba(255,255,255,0.75);
  line-height: 1.8;
  font-size: 14px;
}
:deep(.cookie-editor__preview-inner h2) {
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  margin: 24px 0 10px;
  padding-bottom: 6px;
  border-bottom: 1px solid rgba(255,255,255,0.08);
}
:deep(.cookie-editor__preview-inner h2:first-child) { margin-top: 0; }
:deep(.cookie-editor__preview-inner p) { margin: 0 0 12px; }
:deep(.cookie-editor__preview-inner ul) { padding-left: 20px; margin-bottom: 12px; }
:deep(.cookie-editor__preview-inner li) { margin-bottom: 6px; }
:deep(.cookie-editor__preview-inner strong) { color: #fff; font-weight: 700; }

/* ── Footer ── */
.cookie-page__footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding-top: 4px;
}
.cookie-page__last-saved {
  font-size: 12px;
  color: rgba(255,255,255,0.35);
  display: flex;
  align-items: center;
  gap: 6px;
}
</style>
