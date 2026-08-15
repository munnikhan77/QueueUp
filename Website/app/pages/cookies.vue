<template>
  <div>
    <AppHeader />
    <main>
      <section class="cookie-hero">
        <div class="container cookie-hero__inner">
          <span class="section-label">LEGAL</span>
          <h1 class="cookie-hero__title">Cookie Settings</h1>
          <p class="cookie-hero__sub">Control how QueueUp uses cookies and tracking on your device.</p>
        </div>
      </section>

      <section class="cookie-body">
        <div class="container cookie-body__inner">

          <!-- Info banner -->
          <div class="cookie-banner">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="#a78bfa" stroke-width="2"/><path stroke="#a78bfa" stroke-width="2" d="M12 8v4m0 4h.01"/></svg>
            <p>Cookies help us deliver and improve QueueUp. Essential cookies are always active. You can disable optional categories below — changes take effect immediately and are saved in your browser.</p>
          </div>

          <!-- Cookie categories -->
          <div class="cookie-categories">
            <div class="cookie-cat" v-for="cat in categories" :key="cat.id">
              <div class="cookie-cat__header">
                <div class="cookie-cat__icon" v-html="cat.icon" />
                <div class="cookie-cat__meta">
                  <div class="cookie-cat__title">
                    {{ cat.title }}
                    <span v-if="cat.required" class="cookie-cat__badge">Always On</span>
                  </div>
                  <div class="cookie-cat__desc">{{ cat.desc }}</div>
                </div>
                <label class="cookie-toggle" :class="{ 'cookie-toggle--disabled': cat.required }">
                  <input type="checkbox" :checked="cat.required || cat.enabled" :disabled="cat.required" @change="toggle(cat)" />
                  <span class="cookie-toggle__track">
                    <span class="cookie-toggle__thumb" />
                  </span>
                </label>
              </div>
              <div v-if="cat.examples?.length" class="cookie-cat__examples">
                <span v-for="ex in cat.examples" :key="ex" class="cookie-cat__example">{{ ex }}</span>
              </div>
            </div>
          </div>

          <!-- Actions -->
          <div class="cookie-actions">
            <button class="cookie-btn cookie-btn--outline" @click="rejectAll">Reject all optional</button>
            <button class="cookie-btn cookie-btn--outline" @click="acceptAll">Accept all</button>
            <button class="cookie-btn" @click="save">
              <svg width="15" height="15" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17,21 17,13 7,13 7,21" stroke="currentColor" stroke-width="2"/><polyline points="7,3 7,8 15,8" stroke="currentColor" stroke-width="2"/></svg>
              Save Preferences
            </button>
          </div>

          <Transition name="fade">
            <div v-if="saved" class="cookie-saved">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><path stroke="#10b981" stroke-width="2.5" stroke-linecap="round" d="M20 6L9 17l-5-5"/></svg>
              Cookie preferences saved!
            </div>
          </Transition>

          <!-- Learn more -->
          <div class="cookie-learn">
            <h2>About Cookies on QueueUp</h2>
            <p>Cookies are small text files stored on your device that help websites work better. We use several types:</p>
            <div class="cookie-learn__grid">
              <div class="cookie-learn__item" v-for="item in learnItems" :key="item.title">
                <div class="cookie-learn__icon" v-html="item.icon" />
                <div>
                  <div class="cookie-learn__title">{{ item.title }}</div>
                  <div class="cookie-learn__desc">{{ item.desc }}</div>
                </div>
              </div>
            </div>
            <p>For more information, see our <NuxtLink to="/privacy" class="cookie-link">Privacy Policy</NuxtLink>.</p>
          </div>

        </div>
      </section>
    </main>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Cookie Settings — QueueUp' })

const saved = ref(false)

