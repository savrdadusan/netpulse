export type NodeStatus = 'online' | 'offline' | 'maintenance'
export type ServiceStatus = 'running' | 'stopped' | 'degraded'
export type AlertSeverity = 'info' | 'warning' | 'critical'
export type DataMode = 'simulation' | 'live'

export interface ServerNode {
  id: string
  hostname: string
  ip: string
  role: string
  os: string
  cpuCores: number
  cpuUsage: number
  ramTotalGb: number
  ramUsedGb: number
  uptime: string
  status: NodeStatus
}

export interface DockerService {
  id: string
  name: string
  image: string
  nodeId: string
  port: number
  protocol: 'HTTP' | 'HTTPS' | 'TCP' | 'UDP'
  status: ServiceStatus
  memoryMb: number
  autoRestart: boolean
}

export interface SystemAlert {
  id: string
  timestamp: string
  source: string
  message: string
  severity: AlertSeverity
  acknowledged: boolean
}

export interface ProxyRule {
  id: string
  domain: string
  targetIp: string
  targetPort: number
  sslEnabled: boolean
  enabled: boolean
}

export interface LabConfig {
  mode: DataMode
  apiUrl: string
  apiToken: string
  refreshIntervalSec: number
}
