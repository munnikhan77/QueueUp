<template>
  <div>
    <AppHeader />
    <main>
      <!-- ── Hero ── -->
      <section class="terms-hero">
        <div class="container terms-hero__inner">
          <span class="section-label">LEGAL</span>
          <h1 class="terms-hero__title">Terms of Use</h1>
          <p class="terms-hero__sub">
            Please read these terms carefully before using QueueUp.
          </p>
          <div v-if="terms" class="terms-hero__meta">
            <span class="terms-meta-chip">
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" d="M12 2a10 10 0 1 1 0 20A10 10 0 0 1 12 2zm0 5v5l3 3"/></svg>
              Version {{ terms.version }}
            </span>
            <span class="terms-meta-chip" v-if="terms.effective_date">
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" stroke-width="2"/><path stroke="currentColor" stroke-width="2" d="M16 2v4M8 2v4M3 10h18"/></svg>
              Effective {{ formatDate(terms.effective_date) }}
            </span>
          </div>
        </div>
      </section>

      <!-- ── Content ── -->
      <section class="terms-body">
        <div class="container terms-body__layout">

          <!-- Sticky TOC -->
          <aside class="terms-toc" v-if="sections.length">
            <p class="terms-toc__heading">On this page</p>
            <ul class="terms-toc__list">
              <li v-for="s in sections" :key="s.id">
                <a
                  :href="`#${s.id}`"
                  class="terms-toc__link"
                  :class="{ 'terms-toc__link--active': activeSection === s.id }"
                  @click.prevent="scrollTo(s.id)"
                >{{ s.text }}</a>
              </li>
            </ul>
          </aside>

          <!-- Document -->
          <article class="terms-doc">
            <div v-if="pending" class="terms-state">
              <div class="terms-state__spinner" />
              Loading…
            </div>
            <div v-else-if="!terms" class="terms-state">
              Terms of Use are not available yet.
            </div>
            <div
              v-else
              ref="docEl"
              class="terms-doc__content"
              v-html="terms.content"
            />
          </article>
        </div>
      </section>
    </main>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Terms of Use — QueueUp' })

const { data: terms, pending } = await useAsyncData(
  'terms-of-use',
  async () => {
    try {
      return await useApi<any>('/terms')
    } catch {
      return null
    }
  },
  { default: () => null }
)

// ── Section headings for TOC ──
const docEl        = ref<HTMLElement | null>(null)
const sections     = ref<{ id: string; text: string }[]>([])
const activeSection = ref('')

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

function buildToc() {
  if (!docEl.value) return
  const headings = Array.from(docEl.value.querySelectorAll('h2'))
  sections.value = headings.map((h, i) => {
    const id = `terms-section-${i}`
    h.id = id
    return { id, text: h.textContent?.replace(/^\d+\.\s*/, '') || '' }
  })
}

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// Intersection observer for active TOC highlight
let observer: IntersectionObserver | null = null

function setupObserver() {
  if (observer) observer.disconnect()
  if (!docEl.value) return
  const headings = Array.from(docEl.value.querySelectorAll('h2'))
  observer = new IntersectionObserver(
    entries => {
      for (const e of entries) {
        if (e.isIntersecting) activeSection.value = e.target.id
      }
    },
    { rootMargin: '-20% 0px -70% 0px' }
  )
  headings.forEach(h => observer!.observe(h))
}

onMounted(() => {
  nextTick(() => {
    buildToc()
    setupObserver()
  })
})

onUnmounted(() => observer?.disconnect())
</script>

<style scoped>
/* ── Hero ── */
.terms-hero {
  padding: 80px 0 48px;
  background: radial-gradient(ellipse 60% 40% at 50% 0%, rgba(124,58,237,0.12) 0%, transparent 70%);
  border-bottom: 1px solid rgba(255,255,255,0.06);
  text-align: center;
}
.terms-hero__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}
.terms-hero__title {
  font-size: clamp(32px, 5vw, 48px);
  font-weight: 900;
  color: #fff;
  letter-spacing: -1.5px;
  margin: 0;
}
.terms-hero__sub {
  font-size: 15px;
  color: rgba(255,255,255,0.5);
  margin: 0;
}
.terms-hero__meta {
  display: flex;
  gap: 10px;
  margin-top: 4px;
  flex-wrap: wrap;
  justify-content: center;
}
.terms-meta-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  background: rgba(124,58,237,0.15);
  border: 1px solid rgba(167,139,250,0.2);
  color: #c4b5fd;
  font-size: 12px;
  font-weight: 600;
  padding: 4px 12px;
  border-radius: 20px;
}

/* ── Body Layout ── */
.terms-body { padding: 60px 0 100px; }

.terms-body__layout {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 56px;
  align-items: start;
}

@media (max-width: 768px) {
  .terms-body__layout {
    grid-template-columns: 1fr;
  }
  .terms-toc { display: none; }
}

/* ── TOC ── */
.terms-toc {
  position: sticky;
  top: 100px;
}
.terms-toc__heading {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 1.2px;
  color: rgba(255,255,255,0.3);
  text-transform: uppercase;
  margin: 0 0 14px;
}
.terms-toc__list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.terms-toc__link {
  display: block;
  font-size: 13px;
  color: rgba(255,255,255,0.4);
  text-decoration: none;
  padding: 6px 12px;
  border-radius: 8px;
  border-left: 2px solid transparent;
  transition: all 0.2s;
  line-height: 1.4;
}
.terms-toc__link:hover {
  color: rgba(255,255,255,0.75);
  background: rgba(255,255,255,0.04);
}
.terms-toc__link--active {
  color: #c4b5fd;
  border-left-color: #7c3aed;
  background: rgba(124,58,237,0.1);
  font-weight: 600;
}

/* ── Document ── */
.terms-doc__content {
  color: rgba(255,255,255,0.72);
  font-size: 15px;
  line-height: 1.85;
}

:deep(.terms-doc__content h2) {
  font-size: 20px;
  font-weight: 800;
  color: #fff;
  margin: 44px 0 14px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(255,255,255,0.07);
  scroll-margin-top: 110px;
}
:deep(.terms-doc__content h2:first-child) { margin-top: 0; }

:deep(.terms-doc__content p) {
  margin: 0 0 16px;
  color: rgba(255,255,255,0.65);
}

:deep(.terms-doc__content ul) {
  padding-left: 20px;
  margin: 0 0 16px;
}
:deep(.terms-doc__content li) {
  margin-bottom: 8px;
  color: rgba(255,255,255,0.65);
}
:deep(.terms-doc__content strong) {
  color: #fff;
  font-weight: 700;
}
:deep(.terms-doc__content a) {
  color: #a78bfa;
  text-decoration: none;
}
:deep(.terms-doc__content a:hover) { text-decoration: underline; }

/* ── States ── */
.terms-state {
  display: flex;
  align-items: center;
  gap: 12px;
  color: rgba(255,255,255,0.3);
  font-size: 14px;
  padding: 60px 0;
}
.terms-state__spinner {
  width: 20px; height: 20px;
  border: 2px solid rgba(124,58,237,0.3);
  border-top-color: #7c3aed;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }
</style>