const categories = reactive([
  {
    id: 'essential',
    title: 'Essential',
    desc: 'Required for the platform to function. These cannot be disabled.',
    required: true,
    enabled: true,
    icon: `<svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path stroke="#10b981" stroke-width="2" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    examples: ['Session cookies', 'Auth token', 'CSRF protection'],
  },
  {
    id: 'performance',
    title: 'Performance & Analytics',
    desc: 'Help us understand how users interact with QueueUp so we can improve features.',
    required: false,
    enabled: true,
    icon: `<svg width="20" height="20" fill="none" viewBox="0 0 24 24"><polyline stroke="#a78bfa" stroke-width="2" points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
    examples: ['Page view counts', 'Feature usage stats', 'Error tracking'],
  },
  {
    id: 'functional',
    title: 'Functional',
    desc: 'Remember your preferences like theme, language, and timezone.',
    required: false,
    enabled: true,
    icon: `<svg width="20" height="20" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" stroke="#06b6d4" stroke-width="2"/><path stroke="#06b6d4" stroke-width="2" d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/></svg>`,
    examples: ['Language preference', 'Timezone', 'Theme settings'],
  },
  {
    id: 'marketing',
    title: 'Marketing',
    desc: 'Used to show relevant ads and measure campaign effectiveness. We do not currently run third-party ads.',
    required: false,
    enabled: false,
    icon: `<svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path stroke="#f97316" stroke-width="2" d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>`,
    examples: ['Ad targeting', 'Campaign tracking', 'Conversion pixels'],
  },
])

const learnItems = [
  { title: 'Session Cookies', desc: 'Exist only during your browsing session and are deleted when you close your browser.', icon: `<svg width="18" height="18" fill="none" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2" stroke="currentColor" stroke-width="2"/><path stroke="currentColor" stroke-width="2" d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>` },
  { title: 'Persistent Cookies', desc: 'Stored on your device for a set period to remember your preferences between sessions.', icon: `<svg width="18" height="18" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" d="M12 2a10 10 0 1 1 0 20A10 10 0 0 1 12 2zm0 5v5l3 3"/></svg>` },
  { title: 'Third-party Cookies', desc: 'Set by external services. We minimize third-party cookies and only use trusted partners.', icon: `<svg width="18" height="18" fill="none" viewBox="0 0 24 24"><circle cx="18" cy="5" r="3" stroke="currentColor" stroke-width="2"/><circle cx="6" cy="12" r="3" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="19" r="3" stroke="currentColor" stroke-width="2"/><path stroke="currentColor" stroke-width="2" d="M8.59 13.51l6.83 3.98M15.41 6.51l-6.82 3.98"/></svg>` },
]

function toggle(cat: any) { if (!cat.required) cat.enabled = !cat.enabled }
function rejectAll() { categories.forEach(c => { if (!c.required) c.enabled = false }) }
function acceptAll() { categories.forEach(c => { c.enabled = true }) }

function save() {
  const prefs = Object.fromEntries(categories.map(c => [c.id, c.enabled]))
  if (import.meta.client) localStorage.setItem('queueup_cookie_prefs', JSON.stringify(prefs))
  saved.value = true
  setTimeout(() => { saved.value = false }, 3000)
}

onMounted(() => {
  if (import.meta.client) {
    const saved = localStorage.getItem('queueup_cookie_prefs')
    if (saved) {
      const prefs = JSON.parse(saved)
      categories.forEach(c => { if (!c.required && prefs[c.id] !== undefined) c.enabled = prefs[c.id] })
    }
  }
})
</script>

