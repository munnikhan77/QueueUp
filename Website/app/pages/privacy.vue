<template>
  <div>
    <AppHeader />
    <main>
      <section class="priv-hero">
        <div class="container priv-hero__inner">
          <span class="section-label">LEGAL</span>
          <h1 class="priv-hero__title">Privacy Policy</h1>
          <p class="priv-hero__sub">How we collect, use, and protect your personal data.</p>
          <div v-if="policy" class="priv-hero__meta">
            <span class="priv-chip">
              <svg width="13" height="13" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              Version {{ policy.version }}
            </span>
            <span class="priv-chip" v-if="policy.effective_date">
              <svg width="13" height="13" fill="none" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" stroke-width="2"/><path stroke="currentColor" stroke-width="2" d="M16 2v4M8 2v4M3 10h18"/></svg>
              Effective {{ formatDate(policy.effective_date) }}
            </span>
          </div>
        </div>
      </section>

      <section class="priv-body">
        <div class="container priv-body__layout">
          <aside class="priv-toc" v-if="sections.length">
            <p class="priv-toc__heading">On this page</p>
            <ul class="priv-toc__list">
              <li v-for="s in sections" :key="s.id">
                <a :href="`#${s.id}`" class="priv-toc__link" :class="{ 'priv-toc__link--active': activeSection === s.id }" @click.prevent="scrollTo(s.id)">{{ s.text }}</a>
              </li>
            </ul>
          </aside>

          <article class="priv-doc">
            <div v-if="pending" class="priv-state"><div class="priv-spinner" />Loading…</div>
            <div v-else-if="!policy" class="priv-state">Privacy Policy is not available yet.</div>
            <div v-else ref="docEl" class="priv-doc__content" v-html="policy.content" />
          </article>
        </div>
      </section>
    </main>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Privacy Policy — QueueUp' })

const { data: policy, pending } = await useAsyncData(
  'privacy-policy',
  async () => { try { return await useApi<any>('/privacy') } catch { return null } },
  { default: () => null, server: false }
)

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
    const id = `priv-section-${i}`; h.id = id
    return { id, text: h.textContent?.replace(/^\d+\.\s*/, '') || '' }
  })
}
function scrollTo(id: string) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }

let observer: IntersectionObserver | null = null
function setupObserver() {
  if (observer) observer.disconnect()
  if (!docEl.value) return
  const headings = Array.from(docEl.value.querySelectorAll('h2'))
  observer = new IntersectionObserver(entries => { for (const e of entries) { if (e.isIntersecting) activeSection.value = e.target.id } }, { rootMargin: '-20% 0px -70% 0px' })
  headings.forEach(h => observer!.observe(h))
}
onMounted(() => { nextTick(() => { buildToc(); setupObserver() }) })
onUnmounted(() => observer?.disconnect())
</script>

<style scoped>
.priv-hero { padding: 80px 0 48px; background: radial-gradient(ellipse 60% 40% at 50% 0%, rgba(99,102,241,0.12) 0%, transparent 70%); border-bottom: 1px solid rgba(255,255,255,0.06); text-align: center; }
.priv-hero__inner { display: flex; flex-direction: column; align-items: center; gap: 12px; }
.priv-hero__title { font-size: clamp(32px,5vw,48px); font-weight: 900; color: #fff; letter-spacing: -1.5px; margin: 0; }
.priv-hero__sub { font-size: 15px; color: rgba(255,255,255,0.5); margin: 0; }
.priv-hero__meta { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; margin-top: 4px; }
.priv-chip { display: inline-flex; align-items: center; gap: 6px; background: rgba(99,102,241,0.15); border: 1px solid rgba(129,140,248,0.2); color: #a5b4fc; font-size: 12px; font-weight: 600; padding: 4px 12px; border-radius: 20px; }
.priv-body { padding: 60px 0 100px; }
.priv-body__layout { display: grid; grid-template-columns: 220px 1fr; gap: 56px; align-items: start; }
@media (max-width: 768px) { .priv-body__layout { grid-template-columns: 1fr; } .priv-toc { display: none; } }
.priv-toc { position: sticky; top: 100px; }
.priv-toc__heading { font-size: 11px; font-weight: 800; letter-spacing: 1.2px; color: rgba(255,255,255,0.3); text-transform: uppercase; margin: 0 0 14px; }
.priv-toc__list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 2px; }
.priv-toc__link { display: block; font-size: 13px; color: rgba(255,255,255,0.4); text-decoration: none; padding: 6px 12px; border-radius: 8px; border-left: 2px solid transparent; transition: all 0.2s; line-height: 1.4; }
.priv-toc__link:hover { color: rgba(255,255,255,0.75); background: rgba(255,255,255,0.04); }
.priv-toc__link--active { color: #a5b4fc; border-left-color: #6366f1; background: rgba(99,102,241,0.1); font-weight: 600; }
.priv-doc__content { color: rgba(255,255,255,0.72); font-size: 15px; line-height: 1.85; }
:deep(.priv-doc__content h2) { font-size: 20px; font-weight: 800; color: #fff; margin: 44px 0 14px; padding-bottom: 10px; border-bottom: 1px solid rgba(255,255,255,0.07); scroll-margin-top: 110px; }
:deep(.priv-doc__content h2:first-child) { margin-top: 0; }
:deep(.priv-doc__content p) { margin: 0 0 16px; color: rgba(255,255,255,0.65); }
:deep(.priv-doc__content ul) { padding-left: 20px; margin: 0 0 16px; }
:deep(.priv-doc__content li) { margin-bottom: 8px; color: rgba(255,255,255,0.65); }
:deep(.priv-doc__content strong) { color: #fff; font-weight: 700; }
:deep(.priv-doc__content a) { color: #a5b4fc; text-decoration: none; }
:deep(.priv-doc__content a:hover) { text-decoration: underline; }
.priv-state { display: flex; align-items: center; gap: 12px; color: rgba(255,255,255,0.3); font-size: 14px; padding: 60px 0; }
.priv-spinner { width: 20px; height: 20px; border: 2px solid rgba(99,102,241,0.3); border-top-color: #6366f1; border-radius: 50%; animation: spin 0.8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
