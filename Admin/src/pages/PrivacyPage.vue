<template>
  <q-page class="privacy-page">
    <!-- ── Header ── -->
    <div class="privacy-page__header">
      <div>
        <h1 class="privacy-page__title">
          <q-icon name="privacy_tip" size="26px" color="purple-4" style="margin-right:10px;vertical-align:middle;" />
          Privacy Policy
        </h1>
        <p class="privacy-page__subtitle">Edit the public-facing Privacy Policy shown on the website</p>
      </div>
      <div class="privacy-page__header-actions">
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
          class="privacy-page__save-btn"
          @click="save"
        />
      </div>
    </div>

    <!-- ── Loading ── -->
    <div v-if="loading" class="privacy-page__loading">
      <q-spinner-orbit color="purple" size="48px" />
      <p>Loading…</p>
    </div>

    <template v-else>
      <!-- ── Meta Row ── -->
      <div class="privacy-meta">
        <div class="privacy-meta__field">
          <label class="privacy-meta__label">Page Title</label>
          <q-input
            v-model="form.title"
            dense outlined
            bg-color="transparent"
            class="privacy-meta__input"
          />
        </div>
        <div class="privacy-meta__field privacy-meta__field--sm">
          <label class="privacy-meta__label">Version</label>
          <q-input
            v-model="form.version"
            dense outlined
            bg-color="transparent"
            class="privacy-meta__input"
            placeholder="e.g. 1.1"
          />
        </div>
        <div class="privacy-meta__field privacy-meta__field--sm">
          <label class="privacy-meta__label">Effective Date</label>
          <q-input
            v-model="form.effective_date"
            dense outlined type="date"
            bg-color="transparent"
            class="privacy-meta__input"
          />
        </div>
        <div class="privacy-meta__field privacy-meta__field--toggle">
          <label class="privacy-meta__label">Published</label>
          <q-toggle
            v-model="form.is_published"
            :label="form.is_published ? 'Live on website' : 'Hidden (draft)'"
            color="purple"
          />
        </div>
      </div>

      <!-- ── Editor Tabs ── -->
      <div class="privacy-editor">
        <div class="privacy-editor__tabs">
          <button
            class="privacy-editor__tab"
            :class="{ 'privacy-editor__tab--active': tab === 'write' }"
            @click="tab = 'write'"
          >✏️ Edit</button>
          <button
            class="privacy-editor__tab"
            :class="{ 'privacy-editor__tab--active': tab === 'preview' }"
            @click="tab = 'preview'"
          >👁 Preview</button>
        </div>

        <!-- Write -->
        <div v-if="tab === 'write'" class="privacy-editor__write">
          <q-input
            v-model="form.content"
            type="textarea"
            outlined
            bg-color="transparent"
            autogrow
            input-class="privacy-editor__textarea"
            placeholder="Write your Privacy Policy here. You can use HTML tags like <h2>, <p>, <ul>, <li>, <strong>."
          />
          <p class="privacy-editor__hint">
            <q-icon name="info" size="13px" color="purple-4" /> Supports HTML. Use <code>&lt;h2&gt;</code> for section headings, <code>&lt;p&gt;</code> for paragraphs, <code>&lt;ul&gt;&lt;li&gt;</code> for lists, <code>&lt;strong&gt;</code> for bold.
          </p>
        </div>

        <!-- Preview -->
        <div v-else class="privacy-editor__preview">
          <div class="privacy-editor__preview-inner" v-html="form.content" />
        </div>
      </div>

      <!-- ── Save Footer ── -->
      <div class="privacy-page__footer">
        <span class="privacy-page__last-saved" v-if="lastSaved">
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
  title:          'Privacy Policy',
  content:        '',
  version:        '1.0',
  effective_date: '',
  is_published:   false,
})

async function load() {
  loading.value = true
  try {
    const data = await api.getPrivacy()
    if (data) {
      form.title          = data.title          || 'Privacy Policy'
      form.content        = data.content        || ''
      form.version        = data.version        || '1.0'
      form.effective_date = data.effective_date ? data.effective_date.substring(0, 10) : ''
      form.is_published   = !!data.is_published
    }
  } catch {
    $q.notify({ type: 'warning', message: 'No Privacy Policy found — start writing below.' })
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
    await api.savePrivacy({
      title:          form.title,
      content:        form.content,
      version:        form.version,
      effective_date: form.effective_date || null,
      is_published:   form.is_published,
    })
    const now = new Date()
    lastSaved.value = now.toLocaleTimeString()
    $q.notify({ type: 'positive', message: 'Privacy Policy saved!' })
  } catch (e) {
    $q.notify({ type: 'negative', message: e?.message || 'Failed to save.' })
  } finally {
    saving.value = false
  }
}

