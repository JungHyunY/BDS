import React from 'react';

/**
 * BdsTabs (Enterprise Segmented Tabs & Tab Bars)
 */
export default function BdsTabs({
  tabs,
  items,
  activeTab,
  onChange,
  variant = 'pills', // 'pills' | 'underline' | 'boxed'
  className = ''
}) {
  const tabList = tabs || items || [
    { id: 'overview', label: 'Overview', count: null },
    { id: 'analytics', label: 'Analytics', count: '12' },
    { id: 'reports', label: 'Reports', count: null },
    { id: 'settings', label: 'Settings', count: null }
  ];

  if (variant === 'underline') {
    return (
      <div className={`flex items-center gap-6 border-b border-slate-200 dark:border-[#1C284E] ${className}`}>
        {tabList.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange && onChange(tab.id)}
              className={`pb-3 text-xs font-bold transition-all relative flex items-center gap-2 ${
                isActive
                  ? 'text-[#0066FF] dark:text-[#00C2FF]'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              <span>{tab.label}</span>
              {tab.count !== null && tab.count !== undefined && (
                <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono tabular-nums ${
                  isActive
                    ? 'bg-[#EFF6FF] text-[#0066FF] dark:bg-[#0066FF]/20 dark:text-[#00C2FF]'
                    : 'bg-slate-100 text-slate-500 dark:bg-[#111C3D] dark:text-slate-400'
                }`}>
                  {tab.count}
                </span>
              )}
              {isActive && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0066FF] dark:bg-[#00C2FF]" />
              )}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-1 p-1 bg-slate-100 dark:bg-[#060B18] rounded-[var(--bds-radius,10px)] border border-slate-200/80 dark:border-[#1C284E] ${className}`}>
      {tabList.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange && onChange(tab.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              isActive
                ? 'bg-white dark:bg-[#111C3D] text-[#0066FF] dark:text-[#00C2FF] shadow-sm border border-slate-200/60 dark:border-[#263563]'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
            }`}
          >
            <span>{tab.label}</span>
            {tab.count !== null && tab.count !== undefined && (
              <span className="px-1.5 py-0.5 rounded text-[10px] font-mono tabular-nums bg-[#EFF6FF] text-[#0066FF] dark:bg-[#0066FF]/20 dark:text-[#00C2FF]">
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
