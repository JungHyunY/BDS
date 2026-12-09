/**
 * Blueward Design System (BDS v2.1) - Component & Token Catalog (Astryx-Ready)
 */
export const BDS_CATALOG = {
  version: "2.2.0",
  packageName: "blueward-it-design-system",
  tokens: {
    colors: {
      primary: { hex: "#0066FF", name: "Blueward Core Blue", tailwind: "bg-[#0066FF] / bg-bds-primary" },
      electric: { hex: "#00C2FF", name: "Forward Electric Cyan", tailwind: "bg-[#00C2FF] / text-[#00C2FF]" },
      sapphireDark: { hex: "#0B132B", name: "Deep Sapphire Surface", tailwind: "dark:bg-[#0B132B]" },
      sapphireBorder: { hex: "#1C284E", name: "Sapphire Hairline Border", tailwind: "dark:border-[#1C284E]" },
      canvasDark: { hex: "#060B18", name: "Void Sapphire Canvas", tailwind: "dark:bg-[#060B18]" },
      markerOrange: { hex: "#FF6F1E", name: "Tactile Marker Orange", tailwind: "bg-[#FF6F1E]" },
      lightSurface: { hex: "#FFFFFF", name: "Pure White Card", tailwind: "bg-white" }
    },
    typography: {
      sans: '"Pretendard Variable", "Pretendard", -apple-system, BlinkMacSystemFont, sans-serif',
      mono: '"JetBrains Mono", Consolas, monospace'
    },
    radius: "10px",
    themes: ["sapphireOps", "sentinelCyber", "sapHorizon", "darkVoid"]
  },
  components: {
    // 0. Core Atomic Primitives (v2.2)
    BdsToastProvider: {
      category: "Core Atomic Primitives",
      description: "전역 알림 토스트 프로바이더 & useBdsToast 훅 (info, success, warning, error). 자동 닫힘 및 수동 해제 지원.",
      props: {
        maxToasts: { type: "number", default: "5", desc: "동시 표시 최대 토스트 수" },
        position: { type: "'top-right' | 'top-center' | 'bottom-left' | 'bottom-right'", default: "'bottom-right'" }
      },
      example: `const { toast } = useBdsToast();\ntoast({ title: '저장 완료', description: '설정이 반영되었습니다.', variant: 'success' });`
    },
    BdsTooltip: {
      category: "Core Atomic Primitives",
      description: "호버/포커스 기반 경량 툴팁 (top, bottom, left, right).",
      props: {
        content: { type: "React.ReactNode", required: true },
        placement: { type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'" }
      },
      example: `<BdsTooltip content="단축키: Ctrl+S"><BdsButton>저장</BdsButton></BdsTooltip>`
    },
    BdsDropdownMenu: {
      category: "Core Atomic Primitives",
      description: "외부 클릭 및 ESC 닫기를 지원하는 접근성 드롭다운 액션 메뉴.",
      props: {
        trigger: { type: "React.ReactNode", required: true },
        items: { type: "Array<{ label, icon?, shortcut?, danger?, divider?, onClick? }>", required: true },
        align: { type: "'left' | 'right'", default: "'right'" }
      },
      example: `<BdsDropdownMenu trigger={<BdsButton>더보기</BdsButton>} items={[{ label: '복제', onClick: fn }, { divider: true }, { label: '삭제', danger: true, onClick: del }]} />`
    },
    BdsCheckbox: {
      category: "Core Atomic Primitives",
      description: "indeterminate(부분 선택)와 라벨/설명을 지원하는 엔터프라이즈 체크박스.",
      props: {
        checked: { type: "boolean", default: "false" },
        indeterminate: { type: "boolean", default: "false" },
        onChange: { type: "(checked: boolean) => void" },
        label: { type: "string" }
      },
      example: `<BdsCheckbox checked={checked} onChange={setChecked} label="전체 선택" />`
    },
    BdsPagination: {
      category: "Core Atomic Primitives",
      description: "생략 부호(…)와 총 건수 표시를 지원하는 컴팩트 테이블 페이지네이션.",
      props: {
        page: { type: "number", required: true },
        totalPages: { type: "number", required: true },
        totalItems: { type: "number" },
        onPageChange: { type: "(page: number) => void", required: true }
      },
      example: `<BdsPagination page={page} totalPages={12} totalItems={240} onPageChange={setPage} />`
    },
    // 1. Astryx Workspace & Observability Primitives
    BdsSplitPane: {
      category: "Workspace & Observability",
      description: "SOC 관제 다중 분할 뷰어 (Astryx Primitive). 패킷 덤프 vs 디코더, SAP 페이로드 vs Clean Core 코드 비교를 위한 드래그 리사이즈 및 패널 접기 지원.",
      props: {
        direction: { type: "'horizontal' | 'vertical'", default: "'horizontal'", desc: "분할 방향" },
        initialSplit: { type: "number", default: "50", desc: "초기 분할 비율 (0~100)" },
        minSize: { type: "number", default: "15", desc: "최소 패널 비율 (%)" },
        leftPane: { type: "React.ReactNode", required: true, desc: "좌측(또는 상단) 패널 컨텐츠" },
        rightPane: { type: "React.ReactNode", required: true, desc: "우측(또는 하단) 패널 컨텐츠" },
        className: { type: "string", desc: "추가 컨테이너 클래스" }
      },
      example: `<BdsSplitPane
  direction="horizontal"
  initialSplit={60}
  leftPane={<BdsLogConsole title="Syslog / PCAP Stream" />}
  rightPane={<BdsCodeDiff title="Clean Core AST Inspector" />}
/>`
    },
    BdsRadarSkeleton: {
      category: "Workspace & Observability",
      description: "레이더 스캔라인 빔 애니메이션 스켈레톤 (Astryx Primitive). 고밀도 텔레메트리 로딩 및 SOC 관제 화면의 감속 로더.",
      props: {
        width: { type: "string | number", default: "'100%'", desc: "너비" },
        height: { type: "string | number", default: "'120px'", desc: "높이" },
        variant: { type: "'radar' | 'pulse' | 'subtle'", default: "'radar'", desc: "애니메이션 스타일" },
        className: { type: "string", desc: "추가 클래스" }
      },
      example: `<BdsRadarSkeleton width="100%" height="240px" variant="radar" />`
    },
    BdsTelemetryTable: {
      category: "Workspace & Observability",
      description: "고밀도 실시간 텔레메트리 테이블 (Astryx Primitive). 0.5s 상태 다이오드, 초당 수십 건 실시간 패킷 정렬, 검색 및 긴급 필터 지원.",
      props: {
        columns: { type: "Array<{ key: string, title: string, sortable?: boolean, width?: string, align?: 'left'|'center'|'right' }>", required: true },
        data: { type: "Array<Record<string, any>>", required: true },
        showDiodes: { type: "boolean", default: "true", desc: "상태 다이오드 LED 점등" },
        onRowClick: { type: "(row: any) => void", desc: "행 클릭 콜백" }
      },
      example: `<BdsTelemetryTable
  columns={[
    { key: 'ip', title: 'Source IP', sortable: true },
    { key: 'status', title: 'Threat Level' },
    { key: 'latency', title: 'Latency', align: 'right' }
  ]}
  data={[
    { id: 1, ip: '192.168.1.104', status: 'CRITICAL', latency: '1.2ms' },
    { id: 2, ip: '10.0.4.12', status: 'NOMINAL', latency: '0.4ms' }
  ]}
  showDiodes={true}
/>`
    },
    BdsSlideOverDrawer: {
      category: "Workspace & Observability",
      description: "엔터프라이즈 하이덴시티 슬라이드오버 드로어 (Astryx Primitive). 위협 엔티티 상세, SAP 전표 드릴다운, WAI-ARIA 포커스 트래핑 내장.",
      props: {
        isOpen: { type: "boolean", required: true, desc: "드로어 표시 여부" },
        onClose: { type: "() => void", required: true, desc: "닫기 핸들러" },
        title: { type: "string", required: true, desc: "드로어 상단 제목" },
        width: { type: "string", default: "'480px'", desc: "드로어 너비" },
        children: { type: "React.ReactNode", required: true, desc: "본문 내용" },
        footer: { type: "React.ReactNode", desc: "하단 액션 영역" }
      },
      example: `<BdsSlideOverDrawer
  isOpen={isDrawerOpen}
  onClose={() => setDrawerOpen(false)}
  title="인시던트 RCA 상세 분석"
  width="540px"
>
  <p>상세 텔레메트리 정보...</p>
</BdsSlideOverDrawer>`
    },

    // 2. Clean Core & AI Suite
    BdsCodeDiff: {
      category: "Clean Core & AI Suite",
      description: "SAP Clean Core 및 ABAP 7.40+ 코드 현대화 비교 뷰어. 레거시 CBO 코드와 Clean ABAP 코드를 비교하고 AST 등가성 검증 배지 표시.",
      props: {
        title: { type: "string" },
        language: { type: "string" },
        equivalenceScore: { type: "string" },
        defaultView: { type: "'split' | 'unified'", default: "'split'" }
      },
      example: `<BdsCodeDiff title="ZMM_PO_CONFIRM · Clean ABAP 7.40+" equivalenceScore="100% AST Verified" />`
    },
    BdsRcaDrawer: {
      category: "Clean Core & AI Suite",
      description: "AI 근본 원인 진단(Root Cause Analysis) 카드 및 슬라이드오버 드로어. SAP BAPI/CBO 타임아웃 인과관계 추적 체인 제공.",
      props: {
        mode: { type: "'inline' | 'drawer'", default: "'inline'" },
        isOpen: { type: "boolean", default: "true" },
        incidentId: { type: "string" },
        title: { type: "string" },
        confidence: { type: "number" }
      },
      example: `<BdsRcaDrawer mode="inline" incidentId="RCA-2026-SAP-089" confidence={98.4} />`
    },
    BdsAppShell: {
      category: "Clean Core & AI Suite",
      description: "Blueward 엔터프라이즈 표준 워크스페이스 셸. Sapphire Dark(#0B132B) 사이드바, 실시간 상태 비콘, 커맨드 헤더 제공.",
      props: {
        appName: { type: "string" },
        environment: { type: "string" },
        systemStatus: { type: "'online' | 'warning' | 'critical'" }
      },
      example: `<BdsAppShell appName="BLUEWARD ENTERPRISE" environment="PRD-S4HANA-01"><YourContent /></BdsAppShell>`
    },

    // 3. Observability & Monitoring Suite
    BdsStatusBeacon: {
      category: "Observability & Monitoring",
      description: "실시간 노드 및 인프라 상태 비콘 (Live Status Pulse Diode). online, degraded, offline, standby 모드 지원.",
      props: {
        status: { type: "'online' | 'degraded' | 'offline' | 'standby'", default: "'online'" },
        label: { type: "string" },
        pulse: { type: "boolean", default: "true" }
      },
      example: `<BdsStatusBeacon status="online" label="S/4HANA App Server 01" pulse={true} />`
    },
    BdsMetricGauge: {
      category: "Observability & Monitoring",
      description: "CPU/메모리/네트워크 부하 게이지. 임계치 초과 시 경고 앰버/크림슨 색상 자동 전환.",
      props: {
        title: { type: "string", required: true },
        value: { type: "number", required: true },
        unit: { type: "string", default: "'%'" },
        thresholds: { type: "{ warning: number, critical: number }" }
      },
      example: `<BdsMetricGauge title="SAP RFC Queue Load" value={78} unit="%" />`
    },
    BdsNodeMonitorCard: {
      category: "Observability & Monitoring",
      description: "서버/컨테이너 노드 상태 종합 카드. 코어 사용률, 네트워크 I/O, 활성 프로세스 지표 탑재.",
      props: {
        nodeName: { type: "string", required: true },
        ip: { type: "string" },
        cpu: { type: "number" },
        mem: { type: "number" }
      },
      example: `<BdsNodeMonitorCard nodeName="node-gpu-cluster-04" ip="10.20.1.44" cpu={68} mem={82} />`
    },
    BdsLogConsole: {
      category: "Observability & Monitoring",
      description: "고속 실시간 터미널/로그 스트림 콘솔. JetBrains Mono 폰트, 자동 스크롤, 로그 레벨 필터링 지원.",
      props: {
        title: { type: "string" },
        logs: { type: "Array<{ timestamp: string, level: 'INFO'|'WARN'|'ERROR'|'DEBUG', message: string }>" },
        autoScroll: { type: "boolean", default: "true" }
      },
      example: `<BdsLogConsole title="실시간 침해 감지 Syslog" logs={syslogData} />`
    },
    BdsIncidentBanner: {
      category: "Observability & Monitoring",
      description: "최상단 침해 경보/인시던트 긴급 배너. Critical, Warning, Info 레벨 지원.",
      props: {
        level: { type: "'critical' | 'warning' | 'info'", default: "'critical'" },
        message: { type: "string", required: true },
        incidentId: { type: "string" },
        onDismiss: { type: "() => void" }
      },
      example: `<BdsIncidentBanner level="critical" message="DDoS 의심 비정상 트래픽 급증 감지" incidentId="INC-8891" />`
    },

    // 4. Core UI & Enterprise Suite
    BdsButton: {
      category: "Core UI",
      description: "기본 액션 버튼. primary(#0066FF), electric(#00C2FF), secondary, outline, ghost, danger, pill, marker 변형.",
      props: {
        variant: { type: "'primary' | 'electric' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'pill' | 'marker'", default: "'primary'" },
        size: { type: "'sm' | 'md' | 'lg'", default: "'md'" },
        loading: { type: "boolean" }
      },
      example: `<BdsButton variant="primary">저장하기</BdsButton>`
    },
    BdsBadge: {
      category: "Core UI",
      description: "상태 배지. success, warning, danger, info, neutral, sapphire, electric 변형 및 다이오드 점등 지원.",
      props: {
        variant: { type: "'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'sapphire' | 'electric'", default: "'neutral'" },
        showDiode: { type: "boolean", default: "false" }
      },
      example: `<BdsBadge variant="success" showDiode={true}>정상 가동</BdsBadge>`
    },
    BdsCard: {
      category: "Core UI",
      description: "엔터프라이즈 컨테이너 카드. Sapphire Dark 표면(#0B132B)과 섬세한 경계선(#1C284E) 지원.",
      props: {
        title: { type: "string" },
        subtitle: { type: "string" },
        children: { type: "React.ReactNode" }
      },
      example: `<BdsCard title="서버 정보">시스템 정상</BdsCard>`
    },
    BdsDataTable: {
      category: "SAP & ERP Suite",
      description: "엔터프라이즈 데이터 표. 정렬, 체크박스 선택, 페이징 지원.",
      props: {
        columns: { type: "Array<any>", required: true },
        data: { type: "Array<any>", required: true },
        selectable: { type: "boolean" }
      },
      example: `<BdsDataTable columns={cols} data={rows} />`
    },
    BdsCrudTable: {
      category: "SAP & ERP Suite",
      description: "생성/수정/삭제 액션 툴바가 내장된 완전 관리형 CRUD 테이블.",
      props: {
        columns: { type: "Array<any>", required: true },
        data: { type: "Array<any>", required: true },
        onAdd: { type: "() => void" },
        onEdit: { type: "(row: any) => void" },
        onDelete: { type: "(id: any) => void" }
      },
      example: `<BdsCrudTable columns={cols} data={rows} onAdd={() => {}} />`
    },
    BdsProcessTimeline: {
      category: "SAP & ERP Suite",
      description: "SAP 전표 결재 및 프로세스 진행 타임라인.",
      props: {
        steps: { type: "Array<{ title: string, description: string, status: 'completed'|'current'|'pending'|'error', date?: string }>" }
      },
      example: `<BdsProcessTimeline steps={steps} />`
    },
    BdsObjectHeader: {
      category: "SAP & ERP Suite",
      description: "SAP Fiori 3.0 비즈니스 문서 헤더. 전표 번호, 결재 상태, KPI 지표 요약.",
      props: {
        title: { type: "string", required: true },
        status: { type: "any" },
        attributes: { type: "Array<any>" },
        kpis: { type: "Array<any>" }
      },
      example: `<BdsObjectHeader title="PO-2026-SAP-8892" />`
    },
    BdsValueHelp: {
      category: "SAP & ERP Suite",
      description: "SAP F4 마스터 검색 헬프 팝업 입력창.",
      props: {
        label: { type: "string" },
        value: { type: "string" },
        onChange: { type: "(val: string) => void" }
      },
      example: `<BdsValueHelp label="G/L 계정" value="5000200" onChange={val => {}} />`
    },
    BdsFilterBar: {
      category: "SAP & ERP Suite",
      description: "다중 조건 검색 필터바. 검색어 입력, 날짜, 드롭다운 조합 필터.",
      props: {
        onSearch: { type: "(filters: any) => void" },
        onReset: { type: "() => void" }
      },
      example: `<BdsFilterBar onSearch={filters => console.log(filters)} />`
    },
    BdsStatCard: {
      category: "Dashboard Suite",
      description: "KPI 메트릭 카드. 숫자 지표, 전일 대비 증감률 칩, 아이콘, 미니 스파크라인 내장.",
      props: {
        title: { type: "string", required: true },
        value: { type: "string | number", required: true },
        change: { type: "string" },
        changeType: { type: "'increase' | 'decrease' | 'neutral'" }
      },
      example: `<BdsStatCard title="수집 로그" value="1,428,900" change="+24.8%" changeType="increase" />`
    },
    BdsModal: {
      category: "Core UI",
      description: "WAI-ARIA 규격 모달 다이얼로그. 포커스 트래핑 내장.",
      props: {
        isOpen: { type: "boolean", required: true },
        onClose: { type: "() => void", required: true },
        title: { type: "string" }
      },
      example: `<BdsModal isOpen={open} onClose={() => setOpen(false)} title="모달">내용</BdsModal>`
    },
    BdsInput: {
      category: "Core UI",
      description: "엔터프라이즈 텍스트 입력창. 사파이어 다크 포커스 링 지원.",
      props: {
        label: { type: "string" },
        placeholder: { type: "string" },
        value: { type: "string" },
        onChange: { type: "any" }
      },
      example: `<BdsInput label="서버 명칭" placeholder="node-01" />`
    },
    BdsSelect: {
      category: "Core UI",
      description: "엔터프라이즈 드롭다운 선택기.",
      props: {
        options: { type: "Array<{ label: string, value: any }>" },
        value: { type: "any" },
        onChange: { type: "any" }
      },
      example: `<BdsSelect options={[{ label: 'PRD', value: 'prd' }]} />`
    },
    BdsSwitch: {
      category: "Core UI",
      description: "토글 스위치 컴포넌트.",
      props: {
        checked: { type: "boolean" },
        onChange: { type: "(checked: boolean) => void" }
      },
      example: `<BdsSwitch checked={true} onChange={c => {}} />`
    },
    BdsSlider: {
      category: "Core UI",
      description: "수치 조절 슬라이더.",
      props: {
        value: { type: "number" },
        min: { type: "number" },
        max: { type: "number" },
        onChange: { type: "(val: number) => void" }
      },
      example: `<BdsSlider value={50} min={0} max={100} onChange={() => {}} />`
    },
    BdsTabs: {
      category: "Core UI",
      description: "탭 내비게이션.",
      props: {
        tabs: { type: "Array<{ id: string, label: string }>" },
        activeTab: { type: "string" },
        onChange: { type: "(id: string) => void" }
      },
      example: `<BdsTabs tabs={[{ id: '1', label: '개요' }]} activeTab="1" onChange={() => {}} />`
    },
    BdsEmptyState: {
      category: "Core UI",
      description: "데이터 없음 빈 화면 안내 컴포넌트.",
      props: {
        title: { type: "string" },
        description: { type: "string" }
      },
      example: `<BdsEmptyState title="인시던트 없음" description="현재 탐지된 위협이 없습니다." />`
    },
    BdsGrid: {
      category: "Layout System",
      description: "12컬럼 반응형 그리드 컨테이너.",
      props: {
        children: { type: "React.ReactNode" },
        cols: { type: "number", default: "12" }
      },
      example: `<BdsGrid cols={12}><BdsGridCol span={6}>A</BdsGridCol></BdsGrid>`
    }
  },
  templates: {
    aiops_observability: `import React, { useState } from 'react';
import {
  BdsStatCard,
  BdsDateRangePicker,
  BdsProgressBar,
  BdsTelemetryTable,
  BdsSplitPane,
  BdsLogConsole,
  BdsStatusBeacon
} from 'blueward-it-design-system';
import { Database, ShieldAlert, Cpu, Zap } from 'lucide-react';

export function SentinelObservabilityDashboard() {
  const [dateRange, setDateRange] = useState(['2026-11-17', '2026-11-17']);

  return (
    <div className="p-6 space-y-6 min-h-screen bg-[#060B18] text-slate-100 font-sans">
      <div className="flex items-center justify-between pb-4 border-b border-[#1C284E]">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold tracking-tight text-white">BLUEWARD SENTINEL AIOps HQ</h1>
            <BdsStatusBeacon status="online" label="SOC LIVE" pulse={true} />
          </div>
          <p className="text-xs text-slate-400 mt-1">실시간 보안 위협 탐지 및 Clean Core 관제</p>
        </div>
        <BdsDateRangePicker
          startDate={dateRange[0]}
          endDate={dateRange[1]}
          onChange={(s, e) => setDateRange([s, e])}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <BdsStatCard title="수집 위협 텔레메트리" value="4,829,120" change="+14.2%" changeType="increase" icon={Database} iconColor="blue" />
        <BdsStatCard title="차단된 이상 공격" value="1,248" change="-8.4%" changeType="decrease" icon={ShieldAlert} iconColor="rose" />
        <BdsStatCard title="GPU 엔진 부하" value="64.2%" change="+2.1%" changeType="increase" icon={Cpu} iconColor="amber" />
        <BdsStatCard title="평균 완화 응답 속도" value="0.48s" change="-32ms" changeType="decrease" icon={Zap} iconColor="emerald" />
      </div>

      <BdsSplitPane
        direction="horizontal"
        initialSplit={65}
        leftPane={
          <BdsTelemetryTable
            columns={[
              { key: 'ip', title: 'Target Host / IP', sortable: true },
              { key: 'threat', title: 'Threat Vector' },
              { key: 'mitigation', title: 'Mitigation Status' },
              { key: 'latency', title: 'Response', align: 'right' }
            ]}
            data={[
              { id: 1, ip: '10.200.4.19 (S/4HANA-PRD)', threat: 'RFC Buffer Overflow Attempt', mitigation: 'BLOCKED', latency: '0.2ms' },
              { id: 2, ip: '172.16.8.91 (BTP-GATEWAY)', threat: 'JWT Spoofing Probe', mitigation: 'QUARANTINED', latency: '1.4ms' }
            ]}
          />
        }
        rightPane={
          <BdsLogConsole
            title="Sentinel Syslog Stream"
            logs={[
              { timestamp: '13:21:04', level: 'INFO', message: 'S/4HANA RFC Gateway healthcheck 200 OK' },
              { timestamp: '13:21:42', level: 'WARN', message: 'High connection attempts on port 3300' }
            ]}
          />
        }
      />
    </div>
  );
}`,
    clean_core_studio: `import React from 'react';
import { BdsAppShell, BdsCodeDiff, BdsRcaDrawer, BdsStatusBeacon } from 'blueward-it-design-system';

export function CleanCoreStudio() {
  return (
    <BdsAppShell appName="BLUEWARD CLEAN CORE STUDIO" environment="S/4HANA 2023 FPS02" systemStatus="online">
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">CBO Modernization & AST Equivalence Review</h2>
          <BdsStatusBeacon status="online" label="100% AST Verified" />
        </div>
        <BdsCodeDiff
          title="ZMM_INVOICE_POST · Legacy CBO vs Modern Clean ABAP"
          equivalenceScore="100% Equivalence"
        />
        <BdsRcaDrawer
          mode="inline"
          incidentId="SAP-RCA-2026-904"
          confidence={99.2}
          title="RFC Destination Timeout Root Cause Analysis"
        />
      </div>
    </BdsAppShell>
  );
}`
  }
};
