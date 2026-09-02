import React, { useState, useEffect } from 'react';
import {
  Shield, Layers, Palette, Terminal, Package, Sparkles, Check, Copy, ExternalLink,
  Sun, Moon, Sliders, Database, ArrowRight, Table, Activity, FileText, CheckCircle2,
  AlertTriangle, Filter, Search, Download, DollarSign, Users, Cpu, Server, Zap,
  TrendingUp, Bell, Type, RefreshCw, Inbox, LayoutDashboard, Calendar, Code, CheckSquare, Heart
} from 'lucide-react';

import {
  BdsButton,
  BdsBadge,
  BdsCard,
  BdsInput,
  BdsSwitch,
  BdsSlider,
  BdsModal,
  BdsSelect,
  // SAP & Enterprise UX
  BdsObjectHeader,
  BdsDataTable,
  BdsProcessTimeline,
  BdsFilterBar,
  BdsValueHelp,
  BdsMessageStrip,
  // Dashboard Components
  BdsStatCard,
  BdsProgressBar,
  BdsActivityFeed,
  BdsTabs,
  BdsAvatar,
  BdsAvatarGroup,
  BdsEmptyState,
  // Enterprise & Theme
  BdsDateRangePicker,
  BdsThemeProvider,
  cn
} from './components';

