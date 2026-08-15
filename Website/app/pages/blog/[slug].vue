<template>
  <div>
    <AppHeader />
    <main>
      <article class="section blog-post">
        <div class="container blog-post__container">
          <NuxtLink to="/blog" class="blog-post__back">← Back to Blog</NuxtLink>

          <div v-if="post.cover_image_url" class="blog-post__cover" :style="{ backgroundImage: `url(${post.cover_image_url})` }" />

          <h1 class="blog-post__title">{{ post.title }}</h1>
          <div class="blog-post__meta">
            <span>{{ post.user?.name || post.user?.username || 'QueueUp' }}</span>
            <span class="blog-post__dot">·</span>
            <span>{{ formattedDate }}</span>
          </div>

          <div class="blog-post__body">{{ post.body }}</div>
        </div>
      </article>
    </main>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
const route = useRoute()

const { data: post, error } = await useAsyncData(`blog-post-${route.params.slug}`, () =>
  useApi<any>(`/blog/${route.params.slug}`)
)

if (error.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found' })
}

useHead({ title: `${post.value?.title ?? 'Post'} — QueueUp Blog` })

const formattedDate = computed(() =>
  post.value?.published_at
    ? new Date(post.value.published_at).toLocaleDateString(undefined, { month: 'long', day: 'numeric', year: 'numeric' })
    : ''
)
</script>

<style scoped>
.blog-post__container {
  max-width: 720px;
}

.blog-post__back {
  display: inline-block;
  font-size: 13px;
  color: var(--color-text-muted);
  text-decoration: none;
  margin-bottom: 24px;
}

.blog-post__back:hover {
  color: var(--color-text);
}

.blog-post__cover {
  height: 280px;
  border-radius: var(--radius-lg);
  background-size: cover;
  background-position: center;
  margin-bottom: 24px;
}

.blog-post__title {
  font-size: clamp(26px, 4vw, 36px);
  font-weight: 800;
  color: var(--color-text);
  letter-spacing: -0.6px;
  margin: 0 0 12px;
}

.blog-post__meta {
  font-size: 13px;
  color: var(--color-text-subtle);
  margin-bottom: 28px;
}

.blog-post__dot {
  margin: 0 6px;
}

.blog-post__body {
  font-size: 15.5px;
  line-height: 1.8;
  color: rgba(255, 255, 255, 0.85);
  white-space: pre-wrap;
}
</style>
