import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import type {
  ServerNode,
  DockerService,
  SystemAlert,
  ProxyRule,
  LabConfig,
  NodeStatus
} from '@/types/infrastructure'
import { storageService } from '@/services/storageService'
import {
  defaultNodes,
  defaultServices,
  defaultAlerts,
  defaultProxyRules,
  defaultConfig
} from '@/services/defaultData'

interface InfraStateSnapshot {
  nodes: ServerNode[]
  services: DockerService[]
  alerts: SystemAlert[]
  proxyRules: ProxyRule[]
  config: LabConfig
}

const cloneDefaults = (): InfraStateSnapshot => ({
  nodes: JSON.parse(JSON.stringify(defaultNodes)),
  services: JSON.parse(JSON.stringify(defaultServices)),
  alerts: JSON.parse(JSON.stringify(defaultAlerts)),
  proxyRules: JSON.parse(JSON.stringify(defaultProxyRules)),
  config: JSON.parse(JSON.stringify(defaultConfig))
})

export const useInfrastructureStore = defineStore('infrastructure', () => {
  const initial = storageService.load<InfraStateSnapshot>(cloneDefaults())

  // Reactive state
  const nodes = ref<ServerNode[]>(initial.nodes)
  const services = ref<DockerService[]>(initial.services)
  const alerts = ref<SystemAlert[]>(initial.alerts)
  const proxyRules = ref<ProxyRule[]>(initial.proxyRules)
  const config = ref<LabConfig>(initial.config)
  const lastSyncError = ref<string | null>(null)

  // Automatic persistence to localStorage on every state mutation
  watch(
    [nodes, services, alerts, proxyRules, config],
    () => {
      storageService.save<InfraStateSnapshot>({
        nodes: nodes.value,
        services: services.value,
        alerts: alerts.value,
        proxyRules: proxyRules.value,
        config: config.value
      })
    },
    { deep: true }
  )

  // Computed KPIs (optimized derived state)
  const onlineNodesCount = computed(() =>
    nodes.value.filter((n) => n.status === 'online').length
  )

  const runningServicesCount = computed(() =>
    services.value.filter((s) => s.status === 'running').length
  )

  const unacknowledgedAlertsCount = computed(() =>
    alerts.value.filter((a) => !a.acknowledged).length
  )

  const criticalAlertsCount = computed(() =>
    alerts.value.filter((a) => !a.acknowledged && a.severity === 'critical').length
  )

  const averageCpuLoad = computed(() => {
    const active = nodes.value.filter((n) => n.status === 'online')
    if (active.length === 0) return 0
    const sum = active.reduce((acc, n) => acc + n.cpuUsage, 0)
    return Math.round(sum / active.length)
  })

  const totalRamStats = computed(() => {
    const active = nodes.value.filter((n) => n.status === 'online')
    const total = active.reduce((acc, n) => acc + n.ramTotalGb, 0)
    const used = active.reduce((acc, n) => acc + n.ramUsedGb, 0)
    const percent = total > 0 ? Math.round((used / total) * 100) : 0
    return {
      used: Number(used.toFixed(1)),
      total,
      percent
    }
  })

  // Actions: Nodes
  function setNodeStatus(nodeId: string, status: NodeStatus) {
    const node = nodes.value.find((n) => n.id === nodeId)
    if (!node) return
    node.status = status
    if (status === 'online') {
      node.cpuUsage = Math.floor(Math.random() * 35) + 15
      node.ramUsedGb = Number((node.ramTotalGb * 0.45).toFixed(1))
      node.uptime = '0d 00h 01m'
    } else {
      node.cpuUsage = 0
      node.ramUsedGb = 0
      node.uptime = '0d 00h 00m'
    }
    addAlert(
      node.hostname,
      `Stav uzla zmenený na: ${status.toUpperCase()}.`,
      status === 'offline' ? 'warning' : 'info'
    )
  }

  function simulateTelemetryPulse() {
    nodes.value.forEach((node) => {
      if (node.status === 'online') {
        const delta = Math.floor(Math.random() * 15) - 7
        node.cpuUsage = Math.min(98, Math.max(5, node.cpuUsage + delta))
        const ramDelta = Number((Math.random() * 1.6 - 0.8).toFixed(1))
        node.ramUsedGb = Number(
          Math.min(node.ramTotalGb - 0.5, Math.max(1.2, node.ramUsedGb + ramDelta)).toFixed(1)
        )
      }
    })
  }

  // Actions: Services
  function toggleServiceStatus(serviceId: string) {
    const srv = services.value.find((s) => s.id === serviceId)
    if (!srv) return
    srv.status = srv.status === 'running' ? 'stopped' : 'running'
  }

  function addService(payload: Omit<DockerService, 'id'>) {
    services.value.unshift({
      ...payload,
      id: `srv-${Date.now()}`
    })
  }

  function removeService(serviceId: string) {
    services.value = services.value.filter((s) => s.id !== serviceId)
  }

  // Actions: Alerts
  function addAlert(source: string, message: string, severity: SystemAlert['severity']) {
    const now = new Date()
    const formatted = now.toISOString().replace('T', ' ').substring(0, 19)
    alerts.value.unshift({
      id: `al-${Date.now()}`,
      timestamp: formatted,
      source,
      message,
      severity,
      acknowledged: false
    })
  }

  function acknowledgeAlert(alertId: string) {
    const alert = alerts.value.find((a) => a.id === alertId)
    if (alert) {
      alert.acknowledged = true
    }
  }

  function acknowledgeAllAlerts() {
    alerts.value.forEach((a) => {
      a.acknowledged = true
    })
  }

  // Actions: Proxy Rules
  function toggleProxyRule(ruleId: string) {
    const rule = proxyRules.value.find((r) => r.id === ruleId)
    if (rule) {
      rule.enabled = !rule.enabled
    }
  }

  function toggleProxySsl(ruleId: string) {
    const rule = proxyRules.value.find((r) => r.id === ruleId)
    if (rule) {
      rule.sslEnabled = !rule.sslEnabled
    }
  }

  function addProxyRule(payload: Omit<ProxyRule, 'id'>) {
    proxyRules.value.unshift({
      ...payload,
      id: `pr-${Date.now()}`
    })
  }

  function removeProxyRule(ruleId: string) {
    proxyRules.value = proxyRules.value.filter((r) => r.id !== ruleId)
  }

  // Live Lab API sync (optional bridge for real homelab)
  async function syncWithLiveLab() {
    if (config.value.mode !== 'live') return
    lastSyncError.value = null
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' }
      if (config.value.apiToken) {
        headers['Authorization'] = `Bearer ${config.value.apiToken}`
      }
      const response = await fetch(`${config.value.apiUrl}/telemetry`, { headers })
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }
      const data = await response.json()
      if (Array.isArray(data.nodes)) nodes.value = data.nodes
      if (Array.isArray(data.services)) services.value = data.services
    } catch (err) {
      lastSyncError.value =
        err instanceof Error ? err.message : 'Nepodarilo sa pripojiť k Homelab API.'
    }
  }

  // Reset & Export/Import
  function resetToDefaults() {
    storageService.clear()
    const fresh = cloneDefaults()
    nodes.value = fresh.nodes
    services.value = fresh.services
    alerts.value = fresh.alerts
    proxyRules.value = fresh.proxyRules
    config.value = fresh.config
    lastSyncError.value = null
  }

  function exportConfiguration(): string {
    return JSON.stringify(
      {
        nodes: nodes.value,
        services: services.value,
        alerts: alerts.value,
        proxyRules: proxyRules.value
      },
      null,
      2
    )
  }

  return {
    nodes,
    services,
    alerts,
    proxyRules,
    config,
    lastSyncError,
    onlineNodesCount,
    runningServicesCount,
    unacknowledgedAlertsCount,
    criticalAlertsCount,
    averageCpuLoad,
    totalRamStats,
    setNodeStatus,
    simulateTelemetryPulse,
    toggleServiceStatus,
    addService,
    removeService,
    addAlert,
    acknowledgeAlert,
    acknowledgeAllAlerts,
    toggleProxyRule,
    toggleProxySsl,
    addProxyRule,
    removeProxyRule,
    syncWithLiveLab,
    resetToDefaults,
    exportConfiguration
  }
})
