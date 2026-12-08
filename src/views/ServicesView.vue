<script setup lang="ts">
import { ref, computed } from 'vue'
import { useInfrastructureStore } from '@/stores/infrastructure'
import ServiceRow from '@/components/ServiceRow.vue'

const store = useInfrastructureStore()

const searchQuery = ref('')
const newName = ref('')
const newImage = ref('')
const newPort = ref<number>(8080)
const newProtocol = ref<'HTTP' | 'HTTPS' | 'TCP' | 'UDP'>('HTTP')
const newNodeId = ref<string>(store.nodes[0]?.id || 'node-1')

const filteredServices = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  if (!q) return store.services
  return store.services.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.image.toLowerCase().includes(q) ||
      String(s.port).includes(q)
  )
})

function resolveNodeName(nodeId: string): string {
  return store.nodes.find((n) => n.id === nodeId)?.hostname || 'unknown'
}

function handleCreateService() {
  if (!newName.value.trim() || !newImage.value.trim()) return
  store.addService({
    name: newName.value.trim(),
    image: newImage.value.trim(),
    nodeId: newNodeId.value,
    port: Number(newPort.value) || 8080,
    protocol: newProtocol.value,
    status: 'running',
    memoryMb: 256,
    autoRestart: true
  })
  newName.value = ''
  newImage.value = ''
  newPort.value = 8080
}
</script>

<template>
  <section class="page-view">
    <header class="page-header">
      <div>
        <h1>Kontajnery a mikroslužby</h1>
        <p class="page-desc">
          Nasadenie, spúšťanie a monitoring Docker kontajnerov naprieč celým homelabom.
        </p>
      </div>
      <input
        v-model="searchQuery"
        type="search"
        placeholder="Hľadať službu, image alebo port..."
        class="form-control search-input"
      />
    </header>

    <form class="panel-card inline-form" @submit.prevent="handleCreateService">
      <h3>Nasadiť novú službu</h3>
      <div class="form-grid">
        <input
          v-model="newName"
          type="text"
          placeholder="Názov (napr. uptime-kuma)"
          class="form-control"
          required
        />
        <input
          v-model="newImage"
          type="text"
          placeholder="Docker image (napr. louislam/uptime-kuma:1)"
          class="form-control"
          required
        />
        <select v-model="newNodeId" class="form-control">
          <option v-for="node in store.nodes" :key="node.id" :value="node.id">
            {{ node.hostname }}
          </option>
        </select>
        <input
          v-model.number="newPort"
          type="number"
          min="1"
          max="65535"
          placeholder="Port"
          class="form-control"
          required
        />
        <select v-model="newProtocol" class="form-control">
          <option value="HTTP">HTTP</option>
          <option value="HTTPS">HTTPS</option>
          <option value="TCP">TCP</option>
          <option value="UDP">UDP</option>
        </select>
        <button type="submit" class="btn btn-primary">+ Nasadiť</button>
      </div>
    </form>

    <div class="panel-card table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>Služba / Image</th>
            <th>Cieľový uzol</th>
            <th>Port / Protokol</th>
            <th>RAM</th>
            <th>Stav</th>
            <th class="text-right">Akcie</th>
          </tr>
        </thead>
        <tbody>
          <ServiceRow
            v-for="srv in filteredServices"
            :key="srv.id"
            :service="srv"
            :node-name="resolveNodeName(srv.nodeId)"
            @toggle="store.toggleServiceStatus"
            @remove="store.removeService"
          />
          <tr v-if="filteredServices.length === 0">
            <td colspan="6" class="empty-cell">
              Nenašli sa žiadne služby zodpovedajúce zadanému filtru.
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
