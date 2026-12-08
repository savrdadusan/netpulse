import type {
  ServerNode,
  DockerService,
  SystemAlert,
  ProxyRule,
  LabConfig
} from '@/types/infrastructure'

export const defaultNodes: ServerNode[] = [
  {
    id: 'node-1',
    hostname: 'pve-core-01',
    ip: '192.168.10.10',
    role: 'Proxmox Hypervisor',
    os: 'Debian 12 (PVE 8.2)',
    cpuCores: 16,
    cpuUsage: 38,
    ramTotalGb: 64,
    ramUsedGb: 41.2,
    uptime: '42d 14h 19m',
    status: 'online'
  },
  {
    id: 'node-2',
    hostname: 'docker-worker-01',
    ip: '192.168.10.21',
    role: 'Container Host',
    os: 'Ubuntu Server 24.04 LTS',
    cpuCores: 8,
    cpuUsage: 64,
    ramTotalGb: 32,
    ramUsedGb: 24.8,
    uptime: '19d 06h 45m',
    status: 'online'
  },
  {
    id: 'node-3',
    hostname: 'truenas-vault',
    ip: '192.168.10.30',
    role: 'ZFS Storage & Backup',
    os: 'TrueNAS SCALE 24.04',
    cpuCores: 6,
    cpuUsage: 18,
    ramTotalGb: 32,
    ramUsedGb: 26.0,
    uptime: '88d 02h 11m',
    status: 'online'
  },
  {
    id: 'node-4',
    hostname: 'sec-sensor-dmz',
    ip: '192.168.50.5',
    role: 'Wazuh / Suricata IDS',
    os: 'Alpine Linux 3.20',
    cpuCores: 4,
    cpuUsage: 0,
    ramTotalGb: 8,
    ramUsedGb: 0,
    uptime: '0d 00h 00m',
    status: 'maintenance'
  }
]

export const defaultServices: DockerService[] = [
  {
    id: 'srv-1',
    name: 'nginx-proxy-manager',
    image: 'jc21/nginx-proxy-manager:latest',
    nodeId: 'node-2',
    port: 443,
    protocol: 'HTTPS',
    status: 'running',
    memoryMb: 340,
    autoRestart: true
  },
  {
    id: 'srv-2',
    name: 'pihole-dns',
    image: 'pihole/pihole:2024.07.0',
    nodeId: 'node-2',
    port: 53,
    protocol: 'UDP',
    status: 'running',
    memoryMb: 185,
    autoRestart: true
  },
  {
    id: 'srv-3',
    name: 'vaultwarden',
    image: 'vaultwarden/server:1.32.0',
    nodeId: 'node-2',
    port: 8443,
    protocol: 'HTTPS',
    status: 'running',
    memoryMb: 120,
    autoRestart: true
  },
  {
    id: 'srv-4',
    name: 'grafana-telemetry',
    image: 'grafana/grafana-oss:11.2',
    nodeId: 'node-1',
    port: 3000,
    protocol: 'HTTP',
    status: 'running',
    memoryMb: 512,
    autoRestart: true
  },
  {
    id: 'srv-5',
    name: 'wazuh-indexer',
    image: 'wazuh/wazuh-indexer:4.9.0',
    nodeId: 'node-4',
    port: 9200,
    protocol: 'HTTPS',
    status: 'stopped',
    memoryMb: 2048,
    autoRestart: false
  }
]

export const defaultAlerts: SystemAlert[] = [
  {
    id: 'al-1',
    timestamp: '2026-12-08 22:41:12',
    source: 'docker-worker-01',
    message: 'Využitie pamäte RAM prekročilo hranicu 75 % (24.8 GB / 32 GB).',
    severity: 'warning',
    acknowledged: false
  },
  {
    id: 'al-2',
    timestamp: '2026-12-08 21:15:04',
    source: 'sec-sensor-dmz',
    message: 'Uzol bol prepnutý do režimu plánovanej údržby (Maintenance Mode).',
    severity: 'info',
    acknowledged: false
  },
  {
    id: 'al-3',
    timestamp: '2026-12-08 19:03:55',
    source: 'nginx-proxy-manager',
    message: 'Detegovaný opakovaný neúspešný pokus o prihlásenie z externej IP na porte 443.',
    severity: 'critical',
    acknowledged: false
  },
  {
    id: 'al-4',
    timestamp: '2026-12-08 14:20:00',
    source: 'truenas-vault',
    message: 'Automatický ZFS scrub poolu tank-01 prebehol úspešne bez chýb.',
    severity: 'info',
    acknowledged: true
  }
]

export const defaultProxyRules: ProxyRule[] = [
  {
    id: 'pr-1',
    domain: 'grafana.lab.local',
    targetIp: '192.168.10.10',
    targetPort: 3000,
    sslEnabled: true,
    enabled: true
  },
  {
    id: 'pr-2',
    domain: 'vault.lab.local',
    targetIp: '192.168.10.21',
    targetPort: 8443,
    sslEnabled: true,
    enabled: true
  },
  {
    id: 'pr-3',
    domain: 'dns.lab.local',
    targetIp: '192.168.10.21',
    targetPort: 80,
    sslEnabled: false,
    enabled: true
  },
  {
    id: 'pr-4',
    domain: 'siem.lab.local',
    targetIp: '192.168.50.5',
    targetPort: 9200,
    sslEnabled: true,
    enabled: false
  }
]

export const defaultConfig: LabConfig = {
  mode: 'simulation',
  apiUrl: 'http://192.168.10.21:8080/api',
  apiToken: '',
  refreshIntervalSec: 15
}
