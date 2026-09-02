import React from 'react';

// Design Tokens
export declare const colors: Record<string, any>;
export declare const typography: Record<string, any>;
export declare const theme: Record<string, any>;

// Utility
export declare function cn(...inputs: any[]): string;

// Core UI Props & Components
export interface BdsButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ComponentType<{ className?: string }>;
  loading?: boolean;
}
export declare const BdsButton: React.FC<BdsButtonProps>;

export interface BdsBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'neutral';
  size?: 'sm' | 'md';
  dot?: boolean;
}
export declare const BdsBadge: React.FC<BdsBadgeProps>;

export interface BdsCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'flat' | 'raised' | 'bordered';
  hoverable?: boolean;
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
  title: string;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
}
export interface BdsDataTableProps {
  columns: BdsDataTableColumn[];
  data: Record<string, any>[];
  selectable?: boolean;
  onSelectRow?: (selectedIds: string[]) => void;
  pageSize?: number;
  className?: string;
}
export declare const BdsDataTable: React.FC<BdsDataTableProps>;

export interface BdsProcessStep {
  id: string | number;
  title: string;
  actor?: string;
  timestamp?: string;
  status: 'completed' | 'in_progress' | 'pending' | 'rejected';
  message?: string;
}
export interface BdsProcessTimelineProps {
  steps: BdsProcessStep[];
  orientation?: 'vertical' | 'horizontal';
  className?: string;
}
export declare const BdsProcessTimeline: React.FC<BdsProcessTimelineProps>;

export interface BdsFilterBarProps {
  onSearch?: (filters: Record<string, any>) => void;
  onReset?: () => void;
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
