import React, { useState } from 'react';
import {
  Shield,
  Terminal,
  Activity,
  Cpu,
  Layers,
  Database,
  Sun,
  Moon,
  Search,
  Sparkles,
  CheckCircle2,
  Download,
  RefreshCw,
  Copy,
  Check,
  Code2,
  Palette,
  Sliders,
  Server,
  Zap,
  FileText,
  ArrowUpRight
} from 'lucide-react';

import {
  BdsButton,
  BdsCard,
  BdsBadge,
  BdsInput,
  BdsSelect,
  BdsSwitch,
  BdsSlider,
  BdsModal,
  BdsObjectHeader,
  BdsDataTable,
  BdsProcessTimeline,
  BdsFilterBar,
  BdsValueHelp,
  BdsMessageStrip,
  BdsStatCard,
  BdsProgressBar,
  BdsActivityFeed,
  BdsTabs,
  BdsAvatar,
  BdsAvatarGroup,
  BdsEmptyState,
  BdsDateRangePicker,
  BdsGrid,
  BdsGridCol,
  BdsStatusBeacon,
  BdsMetricGauge,
  BdsNodeMonitorCard,
  BdsLogConsole,
  BdsIncidentBanner,
  BdsCodeDiff,
  BdsRcaDrawer,
  BdsAppShell,
  // Astryx Workspace & Observability Primitives
  BdsSplitPane,
  BdsRadarSkeleton,
  BdsTelemetryTable,
  BdsSlideOverDrawer
} from './components';
import { applyTheme, getActiveTheme } from './tokens/bdsThemeEngine';

const BRAND_SWATCHES = [
  {
    id: 'core-blue',
    name: 'Blueward Core Blue',
    token: 'bds.primary / --bds-primary',
    hex: '#0066FF',
    contrast: '8.6:1 (AAA)',
    role: 'Primary Enterprise Action, Active State, Brand Signature',
    bgClass: 'bg-[#0066FF] text-white'
  },
  {
    id: 'electric-cyan',
    name: 'Forward Electric Cyan',
    token: 'bds.electric / --bds-electric',
    hex: '#00C2FF',
    contrast: '11.4:1 on Sapphire',
    role: 'AI Telemetry Highlight, Clean Core Signal, Forward Momentum',
    bgClass: 'bg-[#00C2FF] text-[#060B18]'
  },
  {
    id: 'sapphire-950',
    name: 'Void Sapphire Canvas',
    token: 'bds.sapphire.950',
    hex: '#060B18',
    contrast: '18.8:1 (AAA)',
    role: 'Dark Mode Root Canvas, Log Console Background',
    bgClass: 'bg-[#060B18] text-white border border-[#1C284E]'
  },
  {
    id: 'sapphire-900',
    name: 'Deep Sapphire Surface',
    token: 'bds.sapphire.900',
    hex: '#0B132B',
    contrast: '16.9:1 (AAA)',
    role: 'Primary Dark Card Surface, AppShell Navigation Sidebar',
    bgClass: 'bg-[#0B132B] text-white border border-[#1C284E]'
  },
  {
    id: 'sapphire-800',
    name: 'Sapphire Hairline',
    token: 'bds.sapphire.800',
    hex: '#1C284E',
    contrast: 'Structural 1px',
    role: 'Architectural Card Border, Table Divider, Grid Hairline',
    bgClass: 'bg-[#1C284E] text-slate-100'
  },
  {
    id: 'editorial-marker',
    name: 'Tactile Marker Orange',
    token: 'bds.editorial.marker',
    hex: '#FF6F1E',
    contrast: '7.4:1 (AA+)',
    role: 'Editorial Callout, Critical Refactor Marker, High-Priority Action',
    bgClass: 'bg-[#FF6F1E] text-white'
  }
];

