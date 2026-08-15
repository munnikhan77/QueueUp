<template>
  <div>
    <AppHeader />
    <main>
      <!-- ── Hero ── -->
      <section class="contact-hero">
        <div class="container contact-hero__inner">
          <span class="section-label">SUPPORT</span>
          <h1 class="contact-hero__title">Contact Us</h1>
          <p class="contact-hero__sub">Have a question, bug report, or partnership inquiry? We'd love to hear from you.</p>
          <div class="contact-hero__chips">
            <span class="contact-chip"><svg width="13" height="13" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" d="M12 2a10 10 0 1 1 0 20A10 10 0 0 1 12 2zm0 5v5l3 3"/></svg> Reply within 24–48h</span>
            <span class="contact-chip"><svg width="13" height="13" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6" stroke="currentColor" stroke-width="2"/></svg> munnikhan8879@gmail.com</span>
          </div>
        </div>
      </section>

      <!-- ── Body ── -->
      <section class="contact-body">
        <div class="container contact-body__layout">

          <!-- Left: Info Cards -->
          <aside class="contact-info">
            <div class="contact-info__card" v-for="c in contactCards" :key="c.title">
              <div class="contact-info__icon" v-html="c.icon" />
              <div>
                <h3 class="contact-info__title">{{ c.title }}</h3>
                <p class="contact-info__desc">{{ c.desc }}</p>
                <a v-if="c.link" :href="c.link.href" class="contact-info__link">{{ c.link.label }}</a>
              </div>
            </div>
          </aside>

          <!-- Right: Form -->
          <div class="contact-form-wrap">
            <!-- Success -->
            <Transition name="fade">
              <div v-if="success" class="contact-success">
                <div class="contact-success__icon">
                  <svg width="28" height="28" fill="none" viewBox="0 0 24 24"><path stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" d="M20 6L9 17l-5-5"/></svg>
                </div>
                <h3>Message sent!</h3>
                <p>We'll get back to you at <strong>{{ form.email }}</strong> within 24–48 hours.</p>
                <button class="contact-btn contact-btn--outline" @click="resetForm">Send another</button>
              </div>
            </Transition>

            <form v-if="!success" class="contact-form" @submit.prevent="submit" novalidate>
              <h2 class="contact-form__title">Send a message</h2>

              <div class="contact-form__row">
                <div class="contact-form__field" :class="{ 'contact-form__field--error': errors.name }">
                  <label class="contact-form__label">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4" stroke="currentColor" stroke-width="2"/></svg>
                    Full Name
                  </label>
                  <input v-model="form.name" type="text" class="contact-form__input" placeholder="munnikhan" />
                  <span class="contact-form__error">{{ errors.name }}</span>
                </div>
                <div class="contact-form__field" :class="{ 'contact-form__field--error': errors.email }">
                  <label class="contact-form__label">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6" stroke="currentColor" stroke-width="2"/></svg>
                    Email Address
                  </label>
                  <input v-model="form.email" type="email" class="contact-form__input" placeholder="you@example.com" />
                  <span class="contact-form__error">{{ errors.email }}</span>
                </div>
              </div>

              <div class="contact-form__field" :class="{ 'contact-form__field--error': errors.subject }">
                <label class="contact-form__label">
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                  Subject
                </label>
                <div class="contact-form__select-wrap">
                  <select v-model="form.subject" class="contact-form__select">
                    <option value="">Select a topic…</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Bug Report">Bug Report</option>
                    <option value="Account Issue">Account Issue</option>
                    <option value="Partnership / Business">Partnership / Business</option>
                    <option value="Legal / Privacy">Legal / Privacy</option>
                    <option value="Feature Request">Feature Request</option>
                    <option value="Other">Other</option>
                  </select>
                  <svg class="contact-form__chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
                </div>
                <span class="contact-form__error">{{ errors.subject }}</span>
              </div>

              <div class="contact-form__field" :class="{ 'contact-form__field--error': errors.message }">
                <label class="contact-form__label">
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" d="M11 4H4a2 2 0 0 0-2 2v14l4-4h14a2 2 0 0 0 2-2v-4"/><path stroke="currentColor" stroke-width="2" d="M18 2l4 4-9 9H9v-4l9-9z"/></svg>
                  Message
                </label>
                <textarea v-model="form.message" class="contact-form__textarea" rows="6" placeholder="Tell us what's on your mind…" />
                <div class="contact-form__char">{{ form.message.length }} / 5000</div>
                <span class="contact-form__error">{{ errors.message }}</span>
              </div>

              <button type="submit" class="contact-btn" :class="{ 'contact-btn--loading': submitting }" :disabled="submitting">
                <span v-if="!submitting">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24"><line x1="22" y1="2" x2="11" y2="13" stroke="currentColor" stroke-width="2"/><polygon points="22 2 15 22 11 13 2 9 22 2" stroke="currentColor" stroke-width="2" fill="none"/></svg>
                  Send Message
                </span>
                <span v-else class="contact-btn__spinner" />
              </button>

              <p v-if="apiError" class="contact-form__api-error">{{ apiError }}</p>
            </form>
          </div>
        </div>
      </section>
    </main>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'Contact Us — QueueUp' })

