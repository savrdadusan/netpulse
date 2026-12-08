<script setup lang="ts">
import type { SystemAlert } from '@/types/infrastructure'
import StatusBadge from './StatusBadge.vue'

defineProps<{
  alert: SystemAlert
}>()

const emit = defineEmits<{
  (e: 'acknowledge', alertId: string): void
}>()
</script>

<template>
  <article
    class="alert-item"
    :class="{ 'alert-acknowledged': alert.acknowledged }"
  >
    <div class="alert-main">
      <div class="alert-meta">
        <StatusBadge :status="alert.severity" />
        <span class="tag-pill">{{ alert.source }}</span>
        <span class="mono-muted small">{{ alert.timestamp }}</span>
      </div>
      <p class="alert-message">{{ alert.message }}</p>
    </div>

    <div class="alert-action">
      <button
        v-if="!alert.acknowledged"
        class="btn btn-primary btn-sm"
        @click="emit('acknowledge', alert.id)"
      >
        Potvrdiť (Ack)
      </button>
      <span v-else class="ack-label">✓ Potvrdené</span>
    </div>
  </article>
</template>
