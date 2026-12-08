import React from 'react';

// Design Tokens
export declare const colors: Record<string, any>;
export declare const typography: Record<string, any>;
export declare const theme: Record<string, any>;

// Utility
export declare function cn(...inputs: any[]): string;

// Core UI Props & Components
export interface BdsButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'pill' | 'marker';
  size?: 'sm' | 'md' | 'lg';
  shape?: 'default' | 'pill';
  icon?: React.ComponentType<{ className?: string }>;
  loading?: boolean;
}
export declare const BdsButton: React.FC<BdsButtonProps>;

export interface BdsBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'brand' | 'forward' | 'success' | 'warning' | 'danger' | 'neutral' | 'marker';
  size?: 'sm' | 'md';
  icon?: React.ComponentType<{ className?: string }>;
  dot?: boolean;
}
export declare const BdsBadge: React.FC<BdsBadgeProps>;

export interface BdsCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'flat' | 'raised' | 'bordered' | 'tactile';
  topAccent?: 'primary' | 'electric' | 'marker' | 'success' | 'warning' | 'danger';
  tag?: string;
  hoverable?: boolean;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: React.ReactNode;
  action?: React.ReactNode;
  headerClassName?: string;
  bodyClassName?: string;
}
export declare const BdsCard: React.FC<BdsCardProps>;

export interface BdsInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}
export declare const BdsInput: React.FC<BdsInputProps>;

export interface BdsSelectProps {
  label?: string;
  value?: string;
  onChange?: (val: string) => void;
  options?: Array<{ label: string; value: string } | string>;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}
export declare const BdsSelect: React.FC<BdsSelectProps>;

export interface BdsSwitchProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  className?: string;
}
export declare const BdsSwitch: React.FC<BdsSwitchProps>;

export interface BdsSliderProps {
  value?: number;
  min?: number;
  max?: number;
  step?: number;
  onChange?: (val: number) => void;
  disabled?: boolean;
  className?: string;
}
export declare const BdsSlider: React.FC<BdsSliderProps>;

export interface BdsModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}
export declare const BdsModal: React.FC<BdsModalProps>;

// Core Atomic Primitives (v2.2)
export interface BdsCheckboxProps {
  checked?: boolean;
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  className?: string;
}
export declare const BdsCheckbox: React.FC<BdsCheckboxProps>;

export interface BdsTooltipProps {
  content: React.ReactNode;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  children: React.ReactNode;
  className?: string;
}
export declare const BdsTooltip: React.FC<BdsTooltipProps>;

export interface BdsDropdownMenuItem {
  key?: string;
  label?: string;
  icon?: React.ComponentType<{ className?: string }>;
  shortcut?: string;
  disabled?: boolean;
  danger?: boolean;
  divider?: boolean;
  onClick?: () => void;
}
export interface BdsDropdownMenuProps {
  trigger: React.ReactNode;
  items: BdsDropdownMenuItem[];
  align?: 'left' | 'right';
  className?: string;
}
export declare const BdsDropdownMenu: React.FC<BdsDropdownMenuProps>;

export interface BdsPaginationProps {
  page: number;
  totalPages: number;
  totalItems?: number;
  onPageChange: (page: number) => void;
  className?: string;
}
export declare const BdsPagination: React.FC<BdsPaginationProps>;

export interface BdsToastOptions {
  title?: string;
  description?: string;
  variant?: 'info' | 'success' | 'warning' | 'error';
  duration?: number;
}
export interface BdsToastProviderProps {
  children: React.ReactNode;
  maxToasts?: number;
  position?: 'top-right' | 'top-center' | 'bottom-left' | 'bottom-right';
}
export declare const BdsToastProvider: React.FC<BdsToastProviderProps>;
export declare function useBdsToast(): {
  toast: (options: BdsToastOptions) => string;
  dismiss: (id: string) => void;
};

// SAP & Enterprise UX Components
export interface BdsObjectHeaderProps {
  title: string;
  subtitle?: string;
  status?: { label: string; variant: 'success' | 'warning' | 'error' | 'info' };
  attributes?: Array<{ label: string; value: string }>;
  kpis?: Array<{ label: string; value: string; change?: string; isPositive?: boolean; subtext?: string }>;
  actions?: React.ReactNode;
  className?: string;
}
export declare const BdsObjectHeader: React.FC<BdsObjectHeaderProps>;

