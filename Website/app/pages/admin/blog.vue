<template>
  <div>
    <div class="admin-page-header">
      <div>
        <h1 class="admin-page-title">Blog</h1>
        <p class="admin-page-sub">Posts published here appear on the public /blog page.</p>
      </div>
      <button class="admin-add-btn" @click="openCreate">+ New Post</button>
    </div>

    <div class="admin-toolbar">
      <input
        v-model="search"
        type="text"
        class="admin-search-input"
        placeholder="Search posts…"
        @input="debouncedFetch"
      />
    </div>

    <AdminEntityTable
      :items="posts"
      :columns="columns"
      :loading="loading"
      :error="listError"
      empty-text="No blog posts yet — write your first one."
    >
      <template #cell-user="{ item }">
        {{ item.user?.name || item.user?.username || '—' }}
      </template>
      <template #cell-is_published="{ item }">
        <span class="admin-badge" :class="item.is_published ? 'admin-badge--green' : 'admin-badge--gray'">
          {{ item.is_published ? 'Published' : 'Draft' }}
        </span>
      </template>
      <template #cell-published_at="{ item }">
        {{ item.published_at ? new Date(item.published_at).toLocaleDateString() : '—' }}
      </template>
      <template #actions="{ item }">
        <button class="admin-icon-btn" title="Edit" @click="openEdit(item)">✎</button>
        <button class="admin-icon-btn admin-icon-btn--danger" title="Delete" @click="confirmDelete(item)">🗑</button>
      </template>
    </AdminEntityTable>

    <AdminFormModal
      :open="showModal"
      :title="editingPost ? 'Edit Post' : 'New Post'"
      submit-label="Save Post"
      :saving="saving"
      :error="formError"
      @close="showModal = false"
      @submit="submitForm"
    >
      <div class="admin-field">
        <label>Title</label>
        <input v-model="form.title" type="text" class="admin-input" required maxlength="255" />
      </div>
      <div class="admin-field">
        <label>Excerpt</label>
        <textarea v-model="form.excerpt" class="admin-textarea" rows="2" maxlength="500" placeholder="Short summary shown in the post list"></textarea>
      </div>
      <div class="admin-field">
        <label>Body</label>
        <textarea v-model="form.body" class="admin-textarea" rows="8" required placeholder="Plain text — blank lines separate paragraphs"></textarea>
      </div>
      <div class="admin-field">
        <label>Cover image URL (optional)</label>
        <input v-model="form.cover_image_url" type="url" class="admin-input" placeholder="https://…" />
      </div>
      <div class="admin-checkbox-field">
        <label>
          <input v-model="form.is_published" type="checkbox" />
          Published (visible on /blog)
        </label>
      </div>
    </AdminFormModal>
  </div>
</template>

<script setup lang="ts">
definePageMeta({ layout: 'admin', middleware: ['auth', 'admin'], ssr: false })

interface BlogPost {
  id: number
  title: string
  slug: string
  excerpt: string | null
  body: string
  cover_image_url: string | null
  is_published: boolean
  published_at: string | null
  user?: { name: string; username: string }
}

const columns = [
  { key: 'title', label: 'Title' },
  { key: 'user', label: 'Author' },
  { key: 'is_published', label: 'Status' },
  { key: 'published_at', label: 'Published' },
]

const posts = ref<BlogPost[]>([])
const loading = ref(true)
const listError = ref('')
const search = ref('')

async function fetchPosts() {
  loading.value = true
  listError.value = ''
  try {
    const res = await useApi<any>('/admin/blog', { params: { search: search.value || undefined } })
    posts.value = res.data
  } catch (err: any) {
    listError.value = err?.response?._data?.message || 'Could not load posts.'
  } finally {
    loading.value = false
  }
}

let debounceTimer: ReturnType<typeof setTimeout> | null = null
function debouncedFetch() {
  if (debounceTimer) clearTimeout(debounceTimer)
  debounceTimer = setTimeout(fetchPosts, 300)
}

onMounted(fetchPosts)

const showModal = ref(false)
const editingPost = ref<BlogPost | null>(null)
const saving = ref(false)
const formError = ref('')
const form = reactive({
  title: '',
  excerpt: '',
  body: '',
  cover_image_url: '',
  is_published: false,
})

function resetForm() {
  form.title = ''
  form.excerpt = ''
  form.body = ''
  form.cover_image_url = ''
  form.is_published = false
  formError.value = ''
}

function openCreate() {
  editingPost.value = null
  resetForm()
  showModal.value = true
}

function openEdit(post: BlogPost) {
  editingPost.value = post
  formError.value = ''
  form.title = post.title
  form.excerpt = post.excerpt || ''
  form.body = post.body
  form.cover_image_url = post.cover_image_url || ''
  form.is_published = post.is_published
  showModal.value = true
}

async function submitForm() {
  saving.value = true
  formError.value = ''
  try {
    const body = { ...form, cover_image_url: form.cover_image_url || null }
    if (editingPost.value) {
      await useApi(`/admin/blog/${editingPost.value.id}`, { method: 'PUT', body })
    } else {
      await useApi('/admin/blog', { method: 'POST', body })
    }
    showModal.value = false
    await fetchPosts()
  } catch (err: any) {
    formError.value = err?.response?._data?.message || 'Could not save post.'
  } finally {
    saving.value = false
  }
}

async function confirmDelete(post: BlogPost) {
  if (!confirm(`Delete "${post.title}"? This can't be undone.`)) return
  try {
    await useApi(`/admin/blog/${post.id}`, { method: 'DELETE' })
    await fetchPosts()
  } catch (err: any) {
    listError.value = err?.response?._data?.message || 'Could not delete post.'
  }
}
</script>
