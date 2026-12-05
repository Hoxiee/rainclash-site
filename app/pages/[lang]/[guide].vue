<script setup lang="ts">
import type { DiscoveryKey } from '~~/shared/site/discovery'
const route = useRoute()
const guide = computed(() => String(route.params.guide).replace(/\.html$/, '') as DiscoveryKey)
</script>

<template>
  <DiscoveryPage :key="guide" :page="guide" />
</template>
