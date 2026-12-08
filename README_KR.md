# Blueward Design System (BDS) - 블루어드 디자인 시스템

> **대시보드, 관제 모니터링, SAP Fiori 워크플로우에 최적화된 엔터프라이즈 React UI 컴포넌트 라이브러리**

[![npm version](https://img.shields.io/npm/v/blueward-it-design-system.svg?color=blue)](https://www.npmjs.com/package/blueward-it-design-system)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-100%25-3178C6.svg)](https://www.typescriptlang.org/)
[![React 19 Ready](https://img.shields.io/badge/React-19-61DAFB.svg)](https://react.dev/)

[English Documentation (영문 문서)](https://github.com/JungHyunY/BDS/blob/main/README.md)

---

## 1. 개요

**Blueward Design System (BDS)**은 디지털 전환(DX) 및 엔터프라이즈 관제·ERP 환경에서 요구되는 최고의 개발 생산성과 시각적 완성도를 제공하기 위해 설계된 React 컴포넌트 라이브러리입니다.

* **Blue (Blue Chip Trust):** 100% TypeScript 타입 안정성 및 WAI-ARIA 웹 접근성 준수.
* **-ward (Forward DX Momentum):** 고밀도 대시보드, 실시간 텔레메트리 관제, SAP Fiori 호환 비즈니스 컴포넌트 스위트.

---

## 2. 핵심 기능

* **29종 이상의 엔터프라이즈 컴포넌트:** 반응형 12컬럼 그리드, 실시간 옵저버빌리티 관제 스위트, SAP Clean Core AI 스튜디오(`BdsCodeDiff`, `BdsRcaDrawer`, `BdsAppShell`), KPI 통계 카드, 스마트 데이터 그리드, SAP 오브젝트 헤더, F4 마스터 검색 헬프, 동적 스키마 필터바, 회계 기간 선택기, 결재 프로세스 타임라인 등.
* **BDS v2.0 Clean Core & AI Studio 스위트:** `AgentBlueS` 및 엔터프라이즈 코파일럿을 위한 ABAP 7.40+ 코드 비교기(`BdsCodeDiff`), AI 근본 원인 진단 패널/드로어(`BdsRcaDrawer`), Sapphire Dark 표준 워크스페이스 셸(`BdsAppShell`) 내장.
* **BDS v1.2 반응형 그리드 시스템:** 12컬럼 기준 화면 비율 제어 및 `autoFit` 자동 균등 배치 지원.
* **BDS v1.2 관제 모니터링 스위트:** 펄스 비콘, 원형/선형 리소스 게이지, 노드 헬스 카드, 스트리밍 로그 콘솔, 고시인성 장애 배너.
* **100% TypeScript 지원:** 모든 컴포넌트의 Props 인터페이스가 `.d.ts`로 선언되어 완벽한 IntelliSense 자동완성 지원.
* **Zero-Collision 스타일 오버라이드 (`cn()`):** `clsx` + `tailwind-merge` 기반으로 커스텀 Tailwind 클래스를 충돌 없이 병합.
* **WAI-ARIA 웹 접근성(A11y):** 키보드 탐색, ESC 키 닫기, 스크린 리더 표준 태그 완비.
* **동적 테마 주입 (`BdsThemeProvider`):** CSS 변수를 통한 브랜드 컬러 및 모서리 둥글기 런타임 제어.
* **고대비 가독성 타이포그래피:** Pretendard 및 JetBrains Mono 폰트 기본 최적화.

---

## 3. 설치 방법

```bash
npm install blueward-it-design-system clsx tailwind-merge
```

또는 Yarn / pnpm:
```bash
yarn add blueward-it-design-system clsx tailwind-merge
pnpm add blueward-it-design-system clsx tailwind-merge
```

---

## 4. 빠른 시작 가이드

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
      {/* 1. KPI 통계 카드 */}
      <BdsStatCard
        title="총 로그 수집량"
        value="1,428,900 건"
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

## 5. BDS v1.2 그리드 & 관제 모니터링 컴포넌트

BDS v1.2는 클라우드 관제 대시보드와 엔터프라이즈 인프라 모니터링 화면을 손쉽게 구축할 수 있는 신규 컴포넌트군을 제공합니다.

### 5.1 반응형 12컬럼 그리드 (`BdsGrid`, `BdsGridCol`)

반응형 브레이크포인트(`sm`, `md`, `lg`, `xl`) 및 자동 정렬(`autoFit`)을 지원합니다.

```tsx
import { BdsGrid, BdsGridCol } from 'blueward-it-design-system';

export function MonitoringDashboard() {
  return (
    <BdsGrid cols={12} gap="md" colsSm={1} colsMd={6} colsLg={12}>
      {/* 메인 관제 차트 영역 (8컬럼) */}
      <BdsGridCol span={8} spanSm={12} spanMd={6}>
        <div>메인 지표 및 로그 콘솔</div>
      </BdsGridCol>

      {/* 우측 인프라 상태 패널 (4컬럼) */}
      <BdsGridCol span={4} spanSm={12} spanMd={6}>
        <div>노드 모니터링 카드 목록</div>
      </BdsGridCol>
    </BdsGrid>
  );
}
```

### 5.2 실시간 상태 비콘 (`BdsStatusBeacon`)

시스템 가동 상태를 시각적 펄스 애니메이션과 뱃지/인라인 형태로 표현합니다.

```tsx
import { BdsStatusBeacon } from 'blueward-it-design-system';

// 상태 옵션: 'online' | 'warning' | 'critical' | 'busy' | 'maintenance' | 'offline'
<BdsStatusBeacon status="online" label="SAP Gateway 정상" metric="18ms" pulse />
<BdsStatusBeacon status="critical" variant="dot-only" pulse />
<BdsStatusBeacon status="busy" variant="inline" label="텔레메트리 동기화 중" />
```

### 5.3 리소스 메트릭 게이지 (`BdsMetricGauge`)

임계치(경고/위험) 기반의 색상 변화를 지원하는 원형(Circular) 및 선형(Linear) 게이지입니다.

```tsx
import { BdsMetricGauge } from 'blueward-it-design-system';
import { Cpu } from 'lucide-react';

// 원형 게이지
<BdsMetricGauge
  label="CPU 사용률"
  value={78}
  unit="%"
  thresholds={{ warning: 70, critical: 90 }}
  variant="circular"
  icon={Cpu}
/>

// 선형 게이지
<BdsMetricGauge
  label="메모리 버퍼"
  value={92}
  unit="%"
  thresholds={{ warning: 75, critical: 85 }}
  variant="linear"
  subtext="14.7 GB / 16.0 GB"
/>
```

### 5.4 노드 헬스 모니터 카드 (`BdsNodeMonitorCard`)

마이크로서비스, RFC 게이트웨이, DB 인스턴스의 주요 지표(지연시간, CPU, 메모리)를 집약한 카드입니다.

```tsx
import { BdsNodeMonitorCard } from 'blueward-it-design-system';

<BdsNodeMonitorCard
  nodeId="RFC-GW-01"
  nodeName="SAP S/4HANA 연동 풀"
  status="online"
  latency={18}
  uptime="99.99%"
  cpu={28}
  memory={54}
  throughput="1,450 req/s"
  lastChecked="방금 전"
  onAction={() => alert('상세 진단 실행')}
/>
```

### 5.5 스트리밍 로그 콘솔 (`BdsLogConsole`)

실시간 로그 스트리밍, 로그 레벨 필터링, 키워드 검색, 복사 및 자동 스크롤을 지원합니다.

```tsx
import { BdsLogConsole } from 'blueward-it-design-system';

const sampleLogs = [
  { timestamp: '14:28:01', level: 'INFO', source: 'RFC-Pool', message: 'SAP ERP 세션 정상 연결' },
  { timestamp: '14:28:15', level: 'WARN', source: 'Auth-Service', message: '토큰 재발급 지연 발생' },
  { timestamp: '14:28:30', level: 'ERROR', source: 'Gateway', message: '원격 엔드포인트 응답 없음 (504 Timeout)' },
];

<BdsLogConsole
  title="실시간 시스템 로그"
  logs={sampleLogs}
  maxHeight="320px"
  showSearch
  showLevelFilter
  autoScroll
  onClear={() => console.log('로그 초기화')}
/>
```

### 5.6 긴급 장애/알림 배너 (`BdsIncidentBanner`)

심각도(Critical, Warning, Info, Success)에 따른 즉각적인 대응 액션을 유도하는 알림 배너입니다.

```tsx
import { BdsIncidentBanner } from 'blueward-it-design-system';

<BdsIncidentBanner
  severity="critical"
  title="게이트웨이 지연 임계치 초과"
  message="최근 5분간 평균 응답 지연 시간이 850ms를 초과했습니다."
  timestamp="2분 전"
  actionText="원인 분석"
  onAction={() => window.open('/incident/102', '_blank')}
  onDismiss={() => console.log('닫기')}
/>
```

---

## 6. 컴포넌트 카탈로그

| 분류 | 컴포넌트 목록 |
| :--- | :--- |
| **그리드 시스템 (v1.2)** | `BdsGrid`, `BdsGridCol` |
| **관제 & 모니터링 (v1.2)** | `BdsStatusBeacon`, `BdsMetricGauge`, `BdsNodeMonitorCard`, `BdsLogConsole`, `BdsIncidentBanner` |
| **대시보드 스위트** | `BdsStatCard`, `BdsProgressBar`, `BdsActivityFeed`, `BdsTabs`, `BdsAvatar`, `BdsAvatarGroup`, `BdsEmptyState` |
| **SAP & ERP** | `BdsObjectHeader`, `BdsDataTable`, `BdsValueHelp`, `BdsFilterBar`, `BdsProcessTimeline`, `BdsMessageStrip` |
| **기본 UI** | `BdsButton`, `BdsBadge`, `BdsCard`, `BdsInput`, `BdsSelect`, `BdsSwitch`, `BdsSlider`, `BdsModal` |
| **엔터프라이즈 & 테마** | `BdsDateRangePicker`, `BdsThemeProvider`, `useBdsTheme`, `cn` |

---

## 7. 라이선스

본 프로젝트는 **MIT License**에 따라 배포됩니다.
Copyright (c) 2026 Blueward. All rights reserved.
