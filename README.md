# Blueward Design System (BDS)

> **Enterprise React UI Component Library & Design System tailored for Dashboard, Observability, and SAP Fiori Workflows.**

[![npm version](https://img.shields.io/npm/v/blueward-it-design-system.svg?color=blue)](https://www.npmjs.com/package/blueward-it-design-system)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-100%25-3178C6.svg)](https://www.typescriptlang.org/)
[![React 19 Ready](https://img.shields.io/badge/React-19-61DAFB.svg)](https://react.dev/)

[한국어 문서 (Korean Documentation)](https://github.com/JungHyunY/BDS/blob/main/README_KR.md)

---

## 1. Overview

**Blueward Design System (BDS)** is an enterprise-grade React component library built on:
* **Blue (Blue Chip Trust):** High-reliability, 100% TypeScript typing, and WAI-ARIA accessibility compliance.
* **-ward (Forward DX Momentum):** Modern UI components for High-Density Dashboards, AIOps Observability, and SAP Fiori ERP integrations.

---

## 2. Key Features

* **29+ Enterprise Components:** Responsive 12-Column Grid, Sentinel AIOps Monitoring Suite, AgentBlueS Clean Core AI Studio (`BdsCodeDiff`, `BdsRcaDrawer`, `BdsAppShell`), KPI StatCards, Smart DataGrid, SAP ObjectHeader, F4 Master Search Help, Dynamic FilterBar, DateRangePicker, ProcessTimeline, and Core UI primitives.
* **BDS v2.0 Clean Core & AI Studio Suite:** Built-in ABAP 7.40+ / Code Modernization Diff Viewer (`BdsCodeDiff`), AI Root Cause Analysis Drawer (`BdsRcaDrawer`), and Sapphire Dark Enterprise Workspace Shell (`BdsAppShell`).
* **BDS v1.2 Grid Layout:** 12-column responsive layout engine with auto-fit card deck mode and adaptive breakpoints.
* **BDS v1.2 Observability Suite:** Real-time Status Beacon, Metric Gauges, Node Monitor Cards, Live Log Streaming Console, and Incident Banners.
* **100% TypeScript Support:** Strict `.d.ts` declaration types providing full IntelliSense autocompletion in VS Code.
* **Zero-Collision Style Overrides:** Built-in `cn()` utility (`clsx` + `tailwind-merge`) allowing custom Tailwind overrides without collisions.
* **WAI-ARIA Accessibility (A11y):** Keyboard navigation, ESC key dismiss, and focus trapping.
* **Dynamic ThemeProvider:** CSS Variable-based runtime palette adjustments (`--bds-primary`, `--bds-radius`).
* **High-Legibility Typography:** Pre-tuned Pretendard & JetBrains Mono fonts.
* **Unslop & Craft Verified:** Follows strict 9-pass design standards eliminating AI slop, fake glows, and bloated chrome ([UNSLOP_GUIDE.md](./UNSLOP_GUIDE.md)).

---

## 3. Installation

```bash
npm install blueward-it-design-system clsx tailwind-merge
```

Or using Yarn / pnpm:
```bash
yarn add blueward-it-design-system clsx tailwind-merge
pnpm add blueward-it-design-system clsx tailwind-merge
```

---

## 4. Quick Start

```tsx
import React from 'react';
import {
  BdsStatCard,
  BdsDateRangePicker,
  BdsObjectHeader,
  BdsDataTable,
  BdsThemeProvider
} from 'blueward-it-design-system';
import { Database } from 'lucide-react';

export function App() {
  return (
    <BdsThemeProvider defaultPrimaryColor="#2563EB">
      {/* KPI Stat Card */}
      <BdsStatCard
        title="Total Telemetry Ingest"
        value="1,428,900"
        change="+24.8%"
        changeType="increase"
        icon={Database}
        sparklineData={[30, 45, 50, 70, 65, 85, 90, 110]}
      />
    </BdsThemeProvider>
  );
}
```

---

## 5. BDS v1.2 Grid & Monitoring Suite

BDS v1.2 introduces enterprise 12-column grid layout controls and real-time observability telemetry components.

### 5.1 Responsive 12-Column Grid (`BdsGrid`, `BdsGridCol`)

```tsx
import { BdsGrid, BdsGridCol } from 'blueward-it-design-system';

export function DashboardLayout() {
  return (
    <BdsGrid cols={12} gap="md" colsSm={1} colsMd={6} colsLg={12}>
      <BdsGridCol span={8} spanSm={12} spanMd={6}>
        <div>Main Chart / Log Console (Span 8)</div>
      </BdsGridCol>
      <BdsGridCol span={4} spanSm={12} spanMd={6}>
        <div>Node Health / Side Panel (Span 4)</div>
      </BdsGridCol>
    </BdsGrid>
  );
}
```

### 5.2 Real-time Status Beacon (`BdsStatusBeacon`)

```tsx
import { BdsStatusBeacon } from 'blueward-it-design-system';

// Status: 'online' | 'warning' | 'critical' | 'busy' | 'maintenance' | 'offline'
<BdsStatusBeacon status="online" label="Production Gateway" metric="24ms" pulse />
<BdsStatusBeacon status="critical" variant="dot-only" pulse />
<BdsStatusBeacon status="busy" variant="inline" label="Syncing Telemetry" />
```

### 5.3 Resource Metric Gauge (`BdsMetricGauge`)

```tsx
import { BdsMetricGauge } from 'blueward-it-design-system';
import { Cpu } from 'lucide-react';

// Circular gauge
<BdsMetricGauge
  label="CPU Utilization"
  value={78}
  unit="%"
  thresholds={{ warning: 70, critical: 90 }}
  variant="circular"
  icon={Cpu}
/>

// Linear progress gauge
<BdsMetricGauge
  label="Memory Buffer"
  value={92}
  unit="%"
  thresholds={{ warning: 75, critical: 85 }}
  variant="linear"
  subtext="14.7 GB / 16.0 GB"
/>
```

### 5.4 Node Health Monitor Card (`BdsNodeMonitorCard`)

```tsx
import { BdsNodeMonitorCard } from 'blueward-it-design-system';

<BdsNodeMonitorCard
  nodeId="RFC-GW-01"
  nodeName="SAP S/4HANA Connection Pool"
  status="online"
  latency={18}
  uptime="99.99%"
  cpu={24}
  memory={52}
  throughput="1,450 req/s"
  lastChecked="Just now"
  onAction={() => alert('Diagnostics triggered')}
/>
```

### 5.5 Streaming Log Console (`BdsLogConsole`)

```tsx
import { BdsLogConsole } from 'blueward-it-design-system';

const sampleLogs = [
  { timestamp: '14:28:01', level: 'INFO', source: 'RFC-Pool', message: 'Connection established to SAP ERP' },
  { timestamp: '14:28:15', level: 'WARN', source: 'Auth-Service', message: 'Token refresh retry attempt 1/3' },
  { timestamp: '14:28:30', level: 'ERROR', source: 'Gateway', message: 'Timeout contacting remote endpoint (504)' },
];

<BdsLogConsole
  title="Real-time Service Logs"
  logs={sampleLogs}
  maxHeight="320px"
  showSearch
  showLevelFilter
  autoScroll
  onClear={() => console.log('Logs cleared')}
/>
```

### 5.6 Incident Alert Banner (`BdsIncidentBanner`)

```tsx
import { BdsIncidentBanner } from 'blueward-it-design-system';

<BdsIncidentBanner
  severity="critical"
  title="High Latency Detected on Gateway"
  message="Average response time exceeded 850ms over the last 5 minutes."
  timestamp="2m ago"
  actionText="Investigate"
  onAction={() => window.open('/diagnostics', '_blank')}
  onDismiss={() => console.log('Dismissed')}
/>
```

---

## 6. Component Index

| Category | Components |
| :--- | :--- |
| **Grid System (v1.2)** | `BdsGrid`, `BdsGridCol` |
| **Monitoring & AIOps (v1.2)** | `BdsStatusBeacon`, `BdsMetricGauge`, `BdsNodeMonitorCard`, `BdsLogConsole`, `BdsIncidentBanner` |
| **Dashboard Suite** | `BdsStatCard`, `BdsProgressBar`, `BdsActivityFeed`, `BdsTabs`, `BdsAvatar`, `BdsAvatarGroup`, `BdsEmptyState` |
| **SAP & ERP** | `BdsObjectHeader`, `BdsDataTable`, `BdsValueHelp`, `BdsFilterBar`, `BdsProcessTimeline`, `BdsMessageStrip` |
| **Core UI** | `BdsButton`, `BdsBadge`, `BdsCard`, `BdsInput`, `BdsSelect`, `BdsSwitch`, `BdsSlider`, `BdsModal` |
| **Enterprise & Theme** | `BdsDateRangePicker`, `BdsThemeProvider`, `useBdsTheme`, `cn` |

---

## 7. License

Distributed under the **MIT License**.
Copyright (c) 2026 Blueward. All rights reserved.
