<template>
  <div>
    <div class="admin-page-header">
      <div>
        <h1 class="admin-page-title">FAQ</h1>
        <p class="admin-page-sub">Published questions appear on the public /faq page, in this order.</p>
      </div>
      <button class="admin-add-btn" @click="openCreate">+ Add Question</button>
    </div>

    <AdminEntityTable
      :items="faqs"
      :columns="columns"
      :loading="loading"
      :error="listError"
      empty-text="No FAQs yet — add your first question."
    >
      <template #cell-is_published="{ item }">
        <span class="admin-badge" :class="item.is_published ? 'admin-badge--green' : 'admin-badge--gray'">
          {{ item.is_published ? 'Published' : 'Hidden' }}
        </span>
      </template>
      <template #actions="{ item }">
        <button class="admin-icon-btn" title="Edit" @click="openEdit(item)">✎</button>
        <button class="admin-icon-btn admin-icon-btn--danger" title="Delete" @click="confirmDelete(item)">🗑</button>
      </template>
    </AdminEntityTable>

    <AdminFormModal
      :open="showModal"
      :title="editingFaq ? 'Edit Question' : 'Add Question'"
      submit-label="Save"
      :saving="saving"
      :error="formError"
      @close="showModal = false"
      @submit="submitForm"
    >
      <div class="admin-field">
        <label>Question</label>
        <input v-model="form.question" type="text" class="admin-input" required maxlength="500" />
      </div>
      <div class="admin-field">
        <label>Answer</label>
        <textarea v-model="form.answer" class="admin-textarea" rows="4" required></textarea>
      </div>
      <div class="admin-row">
        <div class="admin-field">
          <label>Sort order</label>
          <input v-model.number="form.sort_order" type="number" class="admin-input" />
        </div>
        <div class="admin-checkbox-field">
          <label>
            <input v-model="form.is_published" type="checkbox" />
            Published
          </label>
        </div>
      </div>
    </AdminFormModal>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: ['auth', 'admin'], ssr: false })

interface Faq {
  id: number
  question: string
  answer: string
  sort_order: number
  is_published: boolean
}

const columns = [
  { key: 'question', label: 'Question' },
  { key: 'sort_order', label: 'Order' },
  { key: 'is_published', label: 'Status' },
]

const faqs = ref<Faq[]>([])
const loading = ref(true)
const listError = ref('')

async function fetchFaqs() {
  loading.value = true
  listError.value = ''
  try {
    const res = await useApi<any>('/admin/faqs')
    faqs.value = res.data
  } catch (err: any) {
    listError.value = err?.response?._data?.message || 'Could not load FAQs.'
  } finally {
    loading.value = false
  }
}

onMounted(fetchFaqs)

const showModal = ref(false)
const editingFaq = ref<Faq | null>(null)
const saving = ref(false)
const formError = ref('')
const form = reactive({
  question: '',
  answer: '',
  sort_order: 0,
  is_published: true,
})

function resetForm() {
  form.question = ''
  form.answer = ''
  form.sort_order = 0
  form.is_published = true
  formError.value = ''
}

function openCreate() {
  editingFaq.value = null
  resetForm()
  showModal.value = true
}

function openEdit(faq: Faq) {
  editingFaq.value = faq
  form.question = faq.question
  form.answer = faq.answer
  form.sort_order = faq.sort_order
  form.is_published = faq.is_published
  formError.value = ''
  showModal.value = true
}

async function submitForm() {
  saving.value = true
  formError.value = ''
  try {
    if (editingFaq.value) {
      await useApi(`/admin/faqs/${editingFaq.value.id}`, { method: 'PUT', body: { ...form } })
    } else {
      await useApi('/admin/faqs', { method: 'POST', body: { ...form } })
    }
    showModal.value = false
    await fetchFaqs()
  } catch (err: any) {
    formError.value = err?.response?._data?.message || 'Could not save FAQ.'
  } finally {
    saving.value = false
  }
}

async function confirmDelete(faq: Faq) {
  if (!confirm(`Delete this question? This can't be undone.`)) return
  try {
    await useApi(`/admin/faqs/${faq.id}`, { method: 'DELETE' })
    await fetchFaqs()
  } catch (err: any) {
    listError.value = err?.response?._data?.message || 'Could not delete FAQ.'
  }
}
</script>