<style scoped>
.cookie-hero { padding: 80px 0 48px; background: radial-gradient(ellipse 60% 40% at 50% 0%, rgba(124,58,237,0.1) 0%, transparent 70%); border-bottom: 1px solid rgba(255,255,255,0.06); text-align: center; }
.cookie-hero__inner { display: flex; flex-direction: column; align-items: center; gap: 12px; }
.cookie-hero__title { font-size: clamp(28px,4vw,44px); font-weight: 900; color: #fff; letter-spacing: -1.5px; margin: 0; }
.cookie-hero__sub { font-size: 15px; color: rgba(255,255,255,0.5); margin: 0; }
.cookie-body { padding: 60px 0 100px; }
.cookie-body__inner { max-width: 760px; display: flex; flex-direction: column; gap: 32px; }
.cookie-banner { display: flex; gap: 14px; align-items: flex-start; background: rgba(124,58,237,0.08); border: 1px solid rgba(167,139,250,0.2); border-radius: 12px; padding: 16px 20px; }
.cookie-banner svg { flex-shrink: 0; margin-top: 2px; }
.cookie-banner p { font-size: 13px; color: rgba(255,255,255,0.6); margin: 0; line-height: 1.6; }
.cookie-categories { display: flex; flex-direction: column; gap: 14px; }
.cookie-cat { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 20px; transition: border-color 0.2s; }
.cookie-cat:hover { border-color: rgba(124,58,237,0.3); }
.cookie-cat__header { display: flex; align-items: flex-start; gap: 14px; }
.cookie-cat__icon { flex-shrink: 0; margin-top: 2px; }
.cookie-cat__meta { flex: 1; }
.cookie-cat__title { font-size: 15px; font-weight: 700; color: #fff; display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
.cookie-cat__badge { font-size: 10px; font-weight: 700; background: rgba(16,185,129,0.15); color: #10b981; padding: 2px 8px; border-radius: 10px; letter-spacing: 0.5px; }
.cookie-cat__desc { font-size: 13px; color: rgba(255,255,255,0.45); line-height: 1.5; }
.cookie-cat__examples { display: flex; gap: 8px; flex-wrap: wrap; margin-top: 12px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,0.06); }
.cookie-cat__example { font-size: 11px; color: rgba(255,255,255,0.4); background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 3px 10px; }

/* Toggle */
.cookie-toggle { display: flex; align-items: center; cursor: pointer; flex-shrink: 0; }
.cookie-toggle--disabled { opacity: 0.5; cursor: not-allowed; }
.cookie-toggle input { display: none; }
.cookie-toggle__track { width: 44px; height: 24px; background: rgba(255,255,255,0.12); border-radius: 12px; position: relative; transition: background 0.2s; }
.cookie-toggle input:checked + .cookie-toggle__track { background: #7c3aed; }
.cookie-toggle input:disabled + .cookie-toggle__track { background: #10b981; }
.cookie-toggle__thumb { position: absolute; top: 3px; left: 3px; width: 18px; height: 18px; background: #fff; border-radius: 50%; transition: transform 0.2s; }
.cookie-toggle input:checked + .cookie-toggle__track .cookie-toggle__thumb { transform: translateX(20px); }
.cookie-toggle input:disabled + .cookie-toggle__track .cookie-toggle__thumb { transform: translateX(20px); }

/* Actions */
.cookie-actions { display: flex; gap: 12px; flex-wrap: wrap; }
.cookie-btn { background: linear-gradient(135deg, #7c3aed, #6366f1); color: #fff; border: none; border-radius: 10px; padding: 12px 22px; font-size: 14px; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; transition: opacity 0.2s; font-family: inherit; }
.cookie-btn:hover { opacity: 0.88; }
.cookie-btn--outline { background: transparent; border: 1px solid rgba(255,255,255,0.12); color: rgba(255,255,255,0.7); }
.cookie-btn--outline:hover { border-color: rgba(124,58,237,0.5); color: #fff; }
.cookie-saved { display: inline-flex; align-items: center; gap: 8px; color: #10b981; font-size: 13px; font-weight: 600; }

/* Learn more */
.cookie-learn { background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.07); border-radius: 16px; padding: 28px; }
.cookie-learn h2 { font-size: 18px; font-weight: 800; color: #fff; margin: 0 0 12px; }
.cookie-learn p { font-size: 14px; color: rgba(255,255,255,0.5); margin: 0 0 20px; line-height: 1.6; }
.cookie-learn__grid { display: flex; flex-direction: column; gap: 16px; margin-bottom: 20px; }
.cookie-learn__item { display: flex; gap: 12px; align-items: flex-start; }
.cookie-learn__icon { color: rgba(255,255,255,0.4); flex-shrink: 0; margin-top: 2px; }
.cookie-learn__title { font-size: 13px; font-weight: 700; color: rgba(255,255,255,0.85); margin-bottom: 4px; }
.cookie-learn__desc { font-size: 12px; color: rgba(255,255,255,0.4); line-height: 1.5; }
.cookie-link { color: #a78bfa; text-decoration: none; }
.cookie-link:hover { text-decoration: underline; }
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
