<script setup lang="ts">
import { computed } from 'vue'
import type { ServerNode, NodeStatus } from '@/types/infrastructure'
import StatusBadge from './StatusBadge.vue'
import ResourceBar from './ResourceBar.vue'

const props = defineProps<{
  node: ServerNode
  serviceCount: number
}>()

const emit = defineEmits<{
  (e: 'change-status', nodeId: string, status: NodeStatus): void
}>()

const ramPercent = computed(() => {
  if (props.node.ramTotalGb === 0) return 0
  return Math.round((props.node.ramUsedGb / props.node.ramTotalGb) * 100)
})
</script>

<template>
  <article class="panel-card node-card">
    <div class="card-top">
      <div>
        <h3 class="node-hostname">{{ node.hostname }}</h3>
        <span class="mono-muted">{{ node.ip }} · {{ node.role }}</span>
      </div>
      <StatusBadge :status="node.status" />
    </div>

    <div class="node-specs">
      <div><span>OS:</span> <strong>{{ node.os }}</strong></div>
      <div><span>CPU:</span> <strong>{{ node.cpuCores }} vCPU</strong></div>
      <div><span>Uptime:</span> <strong>{{ node.uptime }}</strong></div>
      <div><span>Služby:</span> <strong>{{ serviceCount }} kontajnerov</strong></div>
    </div>

    <div class="node-meters">
      <ResourceBar label="CPU záťaž" :percentage="node.cpuUsage" />
      <ResourceBar
        label="Operačná pamäť"
        :percentage="ramPercent"
        :detail="`${node.ramUsedGb} / ${node.ramTotalGb} GB`"
      />
    </div>

    <div class="card-actions">
      <button
        v-if="node.status !== 'online'"
        class="btn btn-primary btn-sm"
        @click="emit('change-status', node.id, 'online')"
      >
        Spustiť uzol
      </button>
      <button
        v-if="node.status === 'online'"
        class="btn btn-warning btn-sm"
        @click="emit('change-status', node.id, 'maintenance')"
      >
        Údržba
      </button>
      <button
        v-if="node.status !== 'offline'"
        class="btn btn-danger btn-sm"
        @click="emit('change-status', node.id, 'offline')"
      >
        Vypnúť
      </button>
    </div>
  </article>
</template>
