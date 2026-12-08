<script setup lang="ts">
import { ref } from 'vue'
import { useInfrastructureStore } from '@/stores/infrastructure'

const store = useInfrastructureStore()
const exportedJson = ref('')
const feedbackMsg = ref('')

function handleExport() {
  exportedJson.value = store.exportConfiguration()
  feedbackMsg.value = 'Konfigurácia bola vyexportovaná do JSON formátu.'
}

function handleReset() {
  store.resetToDefaults()
  exportedJson.value = ''
  feedbackMsg.value = 'Všetky dáta boli obnovené do predvoleného demo stavu.'
}
</script>

<template>
  <section class="page-view">
    <header class="page-header">
      <div>
        <h1>Nastavenia a Homelab API konektor</h1>
        <p class="page-desc">
          Konfigurácia zdroja dát (lokálna simulácia vs. reálny homelab backend) a správa úložiska.
        </p>
      </div>
    </header>

    <div class="dashboard-split">
      <article class="panel-card">
        <h2>Zdroj telemetrických dát</h2>
        <div class="form-stack">
          <div class="form-field">
            <label for="mode-select">Prevádzkový režim</label>
            <select id="mode-select" v-model="store.config.mode" class="form-control">
              <option value="simulation">Simulation Mode (LocalStorage Demo)</option>
              <option value="live">Live Homelab API (REST Endpoint)</option>
            </select>
          </div>

          <div class="form-field">
            <label for="api-url">Homelab API URL</label>
            <input
              id="api-url"
              v-model="store.config.apiUrl"
              type="url"
              class="form-control"
              :disabled="store.config.mode === 'simulation'"
            />
          </div>

          <div class="form-field">
            <label for="api-token">Bearer API Token</label>
            <input
              id="api-token"
              v-model="store.config.apiToken"
              type="password"
              placeholder="Zadaj tajný kľúč pre lab API..."
              class="form-control"
              :disabled="store.config.mode === 'simulation'"
            />
          </div>

          <div v-if="store.config.mode === 'live'" class="card-actions">
            <button class="btn btn-primary" @click="store.syncWithLiveLab()">
              Otestovať spojenie s labom
            </button>
          </div>

          <p v-if="store.lastSyncError" class="error-banner">
            Chyba spojenia: {{ store.lastSyncError }}
          </p>
        </div>
      </article>

      <article class="panel-card">
        <h2>Perzistencia a záloha dát</h2>
        <p class="page-desc">
          Všetky zmeny vykonané v aplikácii sa automaticky ukladajú do prehliadača (LocalStorage).
        </p>

        <div class="card-actions">
          <button class="btn btn-primary" @click="handleExport">
            Exportovať stav (JSON)
          </button>
          <button class="btn btn-danger" @click="handleReset">
            Resetovať predvolené dáta
          </button>
        </div>

        <p v-if="feedbackMsg" class="success-banner">{{ feedbackMsg }}</p>

        <textarea
          v-if="exportedJson"
          :value="exportedJson"
          rows="10"
          readonly
          class="form-control code-area"
        ></textarea>
      </article>
    </div>
  </section>
</template>
