<template>
  <DashboardApp tab="My profile" />
</template>

<script setup lang="ts">
definePageMeta({ middleware: 'auth' })

import DashboardApp from '~/components/dashboard/DashboardApp.vue'

useHead({
  title: 'My Profile — QueueUp',
})
</script>
