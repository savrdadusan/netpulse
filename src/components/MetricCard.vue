<script setup lang="ts">
defineProps<{
  title: string
  value: string | number
  subtitle: string
  accent?: 'emerald' | 'sky' | 'amber' | 'rose'
}>()
</script>

<template>
  <article class="metric-card" :class="`accent-${accent || 'sky'}`">
    <div class="metric-title">{{ title }}</div>
    <div class="metric-value">{{ value }}</div>
    <div class="metric-subtitle">{{ subtitle }}</div>
  </article>
</template>