const INITIAL_SAP_DATA = [
  { id: 'DOC-2026-1001', companyCode: '1000', docType: 'KR', name: 'NVIDIA H200 GPU Cluster Node #01~#04', glAccount: '0050002000', amount: '₩ 148,000,000', date: '2026-09-01', status: '승인완료' },
  { id: 'DOC-2026-1002', companyCode: '1000', docType: 'SA', name: 'SAP S/4HANA Private Cloud RFC Gateway License', glAccount: '0040001100', amount: '₩ 42,500,000', date: '2026-09-02', status: '승인완료' },
  { id: 'DOC-2026-1003', companyCode: '1000', docType: 'KR', name: 'AgentBlueS Deterministic AST Engine Server', glAccount: '0050002000', amount: '₩ 28,900,000', date: '2026-09-02', status: '결재대기' },
  { id: 'DOC-2026-1004', companyCode: '2000', docType: 'KZ', name: 'Sentinel Telemetry Storage Expansion (NVMe)', glAccount: '0062004500', amount: '₩ 19,200,000', date: '2026-09-03', status: '승인완료' },
  { id: 'DOC-2026-1005', companyCode: '2000', docType: 'KR', name: 'Legacy R/3 Unverified External Connector', glAccount: '0021001050', amount: '₩ 6,400,000', date: '2026-09-03', status: '반려' },
  { id: 'DOC-2026-1006', companyCode: '1000', docType: 'SA', name: 'Multi-Region Disaster Recovery Failover Test', glAccount: '0050002000', amount: '₩ 12,000,000', date: '2026-09-04', status: '승인완료' }
];

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeDomain, setActiveDomain] = useState('foundation');
  const [copiedHex, setCopiedHex] = useState(null);

  // Core UI Interactive States
  const [modalOpen, setModalOpen] = useState(false);
  const [rcaDrawerOpen, setRcaDrawerOpen] = useState(false);
  const [switchAutoHeal, setSwitchAutoHeal] = useState(true);
  const [switchCleanCore, setSwitchCleanCore] = useState(true);
  const [sliderThreshold, setSliderThreshold] = useState(85);
  const [selectedRegion, setSelectedRegion] = useState('kr-central-1');
  const [innerTab, setInnerTab] = useState('overview');

  // SAP Fiori Interactive States
  const [glCode, setGlCode] = useState('0050002000');
  const [dateRange, setDateRange] = useState(['2026-09-01', '2026-09-30']);
  const [sapRows, setSapRows] = useState(INITIAL_SAP_DATA);
  const [stripVisible, setStripVisible] = useState(true);

  // AppShell Preview State
  const [shellNav, setShellNav] = useState('clean-studio');
  const [patchApplied, setPatchApplied] = useState(false);

  // Astryx Workspace Primitives Interactive States
  const [astryxDrawerOpen, setAstryxDrawerOpen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState('sapphireOps');

  const handleCopyHex = (hex) => {
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(hex);
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  const handleFilterSearch = (filters) => {
    const filtered = INITIAL_SAP_DATA.filter((row) => {
      const matchCo = !filters.companyCode || row.companyCode.includes(filters.companyCode);
      const matchType = !filters.documentType || filters.documentType === 'ALL' || row.docType === filters.documentType;
      const matchGl = !filters.glAccount || row.glAccount.includes(filters.glAccount);
      return matchCo && matchType && matchGl;
    });
    setSapRows(filtered);
  };

  const handleFilterReset = () => {
    setSapRows(INITIAL_SAP_DATA);
  };

  const sapColumns = [
    { key: 'id', label: 'Document No (전표번호)', sortable: true, mono: true, width: '150px' },
    { key: 'companyCode', label: 'CoCode', sortable: true, mono: true, width: '85px' },
    { key: 'docType', label: 'Type', sortable: true, mono: true, width: '75px' },
    { key: 'name', label: 'Line Item Text (적요)', sortable: true },
    { key: 'glAccount', label: 'G/L Account', sortable: true, mono: true, width: '120px' },
    { key: 'amount', label: 'Amount (공급가액)', sortable: true, align: 'right', width: '140px' },
    { key: 'status', label: 'Posting Status', sortable: true, width: '110px' }
  ];

  const domainTabs = [
    { id: 'foundation', label: '01. Brand & Tokens', count: '6' },
    { id: 'core', label: '02. Core UI Suite', count: '11' },
    { id: 'sap-fiori', label: '03. SAP S/4HANA Fiori', count: '7' },
    { id: 'observability', label: '04. Sentinel AIOps', count: '8' },
    { id: 'clean-core', label: '05. Clean Core AI Studio', count: '3' },
    { id: 'astryx', label: '06. Workspace & Observability', count: '4' }
  ];

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#060B18] text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200">
        {/* Top Global Header */}
        <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-[#1C284E] bg-white/95 dark:bg-[#0B132B]/95 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 sm:py-0 sm:h-16 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-[10px] bg-[#0066FF] flex items-center justify-center text-white shadow-sm border border-[#0052CC] shrink-0">
                <Shield className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                  <span className="font-extrabold tracking-tight text-xs sm:text-sm text-slate-900 dark:text-white truncate">
                    BLUEWARD DESIGN SYSTEM
                  </span>
                  <BdsBadge variant="brand" dot>v2.2.0</BdsBadge>
                  <span className="hidden sm:inline-flex"><BdsBadge variant="forward">38 Components [Astryx-Ready]</BdsBadge></span>
                </div>
                <p className="hidden md:block text-[11px] font-mono text-slate-500 dark:text-slate-400">
                  Blue Chip Enterprise Reliability + Forward AI Velocity · AgentBlueS &amp; Sentinel Standard
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <span className="hidden md:inline-flex"><BdsStatusBeacon status="online" label="MCP Server Ready" metric="34 Specs" size="sm" /></span>
              <button
                type="button"
                onClick={() => setDarkMode(!darkMode)}
                className="px-2.5 sm:px-3 py-1.5 rounded-[10px] border border-slate-200 dark:border-[#1C284E] bg-slate-50 dark:bg-[#111C3D] hover:border-[#0066FF] dark:hover:border-[#00C2FF] text-xs font-semibold flex items-center gap-1.5 sm:gap-2 transition"
              >
                {darkMode ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-400" />
                    <span className="hidden sm:inline">Light Surface</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-[#0066FF]" />
                    <span className="hidden sm:inline">Sapphire Dark</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Domain Navigation Bar */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 border-t border-slate-100 dark:border-[#1C284E]/80 flex items-center justify-between gap-4 bg-slate-50/60 dark:bg-[#060B18]/60 overflow-x-auto">
            <BdsTabs
              tabs={domainTabs}
              activeTab={activeDomain}
              onChange={setActiveDomain}
            />
            <div className="hidden xl:flex items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
              <span>Tokens:</span>
              <span className="text-[#0066FF] dark:text-[#00C2FF] font-bold">#0066FF</span>
              <span>·</span>
              <span className="text-slate-700 dark:text-slate-300 font-bold">#0B132B</span>
              <span>·</span>
              <span className="text-[#FF6F1E] font-bold">#FF6F1E</span>
            </div>
          </div>
        </header>

        {/* Main Container */}
        <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
          {/* Architectural Identity Strip (No 3-Stop Slop Gradients) */}
          <section className="rounded-[10px] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] p-6 border-t-2 border-t-[#0066FF] shadow-bds-card flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#060B18] text-[#00C2FF] border border-[#1C284E] font-mono text-[10px] font-bold">
                  BLUEWARD ARCHITECTURE SPEC v2.0
                </span>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  UNSLOP 9-Pass Verified · Pretendard + JetBrains Mono (tnum)
                </span>
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Enterprise SAP Clean Core &amp; Mission-Critical AIOps Design System
              </h1>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Blueward(블루어드)의 두 축인 <strong>Blue Chip(무결성 엔터프라이즈 시스템 신뢰도)</strong>과 <strong>Forward(AI 에이전트 및 클라우드 기술 추진력)</strong>를 단일 시각 언어로 통합했습니다.
                주력 솔루션인 <strong>AgentBlueS(SAP CBO 진단 및 Clean ABAP 스튜디오)</strong>와 <strong>Blueward Sentinel(실시간 인프라 관제)</strong>에 즉시 투입 가능한 29종의 컴포넌트를 제공합니다.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <BdsButton
                variant="primary"
                icon={Cpu}
                onClick={() => setActiveDomain('clean-core')}
              >
                Clean Core Studio
              </BdsButton>
              <BdsButton
                variant="outline"
                icon={Activity}
                onClick={() => setActiveDomain('observability')}
              >
                Sentinel Telemetry
              </BdsButton>
            </div>
          </section>

          {/* =========================================================
              TAB 1: BRAND & TOKENS FOUNDATION
             ========================================================= */}
          {activeDomain === 'foundation' && (
            <div className="space-y-8 animate-fadeIn">
              {/* Dual Pillar Architecture */}
              <BdsGrid cols={1} colsMd={3} gap="md">
                <BdsCard
                  topAccent="primary"
                  tag="PILLAR 01"
                  title="Blue Chip Trust (#0066FF)"
                  subtitle="Enterprise ERP & Financial Ledger Integrity"
                  icon={Shield}
                >
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    SAP S/4HANA 전표, 회계 원장, 구매오더(MM) 등 단 1원의 오차나 시스템 덤프(DUMP)도 허용하지 않는 미션 크리티컬 엔터프라이즈 환경의 정밀함과 신뢰성을 상징합니다.
                  </p>
                </BdsCard>

                <BdsCard
                  topAccent="electric"
                  tag="PILLAR 02"
                  title="Forward Momentum (#00C2FF)"
                  subtitle="Deterministic AI & Real-time Telemetry"
                  icon={Zap}
                >
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    0.5초 내 BAPI 실시간 진단, 원인 CBO 역추적, AST 기반 Clean ABAP 자동 리팩토링 및 Sentinel 클러스터 관제를 수행하는 기술적 추진력을 표현합니다.
                  </p>
                </BdsCard>

                <BdsCard
                  topAccent="marker"
                  tag="PILLAR 03"
                  title="Sapphire & Tactile Craft"
                  subtitle="Deep Sapphire (#060B18) & Marker (#FF6F1E)"
                  icon={Palette}
                >
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    야간 장시간 관제 시 눈의 피로를 줄이는 4단계 Sapphire Dark 계층(`#060B18`~`#1C284E`)과 핵심 이상 징후·리팩토링 포인트를 짚어주는 Marker Orange를 결합합니다.
                  </p>
                </BdsCard>
              </BdsGrid>

              {/* Interactive Color Tokens */}
              <BdsCard
                title="Blueward Signature Color Tokens (Click Swatch to Copy HEX)"
                subtitle="src/tokens/colors.js · WCAG AAA/AA High-Contrast Calibrated"
                icon={Palette}
                badge={<BdsBadge variant="brand">6 Core Tokens</BdsBadge>}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {BRAND_SWATCHES.map((sw) => (
                    <button
                      key={sw.id}
                      type="button"
                      onClick={() => handleCopyHex(sw.hex)}
                      className="text-left rounded-[10px] border border-slate-200 dark:border-[#1C284E] overflow-hidden bg-slate-50/50 dark:bg-[#060B18] hover:border-[#0066FF] dark:hover:border-[#00C2FF] transition group"
                    >
                      <div className={`h-20 p-4 flex items-end justify-between ${sw.bgClass}`}>
                        <span className="font-mono text-sm font-extrabold tracking-tight">
                          {sw.hex}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-black/25 text-[10px] font-mono backdrop-blur-sm">
                          {copiedHex === sw.hex ? 'COPIED!' : sw.contrast}
                        </span>
                      </div>
                      <div className="p-3.5 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-slate-900 dark:text-white">
                            {sw.name}
                          </span>
                          {copiedHex === sw.hex ? (
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                          ) : (
                            <Copy className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#0066FF] dark:group-hover:text-[#00C2FF]" />
                          )}
                        </div>
                        <div className="text-[10px] font-mono text-[#0066FF] dark:text-[#00C2FF]">
                          {sw.token}
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug pt-1">
                          {sw.role}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </BdsCard>

              {/* Typography & 12-Column Grid Showcase */}
              <BdsGrid cols={1} colsLg={12} gap="md">
                <BdsGridCol span={12} spanLg={7}>
                  <BdsCard
                    title="Typography Scale & Tabular Numerals (tnum)"
                    subtitle="Pretendard Variable (UI/KR) + JetBrains Mono (Code/Metrics)"
                    icon={FileText}
                  >
                    <div className="space-y-4 divide-y divide-slate-100 dark:divide-[#1C284E]">
                      <div className="pt-1">
                        <span className="text-[10px] font-mono text-slate-400 block">Display H1 · 24px / ExtraBold / -0.02em</span>
                        <div className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-0.5">
                          SAP S/4HANA Clean Core &amp; Sentinel AIOps
                        </div>
                      </div>
                      <div className="pt-3">
                        <span className="text-[10px] font-mono text-slate-400 block">Section H2 · 16px / Bold / -0.01em</span>
                        <div className="text-base font-bold text-slate-900 dark:text-white mt-0.5">
                          실시간 구매오더(PO) BAPI 진단 및 CBO 리팩토링 검증
                        </div>
                      </div>
                      <div className="pt-3">
                        <span className="text-[10px] font-mono text-slate-400 block">Telemetry Monospace · JetBrains Mono · font-variant-numeric: tabular-nums</span>
                        <div className="font-mono text-sm font-bold text-[#0066FF] dark:text-[#00C2FF] tabular-nums mt-1">
                          PO-4500012345 | ₩ 1,428,900,000 | SLA 14.2 ms | AST 100.0%
                        </div>
                      </div>
                    </div>
                  </BdsCard>
                </BdsGridCol>

                <BdsGridCol span={12} spanLg={5}>
                  <BdsCard
                    title="12-Column Responsive BdsGrid System"
                    subtitle="BdsGrid & BdsGridCol · 4/8/12/16/24px Spacing"
                    icon={Layers}
                  >
                    <div className="space-y-2.5 text-center font-mono text-[11px]">
                      <BdsGrid cols={12} gap="xs">
                        <BdsGridCol span={4} className="p-2.5 rounded bg-[#EFF6FF] dark:bg-[#111C3D] text-[#0066FF] dark:text-[#00C2FF] border border-[#BFDBFE] dark:border-[#1C284E] font-bold">
                          span={4}
                        </BdsGridCol>
                        <BdsGridCol span={4} className="p-2.5 rounded bg-[#EFF6FF] dark:bg-[#111C3D] text-[#0066FF] dark:text-[#00C2FF] border border-[#BFDBFE] dark:border-[#1C284E] font-bold">
                          span={4}
                        </BdsGridCol>
                        <BdsGridCol span={4} className="p-2.5 rounded bg-[#EFF6FF] dark:bg-[#111C3D] text-[#0066FF] dark:text-[#00C2FF] border border-[#BFDBFE] dark:border-[#1C284E] font-bold">
                          span={4}
                        </BdsGridCol>
                      </BdsGrid>
                      <BdsGrid cols={12} gap="xs">
                        <BdsGridCol span={8} className="p-2.5 rounded bg-slate-100 dark:bg-[#060B18] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-[#1C284E] font-bold">
                          span={8} (Main Telemetry Panel)
                        </BdsGridCol>
                        <BdsGridCol span={4} className="p-2.5 rounded bg-[#FFF4ED] dark:bg-[#FF6F1E]/15 text-[#FF6F1E] border border-[#FF6F1E]/30 font-bold">
                          span={4} (RCA)
                        </BdsGridCol>
                      </BdsGrid>
                      <BdsGrid cols={12} gap="xs">
                        <BdsGridCol span="full" className="p-2.5 rounded bg-[#0066FF] text-white font-bold">
                          span="full" (12-Column Enterprise ALV Table Frame)
                        </BdsGridCol>
                      </BdsGrid>
                    </div>
                  </BdsCard>
                </BdsGridCol>
              </BdsGrid>
            </div>
          )}

          {/* =========================================================
              TAB 2: CORE UI SUITE
             ========================================================= */}
          {activeDomain === 'core' && (
            <div className="space-y-8 animate-fadeIn">
              <BdsGrid cols={1} colsLg={2} gap="md">
                {/* Buttons & Badges */}
                <BdsCard
                  topAccent="primary"
                  tag="ACTION & STATUS"
                  title="BdsButton & BdsBadge Variants"
                  subtitle="Core Blue, Forward Cyan, Editorial Marker, and Semantic Badges"
                  icon={Sparkles}
                >
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <span className="text-[11px] font-semibold text-slate-400 block">Button Hierarchy</span>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <BdsButton variant="primary" icon={CheckCircle2}>Primary (#0066FF)</BdsButton>
                        <BdsButton variant="electric" icon={Zap}>Forward Electric</BdsButton>
                        <BdsButton variant="secondary">Sapphire Secondary</BdsButton>
                        <BdsButton variant="outline" icon={Download}>Outline</BdsButton>
                        <BdsButton variant="marker">Marker Callout</BdsButton>
                        <BdsButton variant="pill">Editorial Pill</BdsButton>
                        <BdsButton variant="danger">Danger</BdsButton>
                        <BdsButton variant="primary" loading>Syncing</BdsButton>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-[#1C284E] space-y-2">
                      <span className="text-[11px] font-semibold text-slate-400 block">Semantic & Brand Badges</span>
                      <div className="flex flex-wrap items-center gap-2">
                        <BdsBadge variant="brand" dot>Core Blue</BdsBadge>
                        <BdsBadge variant="forward" dot>Forward AI</BdsBadge>
                        <BdsBadge variant="success" dot>S/4HANA Synced</BdsBadge>
                        <BdsBadge variant="warning" dot>High Latency</BdsBadge>
                        <BdsBadge variant="danger" dot>RFC Timeout</BdsBadge>
                        <BdsBadge variant="marker" dot>Clean Core Tier-1</BdsBadge>
                        <BdsBadge variant="neutral">v2.0.0 LTS</BdsBadge>
                      </div>
                    </div>
                  </div>
                </BdsCard>

                {/* Form Controls */}
                <BdsCard
                  topAccent="electric"
                  tag="FORM CONTROLS"
                  title="BdsInput, BdsSelect, BdsSwitch & BdsSlider"
                  subtitle="Precision Enterprise Form Inputs & Threshold Controls"
                  icon={Sliders}
                >
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <BdsInput
                        label="SAP RFC Destination"
                        placeholder="e.g. PRD_S4H_100"
                        defaultValue="PRD_S4H_KR_01"
                        icon={Search}
                        helperText="Active BAPI connection pool"
                      />
                      <BdsSelect
                        label="Deployment Region"
                        value={selectedRegion}
                        onChange={setSelectedRegion}
                        options={[
                          { value: 'kr-central-1', label: 'KR-Central-1 (Seoul IDC)' },
                          { value: 'eu-frankfurt-1', label: 'EU-Frankfurt-1 (SAP Cloud)' },
                          { value: 'us-east-1', label: 'US-East-1 (DR Backup)' }
                        ]}
                      />
                    </div>

                    <BdsSlider
                      label="GPU Memory Alert Threshold"
                      value={sliderThreshold}
                      onChange={setSliderThreshold}
                      unit="%"
                    />

                    <div className="pt-3 border-t border-slate-100 dark:border-[#1C284E] grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <BdsSwitch
                        checked={switchAutoHeal}
                        onChange={setSwitchAutoHeal}
                        label="Autonomous Self-Healing"
                        description="Trigger Sentinel remediation on OOM"
                      />
                      <BdsSwitch
                        checked={switchCleanCore}
                        onChange={setSwitchCleanCore}
                        label="Enforce Clean ABAP 7.40+"
                        description="Block obsolete R/3 syntax in Studio"
                      />
                    </div>
                  </div>
                </BdsCard>
              </BdsGrid>

              {/* Tabs, Avatars, Modal, EmptyState */}
              <BdsGrid cols={1} colsLg={3} gap="md">
                <BdsCard
                  title="BdsTabs & BdsAvatarGroup"
                  subtitle="Operator Presence & Segmented Controls"
                >
                  <div className="space-y-4">
                    <BdsTabs
                      variant="underline"
                      tabs={[
                        { id: 'overview', label: 'Overview', count: 4 },
                        { id: 'rfc', label: 'RFC Pool', count: 12 },
                        { id: 'security', label: 'Audit' }
                      ]}
                      activeTab={innerTab}
                      onChange={setInnerTab}
                    />
                    <div className="flex items-center justify-between pt-2">
                      <BdsAvatarGroup
                        max={4}
                        avatars={[
                          { name: 'J H Yoon', status: 'online' },
                          { name: 'Sarah Jenkins', status: 'online' },
                          { name: 'Min Su Kim', status: 'busy' },
                          { name: 'Agent BlueS', status: 'online' },
                          { name: 'Sentinel Bot', status: 'online' },
                          { name: 'Alex Cho', status: 'away' }
                        ]}
                      />
                      <BdsButton size="sm" variant="outline" onClick={() => setModalOpen(true)}>
                        Open BdsModal
                      </BdsButton>
                    </div>
                  </div>
                </BdsCard>

                <BdsGridCol span={1} spanLg={2}>
                  <BdsEmptyState
                    title="Zero Unresolved Security Exceptions"
                    description="All 4,200 SAP S/4HANA RFC calls and CBO packages passed Clean Core compliance verification."
                    action={
                      <BdsButton size="sm" variant="primary" icon={RefreshCw}>
                        Run Compliance Scan
                      </BdsButton>
                    }
                  />
                </BdsGridCol>
              </BdsGrid>
            </div>
          )}

          {/* =========================================================
              TAB 3: SAP S/4HANA FIORI SUITE
             ========================================================= */}
          {activeDomain === 'sap-fiori' && (
            <div className="space-y-6 animate-fadeIn">
              {stripVisible && (
                <BdsMessageStrip
                  type="info"
                  title="SAP S/4HANA Real-Time BAPI Synchronization Active"
                  onClose={() => setStripVisible(false)}
                  actionButton={
                    <BdsButton size="sm" variant="primary" onClick={() => setActiveDomain('clean-core')}>
                      Inspect CBO in Clean Studio
                    </BdsButton>
                  }
                >
                  Connected to instance <strong>PRD-S4H-1000</strong> via Fail-Safe RFC Connector (Latency: 14 ms). Showing live Purchase-to-Pay &amp; FI documents.
                </BdsMessageStrip>
              )}

              {/* Object Header */}
              <BdsObjectHeader
                title="PO-2026-SAP-8892"
                subtitle="Enterprise AI GPU Cluster & SAP Clean Core Migration Master Contract"
                status={{ label: '승인 완료 (Approved)', variant: 'success' }}
                actions={
                  <>
                    <BdsDateRangePicker
                      startDate={dateRange[0]}
                      endDate={dateRange[1]}
                      onChange={(s, e) => setDateRange([s, e])}
                    />
                    <BdsButton variant="primary" size="md" icon={Code2} onClick={() => setActiveDomain('clean-core')}>
                      Analyze CBO (ZMM_PO_CONFIRM)
                    </BdsButton>
                  </>
                }
              />

              {/* Smart Filter Bar + F4 Value Help */}
              <BdsGrid cols={1} colsLg={12} gap="md">
                <BdsGridCol span={12} spanLg={8}>
                  <BdsFilterBar
                    title="SAP FI/MM Document Ledger"
                    onSearch={handleFilterSearch}
                    onReset={handleFilterReset}
                  />
                </BdsGridCol>
                <BdsGridCol span={12} spanLg={4}>
                  <BdsCard
                    topAccent="primary"
                    tag="F4 MASTER LOOKUP"
                    title="BdsValueHelp (SKA1 / SKB1)"
                    subtitle="Click F4 button to search G/L Master Data"
                  >
                    <BdsValueHelp
                      label="G/L Account Code (계정과목 코드)"
                      value={glCode}
                      onChange={(code) => setGlCode(code)}
                    />
                  </BdsCard>
                </BdsGridCol>
              </BdsGrid>

              {/* Smart ALV DataTable */}
              <BdsDataTable
                columns={sapColumns}
                data={sapRows}
                selectable
                pageSize={6}
              />

              {/* End-to-End Document Flow Timeline */}
              <BdsProcessTimeline />
            </div>
          )}

          {/* =========================================================
              TAB 4: SENTINEL AIOPS & OBSERVABILITY SUITE
             ========================================================= */}
          {activeDomain === 'observability' && (
            <div className="space-y-6 animate-fadeIn">
              {/* Live Incident Banner */}
              <BdsIncidentBanner
                severity="warning"
                title="Elevated RFC Queue Wait Time on NODE-SAP-PRD-02"
                message="CBO batch job ZMM_PO_CONFIRM_PROC is holding 14 dialog work processes. Deterministic AST patch is ready for deployment."
                timestamp="2026-09-02 14:22:19 KST"
                actionText="Launch AI Root Cause Analysis"
                onAction={() => setRcaDrawerOpen(true)}
              />

              {/* 4 KPI StatCards */}
              <BdsGrid cols={1} colsSm={2} colsLg={4} gap="md">
                <BdsStatCard
                  title="Active Telemetry Events"
                  value="1,428,900"
                  change="+18.4%"
                  changeType="increase"
                  changePeriod="vs 24h avg"
                  icon={Database}
                  iconColor="blue"
                  sparklineData={[42, 55, 60, 58, 75, 88, 94, 110]}
                />
                <BdsStatCard
                  title="SAP BAPI Median Latency"
                  value="14.2 ms"
                  change="-31.0%"
                  changeType="increase"
                  changePeriod="after Clean Core"
                  icon={Zap}
                  iconColor="cyan"
                  sparklineData={[45, 38, 30, 25, 22, 18, 15, 14]}
                />
                <BdsStatCard
                  title="GPU Cluster Utilization"
                  value="84.6%"
                  change="+4.2%"
                  changeType="neutral"
                  changePeriod="Ollama 20B Active"
                  icon={Cpu}
                  iconColor="emerald"
                  progress={85}
                />
                <BdsStatCard
                  title="Critical DUMP Incidents"
                  value="0"
                  change="100% Safe"
                  changeType="increase"
                  changePeriod="Zero Downtime"
                  icon={Shield}
                  iconColor="marker"
                  progress={100}
                />
              </BdsGrid>

              {/* Status Beacons & Circular Metric Gauges */}
              <BdsGrid cols={1} colsLg={12} gap="md">
                <BdsGridCol span={12} spanLg={5}>
                  <BdsCard
                    topAccent="electric"
                    tag="BEACONS & GAUGES"
                    title="BdsStatusBeacon & Circular BdsMetricGauge"
                    subtitle="Real-time Node Health & Threshold Telemetry"
                  >
                    <div className="space-y-5">
                      <div className="flex flex-wrap gap-2">
                        <BdsStatusBeacon status="online" label="PRD-01" metric="12ms" />
                        <BdsStatusBeacon status="warning" label="PRD-02" metric="184ms" />
                        <BdsStatusBeacon status="critical" label="BATCH-04" metric="TIMEOUT" />
                        <BdsStatusBeacon status="busy" label="AST-LLM" />
                        <BdsStatusBeacon status="maintenance" label="DR-NODE" />
                      </div>

                      <div className="pt-4 border-t border-slate-100 dark:border-[#1C284E] flex items-center justify-around">
                        <BdsMetricGauge
                          variant="circular"
                          label="S/4HANA CPU"
                          value={42}
                          subtext="16 Cores"
                        />
                        <BdsMetricGauge
                          variant="circular"
                          label="HANA DB Mem"
                          value={82}
                          subtext="384 GB / 512 GB"
                        />
                        <BdsMetricGauge
                          variant="circular"
                          label="RFC Pool"
                          value={94}
                          subtext="Peak Load"
                        />
                      </div>
                    </div>
                  </BdsCard>
                </BdsGridCol>

                {/* 3 NodeMonitorCards */}
                <BdsGridCol span={12} spanLg={7}>
                  <BdsGrid cols={1} colsMd={2} gap="md">
                    <BdsNodeMonitorCard
                      nodeId="NODE-SAP-PRD-01"
                      nodeName="S/4HANA Primary Application Server"
                      status="online"
                      latency={12}
                      uptime="99.99%"
                      cpu={38}
                      memory={64}
                      throughput="2,480 req/s"
                      onAction={() => setRcaDrawerOpen(true)}
                    />
                    <BdsNodeMonitorCard
                      nodeId="NODE-SAP-PRD-02"
                      nodeName="MM/FI Batch & CBO Worker Node"
                      status="warning"
                      latency={184}
                      uptime="99.92%"
                      cpu={84}
                      memory={88}
                      throughput="890 req/s"
                      actionLabel="Diagnose Spike"
                      onAction={() => setRcaDrawerOpen(true)}
                    />
                  </BdsGrid>
                </BdsGridCol>
              </BdsGrid>

              {/* Log Console & Activity Feed */}
              <BdsGrid cols={1} colsLg={12} gap="md">
                <BdsGridCol span={12} spanLg={8}>
                  <BdsLogConsole
                    title="SENTINEL & SAP RFC STREAM (NODE-SAP-PRD-01~02)"
                    maxHeight="280px"
                  />
                </BdsGridCol>
                <BdsGridCol span={12} spanLg={4}>
                  <BdsActivityFeed
                    title="Autonomous AI & Admin Audit Log"
                    maxHeight="280px"
                  />
                </BdsGridCol>
              </BdsGrid>
            </div>
          )}

          {/* =========================================================
              TAB 5: CLEAN CORE AI STUDIO (AGENTBLUES)
             ========================================================= */}
          {activeDomain === 'clean-core' && (
            <div className="space-y-8 animate-fadeIn">
              {/* RCA Diagnosis + Code Diff Side by Side */}
              <BdsGrid cols={1} colsLg={12} gap="md">
                <BdsGridCol span={12} spanLg={5}>
                  <BdsRcaDrawer
                    mode="inline"
                    onPrimaryAction={() => setRcaDrawerOpen(true)}
                    primaryActionLabel="Open Slide-Over RCA Drawer"
                  />
                </BdsGridCol>

                <BdsGridCol span={12} spanLg={7}>
                  <BdsCodeDiff
                    onApply={() => setPatchApplied(true)}
                    applyLabel={patchApplied ? 'Clean Core Patch Applied ✓' : 'Apply Clean Core Patch'}
                  />
                </BdsGridCol>
              </BdsGrid>

              {/* Full Enterprise Workspace AppShell Preview */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-sm font-bold text-slate-900 dark:text-white">
                      BdsAppShell · Enterprise Workspace Layout Frame
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      AgentBlueS 및 Blueward Sentinel 프로덕트의 표준 Sapphire Dark 사이드바 + 커맨드 헤더 레이아웃 컴포넌트입니다.
                    </p>
                  </div>
                  <BdsBadge variant="brand">Interactive Shell Preview</BdsBadge>
                </div>

                <BdsAppShell
                  activeNavId={shellNav}
                  onNavChange={setShellNav}
                  onCommandTrigger={() => setModalOpen(true)}
                  headerActions={
                    <BdsButton size="sm" variant="primary" icon={Sparkles} onClick={() => setRcaDrawerOpen(true)}>
                      AI Copilot
                    </BdsButton>
                  }
                >
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <BdsCard
                        topAccent="primary"
                        tag="SAP RFC"
                        title="BAPI Connection Pool"
                        subtitle="PRD-S4HANA-01 · 32 Active Channels"
                      >
                        <BdsProgressBar label="Channel Capacity" value={74} variant="gradient" />
                      </BdsCard>
                      <BdsCard
                        topAccent="electric"
                        tag="CLEAN CORE"
                        title="CBO Modernization Rate"
                        subtitle="142 of 150 Custom Programs Verified"
                      >
                        <BdsProgressBar label="S/4HANA Readiness" value={95} variant="success" />
                      </BdsCard>
                      <BdsCard
                        topAccent="marker"
                        tag="FAIL-SAFE"
                        title="Deterministic Cache"
                        subtitle="0.05s Offline Fallback Active"
                      >
                        <BdsProgressBar label="Cache Hit Ratio" value={99} variant="primary" />
                      </BdsCard>
                    </div>
                  </div>
                </BdsAppShell>
              </div>
            </div>
          )}

          {/* 06. Workspace & Observability Section */}
          {activeDomain === 'astryx' && (
            <div className="space-y-8 animate-fadeIn">
              {/* Theme Presets Switcher Bar */}
              <div className="rounded-xl border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] p-5 shadow-sm space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <Palette className="w-4 h-4 text-[#0066FF] dark:text-[#00C2FF]" />
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        Astryx Zero-Rerender Theme Engine (`defineTheme`)
                      </h3>
                      <BdsBadge variant="forward">Paint-Time Instant Switching</BdsBadge>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      CSS Custom Properties 직접 주입 방식으로 가상 돔 재렌더링 없이 즉각 테마를 교체합니다.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {[
                      { id: 'sapphireOps', label: 'Sapphire Ops (기본)', color: '#0066FF' },
                      { id: 'sentinelCyber', label: 'Sentinel Cyber (침해대응)', color: '#00C2FF' },
                      { id: 'sapHorizon', label: 'SAP Horizon (ERP)', color: '#0070F2' },
                      { id: 'darkVoid', label: 'Dark Void (OLED SOC)', color: '#000000' }
                    ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          applyTheme(t.id);
                          setCurrentTheme(t.id);
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border ${
                          currentTheme === t.id
                            ? 'border-[#0066FF] dark:border-[#00C2FF] bg-[#0066FF]/10 text-[#0066FF] dark:text-[#00C2FF] ring-2 ring-[#0066FF]/20'
                            : 'border-slate-200 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] text-slate-600 dark:text-slate-300 hover:border-slate-300'
                        }`}
                      >
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: t.color }} />
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Astryx Primitive: BdsSplitPane with Telemetry & Log Console */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      BdsSplitPane · SOC Sentinel Multi-Pane Triage View
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      실시간 위협 텔레메트리 테이블과 Syslog 스트림 콘솔을 드래그 리사이즈 및 원클릭 접기 기능으로 분할 관제합니다.
                    </p>
                  </div>
                  <BdsButton
                    size="sm"
                    variant="outline"
                    icon={Terminal}
                    onClick={() => setAstryxDrawerOpen(true)}
                  >
                    Open Threat Inspector
                  </BdsButton>
                </div>

                <BdsSplitPane
                  direction="horizontal"
                  initialSplit={62}
                  leftPane={
                    <BdsTelemetryTable
                      columns={[
                        { key: 'ip', title: 'Target Host / IP', sortable: true },
                        { key: 'threat', title: 'Threat Vector' },
                        { key: 'status', title: 'Status Diode' },
                        { key: 'latency', title: 'Response', align: 'right' }
                      ]}
                      data={[
                        { id: 1, ip: '10.200.4.19 (S/4HANA-PRD)', threat: 'RFC Buffer Overflow Attempt', status: 'CRITICAL', latency: '0.2ms' },
                        { id: 2, ip: '172.16.8.91 (BTP-GATEWAY)', threat: 'JWT Spoofing Probe', status: 'WARN', latency: '1.4ms' },
                        { id: 3, ip: '192.168.10.5 (AGENT-BLUES)', threat: 'Deterministic AST Verification', status: 'NOMINAL', latency: '0.1ms' },
                        { id: 4, ip: '10.0.1.100 (CENTRAL-DB)', threat: 'SQL Query Pool Nominal', status: 'SAFE', latency: '0.4ms' }
                      ]}
                      onRowClick={(row) => setAstryxDrawerOpen(true)}
                    />
                  }
                  rightPane={
                    <BdsLogConsole
                      title="Sentinel Live Telemetry Stream"
                      logs={[
                        { timestamp: '13:25:01', level: 'INFO', message: 'S/4HANA RFC Gateway healthcheck 200 OK' },
                        { timestamp: '13:25:12', level: 'WARN', message: 'High connection attempts on port 3300' },
                        { timestamp: '13:25:28', level: 'ERROR', message: 'Packet anomaly detected on node-04 (signature matched)' },
                        { timestamp: '13:25:40', level: 'INFO', message: 'Mitigation rule #4928 activated via AgentBlueS' }
                      ]}
                    />
                  }
                />
              </div>

              {/* Astryx Primitive: BdsRadarSkeleton */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      BdsRadarSkeleton · AIOps Laser Radar Sweep Beam
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      고밀도 관제 데이터 수신 중 발생하는 스캔라인 빔 애니메이션 로더입니다.
                    </p>
                  </div>
                  <BdsBadge variant="brand">Radar Beam Active</BdsBadge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <BdsRadarSkeleton width="100%" height="130px" variant="radar" />
                  <BdsRadarSkeleton width="100%" height="130px" variant="radar" />
                  <BdsRadarSkeleton width="100%" height="130px" variant="pulse" />
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Global Modal Demo */}
        <BdsModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Blueward Command & System Verification"
          footer={
            <>
              <BdsButton variant="ghost" onClick={() => setModalOpen(false)}>
                Close (ESC)
              </BdsButton>
              <BdsButton variant="primary" onClick={() => setModalOpen(false)}>
                Confirm Execution
              </BdsButton>
            </>
          }
        >
          <div className="space-y-3">
            <p>
              <strong>Blueward Design System (BDS) v2.0</strong>의 모든 모달 및 드로어 컴포넌트는 WAI-ARIA 접근성 규격과 <code>ESC</code> 키 즉시 닫기, Sapphire Dark 상단 포인트 보더를 기본 내장합니다.
            </p>
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#060B18] border border-slate-200 dark:border-[#1C284E] font-mono text-[11px] text-[#0066FF] dark:text-[#00C2FF]">
              STATUS: ALL 29 BDS COMPONENTS VERIFIED · ZERO UNSLOP VIOLATIONS
            </div>
          </div>
        </BdsModal>

        {/* Slide-Over RCA Drawer Demo */}
        <BdsRcaDrawer
          mode="drawer"
          isOpen={rcaDrawerOpen}
          onClose={() => setRcaDrawerOpen(false)}
          onPrimaryAction={() => {
            setRcaDrawerOpen(false);
            setActiveDomain('clean-core');
          }}
        />

        {/* Astryx Slide-Over Drawer Demo */}
        <BdsSlideOverDrawer
          isOpen={astryxDrawerOpen}
          onClose={() => setAstryxDrawerOpen(false)}
          title="SOC Threat Vector Drill-Down"
          subtitle="Target: 10.200.4.19 (S/4HANA-PRD)"
          width="500px"
          footer={
            <>
              <BdsButton variant="ghost" onClick={() => setAstryxDrawerOpen(false)}>
                Dismiss
              </BdsButton>
              <BdsButton variant="danger" onClick={() => setAstryxDrawerOpen(false)}>
                Isolate Host
              </BdsButton>
            </>
          }
        >
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl border border-rose-500/20 bg-rose-500/5 text-rose-400">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                <span className="text-xs font-bold uppercase">Critical Signature Match: CVE-2026-RFC-094</span>
              </div>
              <p className="text-xs text-slate-300 mt-2">
                비정상적인 대용량 바이너리 페이로드가 S/4HANA RFC Gateway(포트 3300)로 12회 연속 인입되었습니다.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">추천 대응 조치</h4>
              <div className="p-3 rounded-lg border border-slate-200 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] space-y-1 text-xs">
                <p className="text-slate-200 font-semibold">1. AgentBlueS AST 격리 프로토콜 발효</p>
                <p className="text-slate-400">2. 의심 IP(10.200.4.19) 세션 즉시 강제 종료</p>
                <p className="text-slate-400">3. BAPI 인증 토큰 전수 재발급</p>
              </div>
            </div>
          </div>
        </BdsSlideOverDrawer>
      </div>
    </div>
  );
}