export interface BdsDataTableColumn {
  key: string;
  title?: string;
  label?: string;
  sortable?: boolean;
  width?: string;
  mono?: boolean;
  align?: 'left' | 'center' | 'right';
  render?: (value: any, row: Record<string, any>) => React.ReactNode;
}
export interface BdsDataTableProps {
  columns: BdsDataTableColumn[];
  data: Record<string, any>[];
  selectable?: boolean;
  onSelectRow?: (selectedIds: string[]) => void;
  onSelectionChange?: (selectedIds: string[]) => void;
  onRowClick?: (row: Record<string, any>) => void;
  pageSize?: number;
  className?: string;
}
export declare const BdsDataTable: React.FC<BdsDataTableProps>;

export interface BdsCrudTableColumn {
  key: string;
  label: string;
  width?: string;
  editable?: boolean;
  required?: boolean;
  type?: 'text' | 'number' | 'select' | 'f4';
  options?: Array<{ label: string; value: string }>;
  defaultValue?: any;
}

export interface BdsCrudCluster {
  id: string;
  label: string;
  count?: number;
}

export interface BdsCrudTableProps {
  title?: string;
  tableCode?: string;
  columns: BdsCrudTableColumn[];
  data: Record<string, any>[];
  clusters?: BdsCrudCluster[];
  activeCluster?: string;
  onClusterChange?: (clusterId: string) => void;
  onSave?: (allRows: Record<string, any>[], delta: { addedRows: any[]; modifiedRows: any[]; deletedRows: any[] }) => void;
  onRowChange?: (row: Record<string, any>) => void;
  className?: string;
}
export declare const BdsCrudTable: React.FC<BdsCrudTableProps>;

export interface BdsProcessStep {
  id: string | number;
  title: string;
  docNo?: string;
  actor?: string;
  timestamp?: string;
  status: 'completed' | 'in_progress' | 'current' | 'pending' | 'upcoming' | 'rejected' | 'error';
  message?: string;
}
export interface BdsProcessTimelineProps {
  steps: BdsProcessStep[];
  orientation?: 'vertical' | 'horizontal';
  className?: string;
}
export declare const BdsProcessTimeline: React.FC<BdsProcessTimelineProps>;

export interface BdsFilterField {
  key: string;
  label: string;
  type?: 'text' | 'select';
  defaultValue?: string;
  placeholder?: string;
  badge?: string;
  options?: Array<{ value: string; label: string } | string>;
}

export interface BdsFilterBarProps {
  title?: string;
  fields?: BdsFilterField[];
  initialValues?: Record<string, any>;
  onSearch?: (filters: Record<string, any>) => void;
  onReset?: (filters?: Record<string, any>) => void;
  className?: string;
}
export declare const BdsFilterBar: React.FC<BdsFilterBarProps>;

export interface BdsValueHelpProps {
  label?: string;
  value?: string;
  onChange?: (code: string, item: any) => void;
  options?: Array<{ code: string; name: string; category?: string; balance?: string }>;
  placeholder?: string;
}
export declare const BdsValueHelp: React.FC<BdsValueHelpProps>;

export interface BdsMessageStripProps {
  type?: 'info' | 'success' | 'warning' | 'error';
  title?: string;
  children: React.ReactNode;
  onClose?: () => void;
  actionButton?: React.ReactNode;
  className?: string;
}
export declare const BdsMessageStrip: React.FC<BdsMessageStripProps>;

// Dashboard Suite Props
export interface BdsStatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'increase' | 'decrease' | 'neutral';
  changePeriod?: string;
  icon?: React.ComponentType<{ className?: string }>;
  iconColor?: 'blue' | 'emerald' | 'amber' | 'purple' | 'rose';
  progress?: number;
  sparklineData?: number[];
  className?: string;
}
export declare const BdsStatCard: React.FC<BdsStatCardProps>;

export interface BdsProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showValue?: boolean;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'primary' | 'success' | 'warning' | 'danger' | 'gradient';
  animated?: boolean;
  className?: string;
}
export declare const BdsProgressBar: React.FC<BdsProgressBarProps>;

export interface BdsActivityFeedItem {
  id: string | number;
  user: string;
  action: string;
  time: string;
  type?: 'success' | 'warning' | 'error' | 'info';
}
export interface BdsActivityFeedProps {
  title?: string;
  items: BdsActivityFeedItem[];
  maxHeight?: string;
  className?: string;
}
export declare const BdsActivityFeed: React.FC<BdsActivityFeedProps>;

export interface BdsTabsProps {
  tabs: Array<{ id: string; label: string; count?: string | number | null }>;
  activeTab: string;
  onChange: (tabId: string) => void;
  variant?: 'pills' | 'underline' | 'boxed';
  className?: string;
}
export declare const BdsTabs: React.FC<BdsTabsProps>;

