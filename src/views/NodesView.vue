<script setup lang="ts">
import { ref, computed } from 'vue'
import { useInfrastructureStore } from '@/stores/infrastructure'
import type { NodeStatus } from '@/types/infrastructure'
import NodeCard from '@/components/NodeCard.vue'

const store = useInfrastructureStore()
const statusFilter = ref<'all' | NodeStatus>('all')

const filteredNodes = computed(() => {
  if (statusFilter.value === 'all') return store.nodes
  return store.nodes.filter((n) => n.status === statusFilter.value)
})

function countServicesOnNode(nodeId: string): number {
  return store.services.filter((s) => s.nodeId === nodeId).length
}
</script>

<template>
  <section class="page-view">
    <header class="page-header">
      <div>
        <h1>Servery a výpočtové uzly</h1>
        <p class="page-desc">
          Správa napájania, režimu údržby a hardvérových prostriedkov jednotlivých uzlov.
        </p>
      </div>

      <div class="filter-bar">
        <label for="node-filter" class="sr-only">Filter stavu</label>
        <select id="node-filter" v-model="statusFilter" class="form-control">
          <option value="all">Všetky uzly ({{ store.nodes.length }})</option>
          <option value="online">Online</option>
          <option value="maintenance">V údržbe</option>
          <option value="offline">Offline</option>
        </select>
      </div>
    </header>

    <div class="nodes-grid">
      <NodeCard
        v-for="node in filteredNodes"
        :key="node.id"
        :node="node"
        :service-count="countServicesOnNode(node.id)"
        @change-status="store.setNodeStatus"
      />
    </div>
  </section>
</template>
