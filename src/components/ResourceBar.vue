<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
  label: string
  percentage: number
  detail?: string
}>()

const clamped = computed(() => Math.min(100, Math.max(0, props.percentage)))

const fillClass = computed(() => {
  if (clamped.value >= 80) return 'fill-danger'
  if (clamped.value >= 60) return 'fill-warning'
  return 'fill-success'
})
</script>

<template>
  <div class="resource-bar">
    <div class="resource-header">
      <span class="resource-label">{{ label }}</span>
      <span class="resource-value">
        {{ detail ? `${detail} (${clamped}%)` : `${clamped}%` }}
      </span>
    </div>
    <div class="progress-track">
      <div
        class="progress-fill"
        :class="fillClass"
        :style="{ width: `${clamped}%` }"
      ></div>
    </div>
  </div>
</template>
