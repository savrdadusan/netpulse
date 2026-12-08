<script setup lang="ts">
import SidebarNav from '@/components/SidebarNav.vue'
</script>

<template>
  <div class="app-shell">
    <SidebarNav />
    <main class="main-content">
      <RouterView />
    </main>
  </div>
</template>
