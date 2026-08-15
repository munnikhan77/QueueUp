<template>
  <DashboardApp tab="Home" />
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

import DashboardApp from '~/components/dashboard/DashboardApp.vue'

useHead({
  title: 'Dashboard — QueueUp',
})
</script>
