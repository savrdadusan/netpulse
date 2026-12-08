<script setup lang="ts">
import { computed } from 'vue'
import { useInfrastructureStore } from '@/stores/infrastructure'
import MetricCard from '@/components/MetricCard.vue'
import ResourceBar from '@/components/ResourceBar.vue'
import StatusBadge from '@/components/StatusBadge.vue'
import AlertItem from '@/components/AlertItem.vue'

const store = useInfrastructureStore()

const recentAlerts = computed(() => store.alerts.slice(0, 3))
</script>

<template>
  <section class="page-view">
    <header class="page-header">
      <div>
        <h1>Prehľad infraštruktúry</h1>
        <p class="page-desc">
          Centrálna telemetria homelab klastra, bežiacich kontajnerov a bezpečnostných udalostí.
        </p>
      </div>
      <div class="header-actions">
        <button class="btn btn-primary" @click="store.simulateTelemetryPulse()">
          ↻ Obnoviť telemetriu
        </button>
      </div>
    </header>

    <div class="kpi-grid">
      <MetricCard
        title="Online uzly"
        :value="`${store.onlineNodesCount} / ${store.nodes.length}`"
        subtitle="Fyzické servery a VM"
        accent="emerald"
      />
      <MetricCard
        title="Bežiace služby"
        :value="`${store.runningServicesCount} / ${store.services.length}`"
        subtitle="Aktívne Docker kontajnery"
        accent="sky"
      />
      <MetricCard
        title="Priemerné CPU"
        :value="`${store.averageCpuLoad}%`"
        subtitle="Naprieč aktívnymi uzlami"
        accent="amber"
      />
      <MetricCard
        title="Nepotvrdené alerty"
        :value="store.unacknowledgedAlertsCount"
        :subtitle="`Kritické udalosti: ${store.criticalAlertsCount}`"
        accent="rose"
      />
    </div>

    <div class="dashboard-split">
      <article class="panel-card">
        <div class="panel-header">
          <h2>Využitie zdrojov podľa uzlov</h2>
          <RouterLink to="/nodes" class="text-link">Spravovať uzly →</RouterLink>
        </div>

        <div class="stack-list">
          <div v-for="node in store.nodes" :key="node.id" class="node-mini">
            <div class="node-mini-top">
              <div>
                <strong>{{ node.hostname }}</strong>
                <span class="mono-muted"> ({{ node.ip }})</span>
              </div>
              <StatusBadge :status="node.status" />
            </div>
            <ResourceBar label="CPU" :percentage="node.cpuUsage" />
          </div>
        </div>
      </article>

      <article class="panel-card">
        <div class="panel-header">
          <h2>Najnovšie upozornenia</h2>
          <RouterLink to="/alerts" class="text-link">Všetky alerty →</RouterLink>
        </div>

        <div class="stack-list">
          <AlertItem
            v-for="alert in recentAlerts"
            :key="alert.id"
            :alert="alert"
            @acknowledge="store.acknowledgeAlert"
          />
        </div>
      </article>
    </div>
  </section>
</template>