export interface BdsAvatarProps {
  name?: string;
  src?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'offline' | 'busy' | 'away';
  className?: string;
}
export declare const BdsAvatar: React.FC<BdsAvatarProps>;
export declare const BdsAvatarGroup: React.FC<{ avatars: BdsAvatarProps[]; max?: number; size?: 'sm' | 'md' | 'lg'; className?: string }>;

export interface BdsEmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ComponentType<{ className?: string }>;
  action?: React.ReactNode;
  className?: string;
}
export declare const BdsEmptyState: React.FC<BdsEmptyStateProps>;

export interface BdsDateRangePickerProps {
  startDate?: string;
  endDate?: string;
  onChange?: (start: string, end: string) => void;
  presets?: Array<{ label: string; range: [string, string] }>;
  className?: string;
}
export declare const BdsDateRangePicker: React.FC<BdsDateRangePickerProps>;

export interface BdsThemeProviderProps {
  children: React.ReactNode;
  defaultTheme?: 'light' | 'dark';
  defaultPrimaryColor?: string;
  defaultBorderRadius?: string;
}
export declare const BdsThemeProvider: React.FC<BdsThemeProviderProps>;
export declare const useBdsTheme: () => {
  theme: string;
  toggleTheme: () => void;
  primaryColor: string;
  setPrimaryColor: (c: string) => void;
  borderRadius: string;
  setBorderRadius: (r: string) => void;
};

// ==========================================
// BDS v1.2 Grid Layout System
// ==========================================
export type BdsGridCols = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;
export type BdsGridGap = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface BdsGridProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  cols?: BdsGridCols;
  colsSm?: 1 | 2 | 3 | 4 | 6 | 12;
  colsMd?: 1 | 2 | 3 | 4 | 6 | 12;
  colsLg?: 1 | 2 | 3 | 4 | 6 | 12;
  colsXl?: 1 | 2 | 3 | 4 | 5 | 6 | 12;
  gap?: BdsGridGap;
  autoFit?: boolean;
  minColWidth?: string;
  className?: string;
}
export declare const BdsGrid: React.FC<BdsGridProps>;

export type BdsGridColSpan = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 'full';

export interface BdsGridColProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  span?: BdsGridColSpan;
  spanSm?: 1 | 2 | 3 | 4 | 6 | 12 | 'full';
  spanMd?: 1 | 2 | 3 | 4 | 6 | 12 | 'full';
  spanLg?: 1 | 2 | 3 | 4 | 6 | 12 | 'full';
  spanXl?: 1 | 2 | 3 | 4 | 6 | 12 | 'full';
  className?: string;
}
export declare const BdsGridCol: React.FC<BdsGridColProps>;

// ==========================================
// BDS v1.2 Observability & Monitoring Suite
// ==========================================
export type BdsBeaconStatus = 'online' | 'warning' | 'critical' | 'busy' | 'maintenance' | 'offline';
export type BdsBeaconSize = 'sm' | 'md' | 'lg';
export type BdsBeaconVariant = 'badge' | 'inline' | 'dot-only';

export interface BdsStatusBeaconProps {
  status?: BdsBeaconStatus;
  label?: string;
  pulse?: boolean;
  size?: BdsBeaconSize;
  metric?: string | number;
  variant?: BdsBeaconVariant;
  className?: string;
}
export declare const BdsStatusBeacon: React.FC<BdsStatusBeaconProps>;

export interface BdsMetricGaugeProps {
  label?: string;
  value?: number;
  min?: number;
  max?: number;
  unit?: string;
  thresholds?: { warning: number; critical: number };
  variant?: 'circular' | 'linear';
  size?: number;
  subtext?: string;
  icon?: React.ComponentType<{ className?: string }>;
  className?: string;
}
export declare const BdsMetricGauge: React.FC<BdsMetricGaugeProps>;

export interface BdsNodeMonitorCardProps {
  nodeId?: string;
  nodeName?: string;
  status?: BdsBeaconStatus;
  latency?: number;
  uptime?: string;
  cpu?: number;
  memory?: number;
  throughput?: string;
  lastChecked?: string;
  onAction?: () => void;
  actionLabel?: string;
  className?: string;
}
export declare const BdsNodeMonitorCard: React.FC<BdsNodeMonitorCardProps>;

export interface BdsLogEntry {
  id?: string | number;
  timestamp: string;
  level: 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';
  source?: string;
  message: string;
}

