import React, { useState } from 'react';
import { Shield, Command, Terminal, Layers, Activity, Cpu, Database, ChevronRight, Menu, X } from 'lucide-react';
import { cn } from '../../utils/cn';
import BdsStatusBeacon from '../Monitoring/BdsStatusBeacon';

const DEFAULT_NAV_ITEMS = [
  { id: 'overview', label: 'Executive Cockpit', icon: Layers, badge: null },
  { id: 'sap-erp', label: 'SAP S/4HANA Ledger', icon: Database, badge: 'Fiori' },
  { id: 'sentinel', label: 'Sentinel Telemetry', icon: Activity, badge: 'LIVE' },
  { id: 'clean-studio', label: 'Clean ABAP Studio', icon: Cpu, badge: 'AI' },
  { id: 'audit-logs', label: 'RFC Audit Console', icon: Terminal, badge: null }
];

/**
 * BdsAppShell (Blueward Enterprise Workspace Navigation & Command Shell)
 * Provides a unified Sapphire Dark / Pure White enterprise frame for AgentBlueS & Sentinel.
 */
export default function BdsAppShell({
  appName = 'BLUEWARD ENTERPRISE',
  appSubtitle = 'SAP Clean Core & AIOps Suite',
  environment = 'PRD-S4HANA-01',
  systemStatus = 'online',
  navItems = DEFAULT_NAV_ITEMS,
  activeNavId = 'overview',
  onNavChange,
  onCommandTrigger,
  headerActions,
  children,
  className = ''
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelectNav = (id) => {
    setMobileMenuOpen(false);
    if (onNavChange) onNavChange(id);
  };

  return (
    <div
      className={cn(
        'relative rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-[#F8FAFC] dark:bg-[#060B18] overflow-hidden shadow-bds-elevated grid grid-cols-1 lg:grid-cols-12 min-h-[420px]',
        className
      )}
    >
      {/* Mobile Slide-Over Backdrop */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Left Sapphire Sidebar (Drawer on < lg, Persistent Sidebar on lg+) */}
      <aside
        className={cn(
          'bg-[#0B132B] text-slate-200 border-r border-[#1C284E] flex flex-col justify-between p-4 transition-transform duration-200',
          'fixed inset-y-0 left-0 z-50 w-64 max-w-[82vw] lg:static lg:z-auto lg:w-auto lg:max-w-none lg:col-span-3 xl:col-span-2 lg:translate-x-0',
          mobileMenuOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        )}
      >
        <div className="space-y-5 overflow-y-auto">
          {/* Brand Signature */}
          <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#1C284E]">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-[#0066FF] text-white flex items-center justify-center font-bold shadow-sm shrink-0">
                <Shield className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-extrabold tracking-tight text-white truncate">
                  {appName}
                </div>
                <div className="text-[10px] font-mono text-[#00C2FF] truncate">
                  {appSubtitle}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation"
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#111C3D]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon || Layers;
              const isActive = item.id === activeNavId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectNav(item.id)}
                  className={cn(
                    'w-full px-3 py-2.5 lg:py-2 rounded-lg text-xs font-semibold flex items-center justify-between transition',
                    isActive
                      ? 'bg-[#0066FF] text-white shadow-sm'
                      : 'text-slate-400 hover:bg-[#111C3D] hover:text-slate-100'
                  )}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge && (
                    <span
                      className={cn(
                        'px-1.5 py-0.5 rounded font-mono text-[9px] font-bold shrink-0',
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-[#111C3D] text-[#00C2FF] border border-[#1C284E]'
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Environment Footer */}
        <div className="pt-4 mt-6 border-t border-[#1C284E] space-y-2">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>ENV INSTANCE</span>
            <span className="text-[#00C2FF] font-bold">{environment}</span>
          </div>
          <BdsStatusBeacon status={systemStatus} label="RFC & Sentinel Bridge" size="sm" className="w-full justify-center" />
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="lg:col-span-9 xl:col-span-10 flex flex-col min-w-0">
        {/* Top Command Header */}
        <header className="px-3.5 sm:px-5 py-3 bg-white dark:bg-[#0B132B] border-b border-slate-200 dark:border-[#1C284E] flex flex-wrap items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-medium min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-1.5 -ml-1 rounded-lg border border-slate-200 dark:border-[#1C284E] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#111C3D]"
            >
              <Menu className="w-4 h-4" />
            </button>
            <span className="hidden sm:inline font-mono text-[11px] font-bold text-[#0066FF] dark:text-[#00C2FF]">
              {environment}
            </span>
            <ChevronRight className="hidden sm:inline w-3.5 h-3.5 text-slate-400" />
            <span className="font-bold text-slate-900 dark:text-white truncate">
              {navItems.find((n) => n.id === activeNavId)?.label || 'Workspace'}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {onCommandTrigger && (
              <button
                type="button"
                onClick={onCommandTrigger}
                className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] hover:border-[#0066FF] dark:hover:border-[#00C2FF] text-slate-500 dark:text-slate-400 text-xs flex items-center gap-3 transition"
              >
                <span className="inline-flex items-center gap-1.5">
                  <Command className="w-3.5 h-3.5 text-[#0066FF] dark:text-[#00C2FF]" />
                  <span>Search T-Code, PO, or CBO...</span>
                </span>
                <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-[#111C3D] border border-slate-200 dark:border-[#1C284E] font-mono text-[10px] font-bold text-slate-600 dark:text-slate-300">
                  Ctrl+K
                </kbd>
              </button>
            )}
            {headerActions}
          </div>
        </header>

        {/* Workspace Canvas */}
        <div className="p-5 flex-1 bg-[#F8FAFC] dark:bg-[#060B18]">
          {children}
        </div>
      </div>
    </div>
  );
}
