<template>
  <NuxtLink :to="`/blog/${post.slug}`" class="blog-post-card card">
    <div class="blog-post-card__cover" :style="coverStyle">
      <span v-if="!post.cover_image_url" class="blog-post-card__cover-fallback">✍️</span>
    </div>
    <div class="blog-post-card__body">
      <h3 class="blog-post-card__title">{{ post.title }}</h3>
      <p v-if="post.excerpt" class="blog-post-card__excerpt">{{ post.excerpt }}</p>
      <div class="blog-post-card__meta">
        <span>{{ post.user?.name || post.user?.username || 'QueueUp' }}</span>
        <span class="blog-post-card__dot">·</span>
        <span>{{ formattedDate }}</span>
      </div>
    </div>
  </NuxtLink>
</template>

<script setup lang="ts">
const props = defineProps<{
  post: {
    slug: string
    title: string
    excerpt: string | null
    cover_image_url: string | null
    published_at: string | null
    user?: { name: string; username: string }
  }
}>()

const coverStyle = computed(() =>
  props.post.cover_image_url ? { backgroundImage: `url(${props.post.cover_image_url})` } : {}
)

const formattedDate = computed(() =>
  props.post.published_at
    ? new Date(props.post.published_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
    : ''
)
</script>

<style scoped>
.blog-post-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  text-decoration: none;
  cursor: pointer;
}

.blog-post-card__cover {
  height: 160px;
  background: linear-gradient(135deg, rgba(124, 58, 237, 0.25), rgba(99, 102, 241, 0.15));
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
}

.blog-post-card__cover-fallback {
  font-size: 32px;
  opacity: 0.5;
}

.blog-post-card__body {
  padding: 18px 20px 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.blog-post-card__title {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-text);
  margin: 0;
  letter-spacing: -0.2px;
}

.blog-post-card__excerpt {
  font-size: 13.5px;
  color: var(--color-text-muted);
  line-height: 1.5;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.blog-post-card__meta {
  font-size: 12px;
  color: var(--color-text-subtle);
  margin-top: 4px;
}

.blog-post-card__dot {
  margin: 0 6px;
}
</style>