export interface BdsLogConsoleProps {
  title?: string;
  logs?: BdsLogEntry[];
  maxHeight?: string;
  showSearch?: boolean;
  showLevelFilter?: boolean;
  autoScroll?: boolean;
  onClear?: () => void;
  className?: string;
}
export declare const BdsLogConsole: React.FC<BdsLogConsoleProps>;

export type BdsIncidentSeverity = 'critical' | 'warning' | 'info' | 'success';

export interface BdsIncidentBannerProps {
  severity?: BdsIncidentSeverity;
  title?: string;
  message?: string;
  timestamp?: string;
  actionText?: string;
  onAction?: () => void;
  onDismiss?: () => void;
  className?: string;
}
export declare const BdsIncidentBanner: React.FC<BdsIncidentBannerProps>;

// ==========================================
// BDS v2.0 Clean Core, AI RCA & Workspace Suite
// ==========================================
export interface BdsDiffLine {
  line: number;
  type: 'context' | 'removed' | 'added';
  code: string;
}

export interface BdsCodeDiffProps {
  title?: string;
  language?: string;
  equivalenceScore?: string;
  metrics?: Array<{ label: string; value: string }>;
  legacyLines?: BdsDiffLine[];
  modernLines?: BdsDiffLine[];
  defaultView?: 'split' | 'unified';
  onApply?: () => void;
  applyLabel?: string;
  className?: string;
}
export declare const BdsCodeDiff: React.FC<BdsCodeDiffProps>;

export interface BdsRcaEvidenceItem {
  step: string;
  layer: string;
  detail: string;
  status: 'critical' | 'warning' | 'resolved';
}

export interface BdsRcaDrawerProps {
  mode?: 'inline' | 'drawer';
  isOpen?: boolean;
  onClose?: () => void;
  incidentId?: string;
  title?: string;
  targetObject?: string;
  confidence?: number;
  engineMode?: string;
  summary?: string;
  evidenceChain?: BdsRcaEvidenceItem[];
  onPrimaryAction?: () => void;
  primaryActionLabel?: string;
  className?: string;
}
export declare const BdsRcaDrawer: React.FC<BdsRcaDrawerProps>;

export interface BdsAppShellNavItem {
  id: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  badge?: string | null;
}

export interface BdsAppShellProps {
  appName?: string;
  appSubtitle?: string;
  environment?: string;
  systemStatus?: BdsBeaconStatus;
  navItems?: BdsAppShellNavItem[];
  activeNavId?: string;
  onNavChange?: (navId: string) => void;
  onCommandTrigger?: () => void;
  headerActions?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}
export declare const BdsAppShell: React.FC<BdsAppShellProps>;

// Astryx Workspace & Observability Primitives (v2.1)
export interface BdsSplitPaneProps {
  direction?: 'horizontal' | 'vertical';
  initialSplit?: number;
  minSize?: number;
  leftPane: React.ReactNode;
  rightPane: React.ReactNode;
  className?: string;
}
export declare const BdsSplitPane: React.FC<BdsSplitPaneProps>;

export interface BdsRadarSkeletonProps {
  width?: string | number;
  height?: string | number;
  variant?: 'radar' | 'pulse' | 'subtle';
  rounded?: string;
  lines?: number;
  className?: string;
}
export declare const BdsRadarSkeleton: React.FC<BdsRadarSkeletonProps>;

export interface BdsTelemetryTableProps {
  columns: Array<{
    key: string;
    title: string;
    sortable?: boolean;
    width?: string;
    align?: 'left' | 'center' | 'right';
  }>;
  data: Array<Record<string, any>>;
  showDiodes?: boolean;
  searchable?: boolean;
  pageSize?: number;
  onRowClick?: (row: any) => void;
  className?: string;
}
export declare const BdsTelemetryTable: React.FC<BdsTelemetryTableProps>;

export interface BdsSlideOverDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  width?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}
export declare const BdsSlideOverDrawer: React.FC<BdsSlideOverDrawerProps>;

// Theme Engine
export declare const THEME_PRESETS: Record<string, any>;
export declare function defineTheme(name: string, config: any): any;
export declare function applyTheme(themeInput: string | any, targetElement?: HTMLElement | null): void;
export declare function getActiveTheme(): string;
export declare function onThemeChange(callback: (theme: any) => void): () => void;
export declare const themeEngine: {
  THEME_PRESETS: typeof THEME_PRESETS;
  defineTheme: typeof defineTheme;
  applyTheme: typeof applyTheme;
  getActiveTheme: typeof getActiveTheme;
  onThemeChange: typeof onThemeChange;
};