onMounted(load)
</script>

<style scoped>
.privacy-page {
  padding: 32px 28px;
  max-width: 1000px;
  margin: 0 auto;
}

/* ── Header ── */
.privacy-page__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 28px;
  flex-wrap: wrap;
}
.privacy-page__title {
  font-size: 24px;
  font-weight: 800;
  color: #fff;
  margin: 0 0 4px;
  letter-spacing: -0.5px;
}
.privacy-page__subtitle {
  font-size: 13px;
  color: rgba(255,255,255,0.4);
  margin: 0;
}
.privacy-page__header-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}
.privacy-page__save-btn {
  border-radius: 10px;
  font-weight: 700;
  height: 42px;
  padding: 0 20px;
}

/* ── Loading ── */
.privacy-page__loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
  padding: 80px 0;
  color: rgba(255,255,255,0.3);
}

/* ── Meta Row ── */
.privacy-meta {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}
.privacy-meta__field {
  flex: 1;
  min-width: 180px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.privacy-meta__field--sm { max-width: 160px; }
.privacy-meta__field--toggle { justify-content: flex-end; padding-bottom: 4px; }
.privacy-meta__label {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.5px;
  color: rgba(255,255,255,0.4);
  text-transform: uppercase;
}
:deep(.privacy-meta__input .q-field__control) {
  background: rgba(255,255,255,0.04);
  border-radius: 10px;
  color: #fff;
}
:deep(.privacy-meta__input .q-field__control:before) {
  border-color: rgba(255,255,255,0.1);
  border-radius: 10px;
}
:deep(.privacy-meta__input input) { color: #fff; }

/* ── Editor ── */
.privacy-editor {
  background: rgba(255,255,255,0.03);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 16px;
  overflow: hidden;
  margin-bottom: 20px;
}
.privacy-editor__tabs {
  display: flex;
  border-bottom: 1px solid rgba(255,255,255,0.07);
  padding: 0 8px;
}
.privacy-editor__tab {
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
.privacy-editor__tab:hover { color: rgba(255,255,255,0.7); }
.privacy-editor__tab--active {
  color: #c4b5fd;
  border-bottom-color: #7c3aed;
}

.privacy-editor__write { padding: 16px; }
:deep(.privacy-editor__write .q-field__control) {
  background: rgba(255,255,255,0.03);
  border-radius: 10px;
  color: #fff;
}
:deep(.privacy-editor__write .q-field__control:before) {
  border-color: rgba(255,255,255,0.1);
  border-radius: 10px;
}
:deep(.privacy-editor__textarea) {
  color: #e2e2f0 !important;
  font-family: 'JetBrains Mono', 'Fira Code', monospace;
  font-size: 13px;
  line-height: 1.7;
  min-height: 420px;
}
.privacy-editor__hint {
  font-size: 12px;
  color: rgba(255,255,255,0.3);
  margin: 10px 0 0;
  line-height: 1.6;
}
.privacy-editor__hint code {
  background: rgba(124,58,237,0.15);
  color: #c4b5fd;
  padding: 1px 5px;
  border-radius: 4px;
  font-size: 11px;
}

.privacy-editor__preview {
  padding: 28px 32px;
  min-height: 420px;
}
.privacy-editor__preview-inner {
  color: rgba(255,255,255,0.75);
  line-height: 1.8;
  font-size: 14px;
}
:deep(.privacy-editor__preview-inner h2) {
  font-size: 18px;
  font-weight: 700;
  color: #fff;
  margin: 24px 0 10px;
  padding-bottom: 6px;
  border-bottom: 1px solid rgba(255,255,255,0.08);
}
:deep(.privacy-editor__preview-inner h2:first-child) { margin-top: 0; }
:deep(.privacy-editor__preview-inner p) { margin: 0 0 12px; }
:deep(.privacy-editor__preview-inner ul) { padding-left: 20px; margin-bottom: 12px; }
:deep(.privacy-editor__preview-inner li) { margin-bottom: 6px; }
:deep(.privacy-editor__preview-inner strong) { color: #fff; font-weight: 700; }

/* ── Footer ── */
.privacy-page__footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding-top: 4px;
}
.privacy-page__last-saved {
  font-size: 12px;
  color: rgba(255,255,255,0.35);
  display: flex;
  align-items: center;
  gap: 6px;
}
</style>