const success = ref(false)
const submitting = ref(false)
const apiError = ref('')

const form = reactive({ name: '', email: '', subject: '', message: '' })
const errors = reactive({ name: '', email: '', subject: '', message: '' })

const contactCards = [
  {
    title: 'General Support',
    desc: 'Questions about features, accounts, or how QueueUp works.',
    icon: `<svg width="22" height="22" fill="none" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"/><path stroke="currentColor" stroke-width="2" d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
    link: null,
  },
  {
    title: 'Email Us',
    desc: 'Reach the team directly for serious inquiries.',
    icon: `<svg width="22" height="22" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6" stroke="currentColor" stroke-width="2"/></svg>`,
    link: { href: 'mailto:munnikhan8879@gmail.com', label: 'munnikhan8879@gmail.com' },
  },
  {
    title: 'Discord Community',
    desc: 'Join our Discord server for live help and community discussion.',
    icon: `<svg width="22" height="22" fill="none" viewBox="0 0 24 24"><path fill="currentColor" d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.893.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028z"/></svg>`,
    link: { href: 'https://discord.gg/queueup', label: 'Join Discord →' },
  },
  {
    title: 'Legal & Privacy',
    desc: 'For GDPR, data requests, or legal matters.',
    icon: `<svg width="22" height="22" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-width="2" d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    link: { href: 'mailto:munnikhan8879@gmail.com', label: 'munnikhan8879@gmail.com' },
  },
]

function validate() {
  errors.name = form.name.trim() ? '' : 'Name is required'
  errors.email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) ? '' : 'Valid email required'
  errors.subject = form.subject ? '' : 'Please select a topic'
  errors.message = form.message.trim().length >= 10 ? '' : 'Message must be at least 10 characters'
  return !Object.values(errors).some(Boolean)
}

async function submit() {
  apiError.value = ''
  if (!validate()) return
  submitting.value = true
  try {
    await useApi('/contact', {
      method: 'POST',
      body: { name: form.name, email: form.email, subject: form.subject, message: form.message },
    })
    success.value = true
  } catch (e: any) {
    apiError.value = e?.response?._data?.message || 'Failed to send. Please try again.'
  } finally {
    submitting.value = false
  }
}

function resetForm() {
  Object.assign(form, { name: '', email: '', subject: '', message: '' })
  Object.assign(errors, { name: '', email: '', subject: '', message: '' })
  success.value = false
  apiError.value = ''
}
</script>

<style scoped>
/* ── Hero ── */
.contact-hero {
  padding: 80px 0 48px;
  background: radial-gradient(ellipse 60% 40% at 50% 0%, rgba(124,58,237,0.12) 0%, transparent 70%);
  border-bottom: 1px solid rgba(255,255,255,0.06);
  text-align: center;
}
.contact-hero__inner { display: flex; flex-direction: column; align-items: center; gap: 14px; }
.contact-hero__title { font-size: clamp(32px,5vw,48px); font-weight: 900; color: #fff; letter-spacing: -1.5px; margin: 0; }
.contact-hero__sub { font-size: 15px; color: rgba(255,255,255,0.5); margin: 0; max-width: 500px; }
.contact-hero__chips { display: flex; gap: 10px; flex-wrap: wrap; justify-content: center; margin-top: 4px; }
.contact-chip { display: inline-flex; align-items: center; gap: 6px; background: rgba(124,58,237,0.15); border: 1px solid rgba(167,139,250,0.2); color: #c4b5fd; font-size: 12px; font-weight: 600; padding: 5px 14px; border-radius: 20px; }

/* ── Body ── */
.contact-body { padding: 64px 0 100px; }
.contact-body__layout { display: grid; grid-template-columns: 280px 1fr; gap: 56px; align-items: start; }
@media (max-width: 900px) { .contact-body__layout { grid-template-columns: 1fr; } }

/* ── Info Cards ── */
.contact-info { display: flex; flex-direction: column; gap: 16px; }
.contact-info__card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07); border-radius: 14px; padding: 20px; display: flex; gap: 14px; align-items: flex-start; transition: border-color 0.2s; }
.contact-info__card:hover { border-color: rgba(124,58,237,0.4); }
.contact-info__icon { color: #a78bfa; flex-shrink: 0; margin-top: 2px; }
.contact-info__title { font-size: 14px; font-weight: 700; color: #fff; margin: 0 0 4px; }
.contact-info__desc { font-size: 12px; color: rgba(255,255,255,0.45); margin: 0 0 8px; line-height: 1.5; }
.contact-info__link { font-size: 12px; color: #a78bfa; text-decoration: none; font-weight: 600; }
.contact-info__link:hover { text-decoration: underline; }

/* ── Form ── */
.contact-form-wrap { position: relative; }
.contact-form { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px; padding: 36px; display: flex; flex-direction: column; gap: 20px; }
.contact-form__title { font-size: 20px; font-weight: 800; color: #fff; margin: 0 0 4px; }
.contact-form__row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
@media (max-width: 600px) { .contact-form__row { grid-template-columns: 1fr; } }
.contact-form__field { display: flex; flex-direction: column; gap: 6px; }
.contact-form__label { font-size: 12px; font-weight: 700; color: rgba(255,255,255,0.55); display: flex; align-items: center; gap: 6px; letter-spacing: 0.3px; text-transform: uppercase; }
.contact-form__input, .contact-form__textarea, .contact-form__select {
  background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 10px;
  padding: 11px 14px; font-size: 14px; color: #fff; outline: none; font-family: inherit; transition: border-color 0.2s, box-shadow 0.2s; width: 100%;
}
.contact-form__input:focus, .contact-form__textarea:focus, .contact-form__select:focus {
  border-color: #7c3aed; box-shadow: 0 0 0 3px rgba(124,58,237,0.15);
}
.contact-form__input::placeholder, .contact-form__textarea::placeholder { color: rgba(255,255,255,0.2); }
.contact-form__textarea { resize: vertical; min-height: 120px; }
.contact-form__select { appearance: none; cursor: pointer; color: rgba(255,255,255,0.6); padding-right: 36px; }
.contact-form__select-wrap { position: relative; }
.contact-form__chevron { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); color: rgba(255,255,255,0.3); pointer-events: none; }
.contact-form__char { font-size: 11px; color: rgba(255,255,255,0.25); text-align: right; margin-top: -4px; }
.contact-form__field--error .contact-form__input,
.contact-form__field--error .contact-form__textarea,
.contact-form__field--error .contact-form__select { border-color: #ef4444; }
.contact-form__error { font-size: 11px; color: #f87171; min-height: 16px; }
.contact-form__api-error { font-size: 13px; color: #f87171; text-align: center; margin: 0; }

/* ── Button ── */
.contact-btn {
  background: linear-gradient(135deg, #7c3aed, #6366f1); color: #fff; border: none;
  border-radius: 12px; padding: 14px 28px; font-size: 15px; font-weight: 700;
  cursor: pointer; display: inline-flex; align-items: center; justify-content: center;
  gap: 8px; transition: opacity 0.2s, transform 0.15s; font-family: inherit;
}
.contact-btn:hover:not(:disabled) { opacity: 0.9; transform: translateY(-1px); }
.contact-btn:disabled { opacity: 0.5; cursor: not-allowed; }
.contact-btn--outline { background: transparent; border: 1px solid rgba(124,58,237,0.5); color: #a78bfa; margin-top: 16px; }
.contact-btn__spinner { width: 18px; height: 18px; border: 2px solid rgba(255,255,255,0.3); border-top-color: #fff; border-radius: 50%; animation: spin 0.7s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }

/* ── Success ── */
.contact-success { text-align: center; padding: 60px 40px; background: rgba(255,255,255,0.03); border: 1px solid rgba(16,185,129,0.2); border-radius: 20px; }
.contact-success__icon { width: 64px; height: 64px; border-radius: 50%; background: rgba(16,185,129,0.15); display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; }
.contact-success h3 { font-size: 22px; font-weight: 800; color: #fff; margin: 0 0 8px; }
.contact-success p { color: rgba(255,255,255,0.5); font-size: 14px; margin: 0; }

/* ── Transitions ── */
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>
