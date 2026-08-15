<template>
  <DashboardApp tab="Discover" />
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

import DashboardApp from '~/components/dashboard/DashboardApp.vue'

useHead({
  title: 'Discover — QueueUp',
})
</script>
