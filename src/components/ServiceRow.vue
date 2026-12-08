<script setup lang="ts">
import type { DockerService } from '@/types/infrastructure'
import StatusBadge from './StatusBadge.vue'

defineProps<{
  service: DockerService
  nodeName: string
}>()

const emit = defineEmits<{
  (e: 'toggle', serviceId: string): void
  (e: 'remove', serviceId: string): void
}>()
</script>

<template>
  <tr>
    <td>
      <div class="fw-bold">{{ service.name }}</div>
      <div class="mono-muted small">{{ service.image }}</div>
    </td>
    <td>
      <span class="tag-pill">{{ nodeName }}</span>
    </td>
    <td class="mono-text">{{ service.port }} / {{ service.protocol }}</td>
    <td class="mono-text">{{ service.memoryMb }} MB</td>
    <td>
      <StatusBadge :status="service.status" />
    </td>
    <td class="text-right">
      <div class="row-actions">
        <button
          class="btn btn-sm"
          :class="service.status === 'running' ? 'btn-warning' : 'btn-primary'"
          @click="emit('toggle', service.id)"
        >
          {{ service.status === 'running' ? 'Zastaviť' : 'Spustiť' }}
        </button>
        <button
          class="btn btn-danger btn-sm"
          title="Odstrániť službu"
          @click="emit('remove', service.id)"
        >
          Zmazať
        </button>
      </div>
    </td>
  </tr>
</template>
