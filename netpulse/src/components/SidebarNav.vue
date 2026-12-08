<script setup lang="ts">
import { useInfrastructureStore } from '@/stores/infrastructure'

const store = useInfrastructureStore()

const navItems = [
  { to: '/', label: 'Prehľad klastra', icon: '◈' },
  { to: '/nodes', label: 'Servery a uzly', icon: '▣' },
  { to: '/services', label: 'Kontajnery', icon: '⬡' },
  { to: '/alerts', label: 'Alerty a logy', icon: '⚠' },
  { to: '/network', label: 'DNS a Proxy', icon: '⇄' },
  { to: '/settings', label: 'Nastavenia / API', icon: '⚙' }
]
</script>

<template>
  <aside class="sidebar">
    <div class="brand">
      <div class="brand-logo">NP</div>
      <div>
        <div class="brand-name">NETPULSE</div>
        <div class="brand-sub">HOMELAB COMMAND</div>
      </div>
    </div>

    <nav class="nav-list" aria-label="Hlavná navigácia">
      <RouterLink
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        class="nav-link"
        active-class="active"
      >
        <span class="nav-icon">{{ item.icon }}</span>
        <span>{{ item.label }}</span>
        <span
          v-if="item.to === '/alerts' && store.unacknowledgedAlertsCount > 0"
          class="nav-badge"
        >
          {{ store.unacknowledgedAlertsCount }}
        </span>
      </RouterLink>
    </nav>

    <div class="sidebar-footer">
      <div class="mode-indicator">
        <span
          class="mode-dot"
          :class="store.config.mode === 'live' ? 'live' : 'sim'"
        ></span>
        <span>
          Režim:
          <strong>{{ store.config.mode === 'live' ? 'LIVE LAB' : 'SIMULÁCIA' }}</strong>
        </span>
      </div>
    </div>
  </aside>
</template>
