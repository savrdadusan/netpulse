<script setup lang="ts">
import { ref } from 'vue'
import { useInfrastructureStore } from '@/stores/infrastructure'
import StatusBadge from '@/components/StatusBadge.vue'

const store = useInfrastructureStore()

const domain = ref('')
const targetIp = ref('192.168.10.21')
const targetPort = ref<number>(8080)
const sslEnabled = ref(true)

function handleAddRule() {
  if (!domain.value.trim() || !targetIp.value.trim()) return
  store.addProxyRule({
    domain: domain.value.trim().toLowerCase(),
    targetIp: targetIp.value.trim(),
    targetPort: Number(targetPort.value) || 80,
    sslEnabled: sslEnabled.value,
    enabled: true
  })
  domain.value = ''
}
</script>

<template>
  <section class="page-view">
    <header class="page-header">
      <div>
        <h1>Lokálne DNS a Reverse Proxy</h1>
        <p class="page-desc">
          Smerovanie lokálnych domén (.lab.local) na interné IP adresy a porty služieb.
        </p>
      </div>
    </header>

    <form class="panel-card inline-form" @submit.prevent="handleAddRule">
      <h3>Pridať nový proxy záznam</h3>
      <div class="form-grid">
        <input
          v-model="domain"
          type="text"
          placeholder="Doména (napr. media.lab.local)"
          class="form-control"
          required
        />
        <input
          v-model="targetIp"
          type="text"
          placeholder="Cieľová IP (napr. 192.168.10.21)"
          class="form-control"
          required
        />
        <input
          v-model.number="targetPort"
          type="number"
          min="1"
          max="65535"
          placeholder="Port"
          class="form-control"
          required
        />
        <label class="checkbox-label">
          <input v-model="sslEnabled" type="checkbox" />
          Vynútiť TLS / SSL
        </label>
        <button type="submit" class="btn btn-primary">+ Pridať záznam</button>
      </div>
    </form>

    <div class="panel-card table-wrapper">
      <table class="data-table">
        <thead>
          <tr>
            <th>Lokálna doména</th>
            <th>Cieľový endpoint</th>
            <th>Šifrovanie</th>
            <th>Stav</th>
            <th class="text-right">Ovládanie</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="rule in store.proxyRules" :key="rule.id">
            <td class="fw-bold mono-text">{{ rule.domain }}</td>
            <td class="mono-text">{{ rule.targetIp }}:{{ rule.targetPort }}</td>
            <td>
              <button
                class="btn btn-sm"
                :class="rule.sslEnabled ? 'btn-primary' : 'btn-secondary'"
                @click="store.toggleProxySsl(rule.id)"
              >
                {{ rule.sslEnabled ? 'HTTPS (TLS)' : 'HTTP' }}
              </button>
            </td>
            <td>
              <StatusBadge :status="rule.enabled ? 'active' : 'offline'" />
            </td>
            <td class="text-right">
              <div class="row-actions">
                <button
                  class="btn btn-sm"
                  :class="rule.enabled ? 'btn-warning' : 'btn-primary'"
                  @click="store.toggleProxyRule(rule.id)"
                >
                  {{ rule.enabled ? 'Vypnúť' : 'Zapnúť' }}
                </button>
                <button
                  class="btn btn-danger btn-sm"
                  @click="store.removeProxyRule(rule.id)"
                >
                  Zmazať
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
