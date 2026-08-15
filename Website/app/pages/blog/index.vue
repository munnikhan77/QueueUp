<template>
  <div>
    <AppHeader />
    <main>
      <section class="section blog-hero">
        <div class="container">
          <span class="section-label">FROM THE TEAM</span>
          <h1 class="section-title">QueueUp Blog</h1>
          <p class="section-subtitle" style="margin: 12px auto 0;">
            Updates, tips, and stories from the QueueUp community.
          </p>
        </div>
      </section>

      <section class="section blog-list">
        <div class="container">
          <div v-if="pending" class="blog-list__state">Loading posts…</div>
          <div v-else-if="error" class="blog-list__state">Could not load posts right now.</div>
          <div v-else-if="!posts.length" class="blog-list__state">No posts yet — check back soon.</div>

          <div v-else class="blog-list__grid">
            <BlogPostCard v-for="post in posts" :key="post.slug" :post="post" />
          </div>
        </div>
      </section>
    </main>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Blog — QueueUp' })

const { data, pending, error } = await useAsyncData('blog-list', () => useApi<any>('/blog'))
const posts = computed(() => data.value?.data ?? [])
</script>

<style scoped>
.blog-hero {
  padding-bottom: 0;
  text-align: center;
}

.blog-hero .container {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.blog-list__state {
  text-align: center;
  color: var(--color-text-muted);
  padding: 60px 0;
  font-size: 14px;
}

.blog-list__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}
</style>
