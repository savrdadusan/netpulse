# NETPULSE — Homelab & Infrastructure Command Center

Semestrálny projekt z predmetu **Frontendové technológie**. Webová aplikácia vytvorená vo **Vue.js 3 (Composition API)** a **TypeScripte**, ktorá slúži ako centrálny prehľad a manažér serverovej infraštruktúry, Docker kontajnerov, systémových alertov a reverzných proxy pravidiel.

## Splnené požiadavky a technológie
- **Vue.js 3 (`<script setup>` Composition API)** + **TypeScript**
- **Vue Router (`createWebHashHistory`)**: 6 plnohodnotných podstránok + chybová stránka 404
- **Pinia**: Centralizovaný state management (`src/stores/infrastructure.ts`) s `computed` metrikami a automatickou perzistenciou do `localStorage`
- **7 znovupoužiteľných komponentov** (`StatusBadge`, `ResourceBar`, `MetricCard`, `NodeCard`, `ServiceRow`, `AlertItem`, `SidebarNav`) s korektným využitím `props`, `emit` a `v-model`
- **SOLID architektúra**: Oddelenie dátových typov (`src/types`), úložiska (`src/services`), aplikačného stavu (`src/stores`) a prezentačných komponentov (`src/components`)
- **CI/CD GitHub Actions**: Automatický type-check, build a nasadenie na **GitHub Pages**

## Lokálne spustenie

```bash
npm install
npm run dev
```

Kontrola TypeScript typov a produkčný build:

```bash
npm run build
```
