<script setup lang="ts">
import { ref, computed } from 'vue'
import { useInfrastructureStore } from '@/stores/infrastructure'
import type { AlertSeverity } from '@/types/infrastructure'
import AlertItem from '@/components/AlertItem.vue'

const store = useInfrastructureStore()
const severityFilter = ref<'all' | AlertSeverity>('all')
const onlyUnacknowledged = ref(false)

const filteredAlerts = computed(() => {
  return store.alerts.filter((alert) => {
    if (severityFilter.value !== 'all' && alert.severity !== severityFilter.value) {
      return false
    }
    if (onlyUnacknowledged.value && alert.acknowledged) {
      return false
    }
    return true
  })
})
</script>

<template>
  <section class="page-view">
    <header class="page-header">
      <div>
        <h1>Monitoring a systémové alerty</h1>
        <p class="page-desc">
          Audit udalostí, bezpečnostných varovaní a systémových hlásení.
        </p>
      </div>
      <button
        v-if="store.unacknowledgedAlertsCount > 0"
        class="btn btn-primary"
        @click="store.acknowledgeAllAlerts()"
      >
        ✓ Potvrdiť všetky ({{ store.unacknowledgedAlertsCount }})
      </button>
    </header>

    <div class="panel-card filter-toolbar">
      <div class="filter-group">
        <label for="sev-select">Závažnosť:</label>
        <select id="sev-select" v-model="severityFilter" class="form-control">
          <option value="all">Všetky úrovne</option>
          <option value="critical">Critical</option>
          <option value="warning">Warning</option>
          <option value="info">Info</option>
        </select>
      </div>

      <label class="checkbox-label">
        <input v-model="onlyUnacknowledged" type="checkbox" />
        Zobraziť iba nepotvrdené alerty
      </label>
    </div>

    <div class="stack-list">
      <AlertItem
        v-for="alert in filteredAlerts"
        :key="alert.id"
        :alert="alert"
        @acknowledge="store.acknowledgeAlert"
      />
      <div v-if="filteredAlerts.length === 0" class="panel-card empty-cell">
        Žiadne upozornenia pre zvolený filter.
      </div>
    </div>
  </section>
</template>