export default function App() {
  const [theme, setTheme] = useState('light');
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'sap' | 'components' | 'guide'
  const [fontFamily, setFontFamily] = useState('font-pretendard');
  const [copiedCode, setCopiedCode] = useState(null);

  // Playground States
  const [switchVal, setSwitchVal] = useState(true);
  const [sliderVal, setSliderVal] = useState(75);
  const [inputVal, setInputVal] = useState('');
  const [selectVal, setSelectVal] = useState('prod');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedGlAccount, setSelectedGlAccount] = useState('5000200');
  const [dateRange, setDateRange] = useState(['2026-09-01', '2026-09-30']);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const copyToClipboard = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const isLight = theme === 'light';

  // Sample Enterprise Master Data
  const sampleTableData = [
    { id: 'DOC-1001', name: '리튬 배터리 원자재 (Cat. A)', costCenter: '생산1팀 (CC-MFG-01)', amount: '₩ 14,800,000', status: '승인완료' },
    { id: 'DOC-1002', name: '고출력 AC 서보 모터', costCenter: '로봇개발팀 (CC-ROBOT-02)', amount: '₩ 8,900,000', status: '승인완료' },
    { id: 'DOC-1003', name: '클라우드 GPU 인스턴스 A100', costCenter: 'AI 연구소 (CC-AI-LAB)', amount: '₩ 28,500,000', status: '결재대기' },
    { id: 'DOC-1004', name: 'SAP S/4HANA 연간 라이선스', costCenter: '인프라팀 (CC-IT-INFRA)', amount: '₩ 52,000,000', status: '승인완료' },
    { id: 'DOC-1005', name: '산업용 기가비트 스위치 48포트', costCenter: '네트워크팀 (CC-NET-01)', amount: '₩ 3,400,000', status: '임시저장' }
  ];

  return (
    <div className={`min-h-screen ${fontFamily} transition-colors duration-200 ${
      isLight ? 'bg-slate-50 text-slate-900' : 'bg-slate-950 text-slate-100'
    }`}>
      {/* Top Main Navbar */}
      <header className={`h-16 px-8 border-b flex items-center justify-between sticky top-0 z-40 backdrop-blur-md ${
        isLight ? 'bg-white/95 border-slate-200 text-slate-800' : 'bg-slate-900/95 border-slate-800 text-white'
      }`}>
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-blue-500 to-cyan-400 flex items-center justify-center text-white shadow-lg shadow-blue-500/25 border border-white/20">
            <Shield className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-extrabold text-base tracking-tight">Blueward Design System</h1>
              <span className="text-[10px] px-2 py-0.5 rounded-full font-mono font-semibold bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                v1.0.0
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium">블루어드 공식 디자인 시스템 & 컴포넌트 놀이터</p>
          </div>
        </div>

        {/* Center Main Tabs */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'dashboard'
                ? 'bg-white dark:bg-slate-900 text-blue-600 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            대시보드 모음
          </button>
          <button
            onClick={() => setActiveTab('sap')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'sap'
                ? 'bg-white dark:bg-slate-900 text-blue-600 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            SAP & 전표 관리
          </button>
          <button
            onClick={() => setActiveTab('components')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'components'
                ? 'bg-white dark:bg-slate-900 text-blue-600 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            기본 컴포넌트
          </button>
          <button
            onClick={() => setActiveTab('guide')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 ${
              activeTab === 'guide'
                ? 'bg-white dark:bg-slate-900 text-blue-600 shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            시작하기 & NPM
          </button>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Font Selector */}
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 text-xs">
            <Type className="w-3.5 h-3.5 text-blue-600" />
            <select
              value={fontFamily}
              onChange={(e) => setFontFamily(e.target.value)}
              className="bg-transparent text-xs font-semibold outline-none cursor-pointer text-slate-800 dark:text-slate-200"
            >
              <option value="font-pretendard" className="bg-white dark:bg-slate-900 text-slate-800 dark:text-white font-bold">Pretendard (추천)</option>
              <option value="font-suit" className="bg-white dark:bg-slate-900 text-slate-800 dark:text-white">SUIT</option>
              <option value="font-ibm" className="bg-white dark:bg-slate-900 text-slate-800 dark:text-white">IBM Plex</option>
              <option value="font-noto" className="bg-white dark:bg-slate-900 text-slate-800 dark:text-white">Noto Sans</option>
            </select>
          </div>

          <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition shadow-sm ${
              isLight
                ? 'bg-amber-50 hover:bg-amber-100 text-amber-800 border-amber-300'
                : 'bg-slate-800 hover:bg-slate-700 text-cyan-300 border-slate-700'
            }`}
          >
            {isLight ? <Sun className="w-3.5 h-3.5 text-amber-600" /> : <Moon className="w-3.5 h-3.5 text-cyan-400" />}
            <span>{isLight ? '밝은 모드' : '어두운 모드'}</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-8 py-8 space-y-8">
        {/* ========================================================================= */}
        {/* TAB 1: DASHBOARD SUITE                                                   */}
        {/* ========================================================================= */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Friendly Greeting Card */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white shadow-xl flex items-center justify-between">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md">
                  대시보드 모음
                </span>
                <h2 className="text-xl font-extrabold tracking-tight mt-2">
                  관제 화면이나 메인 대시보드를 만들 때 바로 가져다 쓸 수 있는 컴포넌트들이에요
                </h2>
                <p className="text-xs text-blue-100 mt-1 max-w-2xl leading-relaxed">
                  매출 지표, 실시간 로그 수집량, 서버 점유율 같은 숫자들을 예쁘게 보여주는 카드와 타임라인을 모아뒀어요. 복잡한 차트 라이브러리 없이도 깔끔하게 렌더링돼요.
                </p>
              </div>
            </div>

            {/* 1. Stat Cards Grid (4 cols) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  1. 한눈에 보는 핵심 지표 카드 (BdsStatCard)
                </span>
                <span className="text-[11px] text-slate-400">숫자와 미니 그래프가 함께 들어가 있어서 트렌드를 바로 알 수 있어요.</span>
              </div>

              <div className="grid grid-cols-4 gap-4">
                <BdsStatCard
                  title="총 로그 수집량"
                  value="1,428,900 건"
                  change="+24.8%"
                  changeType="increase"
                  changePeriod="어제보다 증가했어요"
                  icon={Database}
                  iconColor="blue"
                  sparklineData={[30, 45, 50, 70, 65, 85, 90, 110]}
                />
                <BdsStatCard
                  title="이번 달 클라우드 매출"
                  value="₩ 842.5M"
                  change="+12.4%"
                  changeType="increase"
                  changePeriod="목표치를 잘 채우고 있어요"
                  icon={DollarSign}
                  iconColor="emerald"
                  progress={84}
                />
                <BdsStatCard
                  title="GPU 클러스터 점유율"
                  value="94.2%"
                  change="-2.1%"
                  changeType="decrease"
                  changePeriod="안정적으로 돌아가는 중이에요"
                  icon={Cpu}
                  iconColor="purple"
                  sparklineData={[90, 92, 95, 93, 96, 94, 95, 94]}
                />
                <BdsStatCard
                  title="긴급 장애 알림"
                  value="0 건"
                  change="0%"
                  changeType="neutral"
                  changePeriod="모든 시스템이 평화로워요"
                  icon={Zap}
                  iconColor="rose"
                  progress={0}
                />
              </div>
            </div>

            {/* 2. Date Range Picker & Progress */}
            <div className="p-6 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    2. 기간 선택기와 진행률 바 (BdsDateRangePicker & BdsProgressBar)
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">클릭해서 '당월', '최근 7일', '3분기' 같은 프리셋을 골라보세요.</p>
                </div>
                <BdsDateRangePicker
                  startDate={dateRange[0]}
                  endDate={dateRange[1]}
                  onChange={(s, e) => setDateRange([s, e])}
                />
              </div>

              <div className="grid grid-cols-2 gap-6 pt-1">
                <BdsProgressBar label="ERP 트랜잭션 실시간 동기화율" value={92} size="md" variant="gradient" />
                <BdsProgressBar label="스토리지 여유 공간" value={68} size="md" variant="primary" />
              </div>
            </div>

            {/* 3. Activity Feed & Team Group */}
            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-7">
                <BdsActivityFeed
                  title="실시간 시스템 활동 내역 (BdsActivityFeed)"
                  items={[
                    { id: 1, user: 'SAP 자동 배치', action: '전표 4,200건 대사 작업이 방금 끝났어요.', time: '방금 전', type: 'success' },
                    { id: 2, user: 'AI 센티넬 봇', action: 'Node-04 메모리 부하를 자동으로 정상화했어요.', time: '12분 전', type: 'info' },
                    { id: 3, user: '김지수 수석', action: '구매오더 #PO-2026-8892 최종 결재를 마쳤어요.', time: '45분 전', type: 'success' },
                    { id: 4, user: '보안 감사관', action: '스테이징 배포 권한을 승인(APPROVED)했어요.', time: '2시간 전', type: 'info' }
                  ]}
                />
              </div>

              <div className="col-span-5 space-y-4">
                <div className="p-6 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">함께 작업 중인 팀원들 (BdsAvatarGroup)</h4>
                    <p className="text-[11px] text-slate-500">인원이 많아지면 +N 형태로 깔끔하게 줄여서 보여줘요.</p>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <BdsAvatarGroup
                      avatars={[
                        { name: 'Sarah Jenkins', status: 'online' },
                        { name: 'Michael Chang', status: 'online' },
                        { name: 'David Kim', status: 'busy' },
                        { name: 'Elena Rostova', status: 'away' },
                        { name: 'Alex Cooper' }
                      ]}
                      max={4}
                      size="md"
                    />
                    <BdsAvatar name="AI 봇" size="md" status="online" />
                  </div>
                </div>

                <BdsEmptyState
                  title="새로운 장애가 없어요!"
                  description="지금 모든 서비스가 정상적으로 아주 잘 돌아가고 있어요."
                  icon={CheckCircle2}
                />
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: SAP & ERP                                                         */}
        {/* ========================================================================= */}
        {activeTab === 'sap' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white shadow-xl flex items-center justify-between">
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md">
                  SAP & 전표 관리 패턴
                </span>
                <h2 className="text-xl font-extrabold tracking-tight mt-2">
                  복잡한 기업용 전표나 마스터 데이터를 다룰 때 쓰기 좋은 컴포넌트예요
                </h2>
                <p className="text-xs text-blue-100 mt-1 max-w-2xl leading-relaxed">
                  SAP Fiori 스타일의 문서 헤더, 대용량 데이터 테이블, F4 단축키 검색창, 다단계 결재 타임라인을 그대로 컴포넌트화해 뒀어요.
                </p>
              </div>
            </div>

            {/* Contextual Message Strip */}
            <div className="grid grid-cols-2 gap-4">
              <BdsMessageStrip
                type="success"
                title="ERP 전표 동기화 완료!"
                children="오늘자 구매오더와 회계 전표 4,200건이 시스템에 잘 들어왔어요."
              />
              <BdsMessageStrip
                type="warning"
                title="예산 한도 주의 (AI 연구소)"
                children="이번 달 GPU 비용이 예산의 88%를 넘었어요. 한 번 확인해 주세요!"
              />
            </div>

            {/* Object Header */}
            <div>
              <div className="mb-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  1. 비즈니스 문서 종합 헤더 (BdsObjectHeader)
                </span>
                <p className="text-[11px] text-slate-500">전표 번호, 결재 상태, 주요 담당자 정보와 핵심 금액을 보기 쉽게 요약해 줘요.</p>
              </div>
              <BdsObjectHeader
                title="PO-2026-SAP-8892"
                subtitle="차세대 AI 인프라 및 GPU 클라우드 공급 계약서"
                status={{ label: '결재 승인 완료', variant: 'success' }}
                attributes={[
                  { label: '거래처', value: '블루어드 테크놀로지' },
                  { label: '작성 담당자', value: '김지수 수석 (전사구매팀)' },
                  { label: '전기 일자', value: '2026년 9월 2일' },
                  { label: '지급 조건', value: '익월 30일 현금 결제' }
                ]}
                kpis={[
                  { label: '총 계약 금액', value: '₩ 142,500,000', change: '+18.4%', isPositive: true },
                  { label: '검수 납품률', value: '94.2%', subtext: '471 / 500 단위' }
                ]}
                actions={
                  <div className="flex items-center gap-2">
                    <BdsButton variant="outline" size="sm">PDF 출력</BdsButton>
                    <BdsButton variant="primary" size="sm">ERP 전송</BdsButton>
                  </div>
                }
              />
            </div>

            {/* Adaptable Filter Bar */}
            <div>
              <div className="mb-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  2. 다차원 검색 필터바 (BdsFilterBar)
                </span>
                <p className="text-[11px] text-slate-500">조건이 많을 때 접었다 폈다 하면서 편하게 검색할 수 있어요.</p>
              </div>
              <BdsFilterBar
                onSearch={(filters) => alert(`다음 조건으로 검색했어요: ${JSON.stringify(filters)}`)}
                onReset={() => alert('검색 조건을 처음 상태로 돌렸어요.')}
              />
            </div>

            {/* Smart Data Table */}
            <div>
              <div className="mb-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  3. 정렬과 검색이 되는 스마트 표 (BdsDataTable)
                </span>
                <p className="text-[11px] text-slate-500">컬럼 제목을 누르면 오름차순/내림차순으로 정렬되고 검색도 바로 돼요.</p>
              </div>
              <BdsDataTable
                columns={[
                  { key: 'id', title: '전표 번호', sortable: true, width: '130px' },
                  { key: 'name', title: '품목 내역 / 자재명', sortable: true },
                  { key: 'costCenter', title: '귀속 부서(코스트 센터)', sortable: true },
                  { key: 'amount', title: '공급가액', sortable: true, align: 'right' },
                  { key: 'status', title: '진행 상태', sortable: true, width: '120px' }
                ]}
                data={sampleTableData}
                selectable={true}
              />
            </div>

            {/* F4 Value Help & Process Timeline */}
            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-5 p-6 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
                <div>
                  <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    4. SAP F4 마스터 검색창 (BdsValueHelp)
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">입력창을 누르면 팝업이 뜨면서 계정 코드를 검색해 고를 수 있어요.</p>
                </div>
                <BdsValueHelp
                  label="회계 G/L 계정 코드"
                  value={selectedGlAccount}
                  onChange={(code) => setSelectedGlAccount(code)}
                />
                <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200/80 dark:border-slate-800 text-[11px] font-mono">
                  <span className="text-slate-400 block">지금 선택된 계정:</span>
                  <strong className="text-blue-600 font-bold">{selectedGlAccount}</strong>
                </div>
              </div>

              <div className="col-span-7">
                <BdsProcessTimeline
                  steps={[
                    { id: 1, title: '구매 요청서(PR) 기안 작성', actor: '홍길동 선임', timestamp: '09:30', status: 'completed' },
                    { id: 2, title: '부서장 전자결재 승인', actor: '이영희 팀장', timestamp: '14:10', status: 'completed' },
                    { id: 3, title: 'SAP 예산 한도 자동 검증', actor: 'ERP 시스템', timestamp: '08:30', status: 'in_progress', message: '3분기 잔여 예산 한도를 확인하고 있어요.' },
                    { id: 4, title: '전자 발주서 거래처 발송', actor: 'EDI 게이트웨이', status: 'pending' }
                  ]}
                />
              </div>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: CORE BASE COMPONENTS                                              */}
        {/* ========================================================================= */}
        {activeTab === 'components' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Greeting */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white shadow-xl">
              <h2 className="text-xl font-extrabold tracking-tight">
                어디서나 가장 자주 쓰는 기본 UI 요소들이에요
              </h2>
              <p className="text-xs text-blue-100 mt-1">
                버튼, 스위치, 슬라이더를 직접 클릭해 보면서 부드러운 애니메이션과 반응을 테스트해 보세요.
              </p>
            </div>

            {/* Buttons & Badges */}
            <div className="p-6 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">버튼과 뱃지</h3>
                <p className="text-[11px] text-slate-500">용도에 맞게 다양한 크기와 색상으로 준비되어 있어요.</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <BdsButton variant="primary">기본 파란 버튼</BdsButton>
                <BdsButton variant="secondary">보조 버튼</BdsButton>
                <BdsButton variant="outline">외곽선 버튼</BdsButton>
                <BdsButton variant="ghost">배경 없는 버튼</BdsButton>
                <BdsButton variant="danger">주의/삭제 버튼</BdsButton>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <BdsBadge variant="primary">진행중</BdsBadge>
                <BdsBadge variant="success">완료됨</BdsBadge>
                <BdsBadge variant="warning">확인필요</BdsBadge>
                <BdsBadge variant="error">오류발생</BdsBadge>
                <BdsBadge variant="neutral">대기상태</BdsBadge>
              </div>
            </div>

            {/* Inputs, Select, Switch, Slider */}
            <div className="grid grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">텍스트 입력창</h4>
                  <p className="text-[10px] text-slate-400">포커스되면 파란색 링이 켜져요.</p>
                </div>
                <BdsInput
                  placeholder="예: 프로젝트 이름을 적어주세요"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                />
              </div>

              <div className="p-6 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">선택 드롭다운</h4>
                  <p className="text-[10px] text-slate-400">옵션을 골라보세요.</p>
                </div>
                <BdsSelect
                  value={selectVal}
                  onChange={setSelectVal}
                  options={[
                    { value: 'prod', label: '운영 서버 (Production)' },
                    { value: 'staging', label: '검증 서버 (Staging)' },
                    { value: 'dev', label: '개발 서버 (Development)' }
                  ]}
                />
              </div>

              <div className="p-6 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">토글 스위치</h4>
                  <p className="text-[10px] text-slate-400">누르면 부드럽게 켜지고 꺼져요.</p>
                </div>
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs font-medium">실시간 스트림 켜기</span>
                  <BdsSwitch checked={switchVal} onChange={setSwitchVal} />
                </div>
              </div>

              <div className="p-6 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
                <div>
                  <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">슬라이더 조절기</h4>
                  <p className="text-[10px] text-slate-400">드래그해서 값을 바꿔보세요.</p>
                </div>
                <div className="pt-2">
                  <div className="flex justify-between text-xs mb-1">
                    <span>감지 민감도</span>
                    <strong className="font-mono text-blue-600">{sliderVal}%</strong>
                  </div>
                  <BdsSlider min={0} max={100} value={sliderVal} onChange={setSliderVal} />
                </div>
              </div>
            </div>

            {/* Modal Trigger */}
            <div className="p-6 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">접근성을 고려한 팝업 모달창</h4>
                <p className="text-xs text-slate-500">키보드 ESC 키를 누르면 바로 닫혀서 편리하게 쓸 수 있어요.</p>
              </div>
              <BdsButton onClick={() => setIsModalOpen(true)} size="sm">
                모달창 열어보기
              </BdsButton>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: GUIDE & NPM                                                        */}
        {/* ========================================================================= */}
        {activeTab === 'guide' && (
          <div className="space-y-6 animate-fadeIn">
            {/* Quick Install */}
            <div className="p-6 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  1. 패키지 설치하기
                </h3>
                <p className="text-xs text-slate-500">터미널에 아래 한 줄만 입력하면 바로 라이브러리를 가져올 수 있어요.</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-950 text-slate-200 font-mono text-xs flex items-center justify-between">
                <span className="text-emerald-400">npm install @blueward/design-system clsx tailwind-merge</span>
                <button
                  onClick={() => copyToClipboard('npm install @blueward/design-system clsx tailwind-merge', 'npm_inst')}
                  className="hover:text-white"
                >
                  {copiedCode === 'npm_inst' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
                </button>
              </div>
            </div>

            {/* TypeScript Import Snippet */}
            <div className="p-6 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm space-y-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  2. React / TypeScript 코드에서 불러오기
                </h3>
                <p className="text-xs text-slate-500">원하는 컴포넌트 이름만 쏙 골라서 임포트한 뒤 레고처럼 조립해 보세요.</p>
              </div>
              <pre className="p-4 rounded-xl bg-slate-950 text-cyan-300 font-mono text-xs overflow-x-auto leading-relaxed">
{`import React from 'react';
import {
  BdsStatCard,
  BdsDateRangePicker,
  BdsObjectHeader,
  BdsDataTable,
  BdsThemeProvider
} from '@blueward/design-system';

export function MyDashboard() {
  return (
    <BdsThemeProvider defaultPrimaryColor="#2563EB">
      {/* 바로 가져다 쓰는 대시보드 카드 */}
      <BdsStatCard
        title="오늘자 총 로그 수집량"
        value="1,428,900 건"
        change="+24.8%"
        changeType="increase"
        changePeriod="어제보다 증가했어요"
      />
    </BdsThemeProvider>
  );
}`}
              </pre>
            </div>
          </div>
        )}
      </main>

      {/* Interactive Modal for Testing */}
      <BdsModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="안녕하세요! 편안하게 닫히는 모달창이에요"
        footer={
          <BdsButton onClick={() => setIsModalOpen(false)} size="sm">
            확인했어요
          </BdsButton>
        }
      >
        <div className="space-y-3">
          <p className="font-semibold text-slate-800 dark:text-slate-200">
            사용자 경험(UX)과 접근성을 고려해서 세심하게 만들어졌어요:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-slate-500 text-xs">
            <li>키보드에서 <strong>ESC 키</strong>를 누르면 바로 닫혀요.</li>
            <li>바깥쪽 어두운 배경 영역을 아무 곳이나 클릭해도 부드럽게 닫혀요.</li>
            <li>시각장애인을 위한 화면 낭독기(스크린 리더)에서도 정확하게 읽혀요.</li>
          </ul>
        </div>
      </BdsModal>
    </div>
  );
}
