export const BDS_CATALOG = {
  version: "2.0.0",
  packageName: "blueward-design-system",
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
    radius: "10px"
  },
  components: {
    BdsStatCard: {
      category: "Dashboard Suite",
      description: "KPI 메트릭 카드. 숫자 지표, 전일 대비 증감률 칩(+24.8%), 아이콘, 미니 스파크라인 바 차트, 진행률 바를 내장합니다.",
      props: {
        title: { type: "string", required: true, desc: "카드 상단 제목 (예: 총 수집 로그)" },
        value: { type: "string | number", required: true, desc: "메인 지표 값 (예: 1,428,900)" },
        change: { type: "string", desc: "증감률 텍스트 (예: +24.8%)" },
        changeType: { type: "'increase' | 'decrease' | 'neutral'", default: "'neutral'" },
        changePeriod: { type: "string", desc: "비교 기간 설명 (예: vs 전일 대비)" },
        icon: { type: "React.ComponentType", desc: "Lucide 아이콘 컴포넌트 (예: Database, DollarSign, Cpu)" },
        iconColor: { type: "'blue' | 'emerald' | 'amber' | 'purple' | 'rose'", default: "'blue'" },
        sparklineData: { type: "number[]", desc: "미니 꺾은선 차트 데이터 배열 (예: [30, 45, 50, 70, 65, 85, 90, 110])" },
        progress: { type: "number", desc: "0~100 사이의 진행률 게이지" }
      },
      example: `<BdsStatCard
  title="총 로그 수집량"
  value="1,428,900"
  change="+24.8%"
  changeType="increase"
  changePeriod="vs 전일 대비"
  icon={Database}
  iconColor="blue"
  sparklineData={[30, 45, 50, 70, 65, 85, 90, 110]}
/>`
    },
    BdsDateRangePicker: {
      category: "Enterprise Suite",
      description: "회계 및 AIOps 관제 기간 선택기. 오늘, 어제, 최근 7일, 당월(Month to Date), 3분기(Q3), 연간 누적(YTD) 프리셋을 지원합니다.",
      props: {
        startDate: { type: "string", desc: "시작일 (YYYY-MM-DD)" },
        endDate: { type: "string", desc: "종료일 (YYYY-MM-DD)" },
        onChange: { type: "(startDate: string, endDate: string) => void", desc: "기간 변경 콜백" }
      },
      example: `<BdsDateRangePicker
  startDate="2026-09-01"
  endDate="2026-09-30"
  onChange={(start, end) => console.log('Selected range:', start, end)}
/>`
    },
    BdsActivityFeed: {
      category: "Dashboard Suite",
      description: "실시간 시스템 활동 및 AI 감사 로그 피드. 타임스탬프와 이벤트 상태 도트(Success, Info, Warning, Error)를 표시합니다.",
      props: {
        title: { type: "string", desc: "피드 상단 제목" },
        items: {
          type: "Array<{ id: number|string, user: string, action: string, time: string, type?: 'success'|'info'|'warning'|'error' }>",
          required: true
        }
      },
      example: `<BdsActivityFeed
  title="실시간 시스템 감사 로그"
  items={[
    { id: 1, user: 'SAP 배치 엔진', action: '4,200건 전표 정합성 대사 완료', time: '방금 전', type: 'success' },
    { id: 2, user: 'AI 센티넬', action: 'GPU 클러스터 Node-04 이상 징후 자동 완화', time: '12분 전', type: 'info' }
  ]}
/>`
    },
    BdsProgressBar: {
      category: "Dashboard Suite",
      description: "다단계 진행률 게이지. primary, success, warning, danger, gradient 5가지 상태 변형을 지원합니다.",
      props: {
        value: { type: "number", required: true, desc: "현재 값 (0~100)" },
        label: { type: "string", desc: "진행률 상단 라벨" },
        variant: { type: "'primary' | 'success' | 'warning' | 'danger' | 'gradient'", default: "'primary'" },
        size: { type: "'sm' | 'md' | 'lg'", default: "'md'" }
      },
      example: `<BdsProgressBar label="ERP 트랜잭션 동기화" value={92} variant="gradient" />`
    },
    BdsDataTable: {
      category: "SAP & ERP Suite",
      description: "엔터프라이즈 스마트 데이터 표. 컬럼별 정렬(Sorting), 체크박스 다중 선택, 페이징을 지원합니다.",
      props: {
        columns: { type: "Array<{ key: string, title: string, sortable?: boolean, width?: string, align?: 'left'|'center'|'right' }>", required: true },
        data: { type: "Record<string, any>[]", required: true },
        selectable: { type: "boolean", default: "false" },
        onSelectRow: { type: "(selectedIds: string[]) => void" }
      },
      example: `<BdsDataTable
  columns={[
    { key: 'id', title: '전표 번호', sortable: true, width: '130px' },
    { key: 'name', title: '품목 내역', sortable: true },
    { key: 'amount', title: '공급가액', sortable: true, align: 'right' },
    { key: 'status', title: '상태', sortable: true }
  ]}
  data={[
    { id: 'DOC-1001', name: '리튬 배터리 원자재', amount: '₩ 14,800,000', status: '승인완료' },
    { id: 'DOC-1002', name: '고출력 AC 서보 모터', amount: '₩ 8,900,000', status: '승인완료' }
  ]}
  selectable={true}
/>`
    },
    BdsObjectHeader: {
      category: "SAP & ERP Suite",
      description: "SAP Fiori 3.0 비즈니스 문서 종합 헤더. 전표 번호, 결재 상태, 마스터 속성, 핵심 KPI 지표를 요약합니다.",
      props: {
        title: { type: "string", required: true },
        subtitle: { type: "string" },
        status: { type: "{ label: string, variant: 'success' | 'warning' | 'error' | 'info' }" },
        attributes: { type: "Array<{ label: string, value: string }>" },
        kpis: { type: "Array<{ label: string, value: string, change?: string, isPositive?: boolean, subtext?: string }>" },
        actions: { type: "React.ReactNode" }
      },
      example: `<BdsObjectHeader
  title="PO-2026-SAP-8892"
  subtitle="차세대 AI 인프라 공급 계약서"
  status={{ label: '승인 완료', variant: 'success' }}
  attributes={[
    { label: '협력업체', value: '블루어드 테크놀로지' },
    { label: '작성자', value: '김지수 수석' }
  ]}
  kpis={[
    { label: '총 계약 금액', value: '₩ 142,500,000', change: '+18.4%', isPositive: true }
  ]}
/>`
    },
    BdsValueHelp: {
      category: "SAP & ERP Suite",
      description: "SAP F4 마스터 검색 헬프 팝업 입력창. 대용량 G/L 계정, 코스트 센터, 거래처를 실시간 모달 검색하여 선택합니다.",
      props: {
        label: { type: "string" },
        value: { type: "string" },
        onChange: { type: "(code: string, item: any) => void" }
      },
      example: `<BdsValueHelp
  label="G/L 계정 코드 (F4 Search)"
  value="5000200"
  onChange={(code) => setAccount(code)}
/>`
    },
    BdsModal: {
      category: "Core UI",
      description: "WAI-ARIA 규격 모달 다이얼로그. ESC 키 닫기 리스너와 포커스 트래핑이 내장되어 있습니다.",
      props: {
        isOpen: { type: "boolean", required: true },
        onClose: { type: "() => void", required: true },
        title: { type: "string" },
        children: { type: "React.ReactNode" },
        footer: { type: "React.ReactNode" }
      },
      example: `<BdsModal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="알림 다이얼로그"
  footer={<BdsButton onClick={() => setIsOpen(false)}>확인</BdsButton>}
>
  <p>작업이 성공적으로 완료되었습니다.</p>
</BdsModal>`
    },
    BdsButton: {
      category: "Core UI",
      description: "기본 액션 버튼. primary(#0066FF), electric(#00C2FF), secondary, outline, ghost, danger, pill, marker 스타일과 로딩 상태를 지원합니다.",
      props: {
        variant: { type: "'primary' | 'electric' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'pill' | 'marker'", default: "'primary'" },
        size: { type: "'sm' | 'md' | 'lg'", default: "'md'" },
        loading: { type: "boolean" }
      },
      example: `<BdsButton variant="primary" size="md">저장하기</BdsButton>`
    },
    BdsCodeDiff: {
      category: "Clean Core & AI Suite",
      description: "SAP Clean Core 및 ABAP 7.40+ 코드 현대화 비교 뷰어. 레거시 CBO 코드(AS-IS)와 Clean ABAP 코드(TO-BE)를 Split/Unified 모드로 비교하고 AST 등가성 검증 배지를 표시합니다.",
      props: {
        title: { type: "string" },
        language: { type: "string" },
        equivalenceScore: { type: "string" },
        legacyLines: { type: "Array<{ line: number, type: 'context'|'removed', code: string }>" },
        modernLines: { type: "Array<{ line: number, type: 'context'|'added', code: string }>" },
        defaultView: { type: "'split' | 'unified'", default: "'split'" },
        onApply: { type: "() => void" }
      },
      example: `<BdsCodeDiff title="ZMM_PO_CONFIRM · Clean ABAP 7.40+" equivalenceScore="100% AST Verified" />`
    },
    BdsRcaDrawer: {
      category: "Clean Core & AI Suite",
      description: "AI 근본 원인 진단(Root Cause Analysis) 카드 및 슬라이드오버 드로어. SAP BAPI/CBO 타임아웃 또는 인프라 장애의 인과관계 추적 체인과 원클릭 스튜디오 전이를 지원합니다.",
      props: {
        mode: { type: "'inline' | 'drawer'", default: "'inline'" },
        isOpen: { type: "boolean", default: "true" },
        incidentId: { type: "string" },
        title: { type: "string" },
        targetObject: { type: "string" },
        confidence: { type: "number" },
        evidenceChain: { type: "Array<{ step: string, layer: string, detail: string, status: 'critical'|'warning'|'resolved' }>" },
        onPrimaryAction: { type: "() => void" }
      },
      example: `<BdsRcaDrawer mode="inline" incidentId="RCA-2026-SAP-089" confidence={98.4} />`
    },
    BdsAppShell: {
      category: "Clean Core & AI Suite",
      description: "Blueward 엔터프라이즈 표준 워크스페이스 셸. Sapphire Dark(#0B132B) 좌측 내비게이션 사이드바, 실시간 상태 비콘, 커맨드 헤더(Ctrl+K)를 제공합니다.",
      props: {
        appName: { type: "string" },
        environment: { type: "string" },
        systemStatus: { type: "'online' | 'warning' | 'critical'" },
        activeNavId: { type: "string" },
        onNavChange: { type: "(id: string) => void" }
      },
      example: `<BdsAppShell appName="BLUEWARD ENTERPRISE" environment="PRD-S4HANA-01"><YourContent /></BdsAppShell>`
    }
  },
  templates: {
    aiops_observability: `import React, { useState } from 'react';
import {
  BdsStatCard,
  BdsDateRangePicker,
  BdsProgressBar,
  BdsActivityFeed,
  BdsDataTable,
  BdsThemeProvider
} from 'blueward-design-system';
import { Database, DollarSign, Cpu, Zap } from 'lucide-react';

export function AIOpsDashboard() {
  const [dateRange, setDateRange] = useState(['2026-09-01', '2026-09-30']);

  return (
    <BdsThemeProvider defaultPrimaryColor="#0066FF">
      <div className="p-8 space-y-6 min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
        {/* Top Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h1 className="text-xl font-extrabold tracking-tight">전사 AIOps 실시간 관제 센터</h1>
            <p className="text-xs text-slate-500">실시간 텔레메트리 및 이상 징후 자동 탐지</p>
          </div>
          <BdsDateRangePicker
            startDate={dateRange[0]}
            endDate={dateRange[1]}
            onChange={(s, e) => setDateRange([s, e])}
          />
        </div>

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-4 gap-4">
          <BdsStatCard
            title="총 로그 수집량"
            value="1,428,900 건"
            change="+24.8%"
            changeType="increase"
            icon={Database}
            iconColor="blue"
            sparklineData={[30, 45, 50, 70, 65, 85, 90, 110]}
          />
          <BdsStatCard
            title="월간 클라우드 매출"
            value="₩ 842.5M"
            change="+12.4%"
            changeType="increase"
            icon={DollarSign}
            iconColor="emerald"
            progress={84}
          />
          <BdsStatCard
            title="GPU 클러스터 점유율"
            value="94.2%"
            change="-2.1%"
            changeType="decrease"
            icon={Cpu}
            iconColor="purple"
            sparklineData={[90, 92, 95, 93, 96, 94, 95, 94]}
          />
          <BdsStatCard
            title="장애 인시던트"
            value="0 건"
            change="0%"
            changeType="neutral"
            icon={Zap}
            iconColor="rose"
            progress={0}
          />
        </div>

        {/* Real-time Activity Feed & Resource Progress */}
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-7">
            <BdsActivityFeed
              title="실시간 시스템 감사 및 AI 조치 로그"
              items={[
                { id: 1, user: 'SAP 배치 엔진', action: '4,200건 전표 정합성 대사 완료', time: '방금 전', type: 'success' },
                { id: 2, user: 'AI 센티넬', action: 'Node-04 메모리 부하 자동 정상화', time: '12분 전', type: 'info' }
              ]}
            />
          </div>
          <div className="col-span-5 p-6 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 space-y-4">
            <h3 className="text-xs font-bold uppercase text-slate-400">시스템 자원 현황</h3>
            <BdsProgressBar label="ERP 트랜잭션 동기화율" value={92} variant="gradient" />
            <BdsProgressBar label="스토리지 가용 용량" value={68} variant="primary" />
          </div>
        </div>
      </div>
    </BdsThemeProvider>
  );
}`
  }
};
