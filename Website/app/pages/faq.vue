<template>
  <div>
    <AppHeader />
    <main>
      <section class="section faq-hero">
        <div class="container">
          <span class="section-label">SUPPORT</span>
          <h1 class="section-title">Frequently Asked Questions</h1>
          <p class="section-subtitle" style="margin: 12px auto 0;">
            Can't find what you're looking for? Reach out from the Contact link below.
          </p>
        </div>
      </section>

      <section class="section faq-list">
        <div class="container faq-list__container">
          <div v-if="pending" class="faq-list__state">Loading…</div>
          <div v-else-if="error" class="faq-list__state">Could not load FAQs right now.</div>
          <div v-else-if="!faqs.length" class="faq-list__state">No FAQs published yet.</div>

          <div v-else class="faq-list__items">
            <FaqAccordionItem
              v-for="faq in faqs"
              :key="faq.id"
              :question="faq.question"
              :answer="faq.answer"
              :open="openId === faq.id"
              @toggle="openId = openId === faq.id ? null : faq.id"
            />
          </div>
        </div>
      </section>
    </main>
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
useHead({ title: 'FAQ — QueueUp' })

const { data: faqs, pending, error } = await useAsyncData('faq-list', () => useApi<any[]>('/faqs'), { default: () => [] })
const openId = ref<number | null>(null)
</script>

<style scoped>
.faq-hero {
  padding-bottom: 0;
  text-align: center;
}

.faq-hero .container {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.faq-list__container {
  max-width: 720px;
}

.faq-list__state {
  text-align: center;
  color: var(--color-text-muted);
  padding: 40px 0;
  font-size: 14px;
}

.faq-list__items {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
</style>
