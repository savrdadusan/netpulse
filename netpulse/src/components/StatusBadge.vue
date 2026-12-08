<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  status: string
}>()

const badgeMeta = computed(() => {
  const s = props.status.toLowerCase()
  if (['online', 'running', 'active', 'ssl'].includes(s)) {
    return { label: props.status.toUpperCase(), variant: 'badge-success' }
  }
  if (['maintenance', 'warning', 'degraded'].includes(s)) {
    return { label: props.status.toUpperCase(), variant: 'badge-warning' }
  }
  if (['offline', 'stopped', 'critical'].includes(s)) {
    return { label: props.status.toUpperCase(), variant: 'badge-danger' }
  }
  return { label: props.status.toUpperCase(), variant: 'badge-info' }
})
</script>

<template>
  <span class="status-badge" :class="badgeMeta.variant">
    <span class="status-dot"></span>
    {{ badgeMeta.label }}
  </span>
</template>
