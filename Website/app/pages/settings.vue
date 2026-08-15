<template>
  <DashboardApp tab="Settings" />
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

import DashboardApp from '~/components/dashboard/DashboardApp.vue'

useHead({
  title: 'Settings — QueueUp',
})
</script>
