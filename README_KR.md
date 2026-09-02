# Blueward Design System (BDS) - 블루어드 디자인 시스템

> **대시보드, 관제 모니터링, SAP Fiori 워크플로우에 최적화된 엔터프라이즈 React UI 컴포넌트 라이브러리**

[![npm version](https://img.shields.io/npm/v/blueward-design-system.svg?color=blue)](https://www.npmjs.com/package/blueward-design-system)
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

* **19종 이상의 엔터프라이즈 컴포넌트:** KPI 메트릭 카드, 스마트 데이터 그리드, SAP 오브젝트 헤더, F4 마스터 검색 헬프, 다차원 필터바, 회계 기간 선택기, 결재 프로세스 타임라인 등.
* **100% TypeScript 지원:** 모든 컴포넌트의 Props 인터페이스가 `.d.ts`로 선언되어 완벽한 IntelliSense 자동완성 지원.
* **Zero-Collision 스타일 오버라이드 (`cn()`):** `clsx` + `tailwind-merge` 기반으로 커스텀 Tailwind 클래스를 충돌 없이 병합.
* **WAI-ARIA 웹 접근성(A11y):** 키보드 탐색, ESC 키 닫기, 스크린 리더 표준 태그 완비.
* **동적 테마 주입 (`BdsThemeProvider`):** CSS 변수를 통한 브랜드 컬러 및 모서리 둥글기 런타임 제어.
* **고대비 가독성 타이포그래피:** Pretendard 및 JetBrains Mono 폰트 기본 최적화.

---

## 3. 설치 방법

```bash
npm install blueward-design-system clsx tailwind-merge
```

또는 Yarn / pnpm:
```bash
yarn add blueward-design-system clsx tailwind-merge
pnpm add blueward-design-system clsx tailwind-merge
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
} from 'blueward-design-system';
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

## 5. 컴포넌트 카탈로그

| 분류 | 컴포넌트 목록 |
| :--- | :--- |
| **대시보드 스위트** | `BdsStatCard`, `BdsProgressBar`, `BdsActivityFeed`, `BdsTabs`, `BdsAvatar`, `BdsAvatarGroup`, `BdsEmptyState` |
| **SAP & ERP** | `BdsObjectHeader`, `BdsDataTable`, `BdsValueHelp`, `BdsFilterBar`, `BdsProcessTimeline`, `BdsMessageStrip` |
| **기본 UI** | `BdsButton`, `BdsBadge`, `BdsCard`, `BdsInput`, `BdsSelect`, `BdsSwitch`, `BdsSlider`, `BdsModal` |
| **엔터프라이즈 & 테마** | `BdsDateRangePicker`, `BdsThemeProvider`, `useBdsTheme`, `cn` |

---

## 6. 라이선스

본 프로젝트는 **MIT License**에 따라 배포됩니다.
Copyright (c) 2026 Blueward. All rights reserved.
