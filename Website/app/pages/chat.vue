<template>
  <DashboardApp tab="Chats" />
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

import DashboardApp from '~/components/dashboard/DashboardApp.vue'

useHead({
  title: 'Chats — QueueUp',
})
</script>
