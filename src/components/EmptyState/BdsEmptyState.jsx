import React from 'react';
import { Inbox } from 'lucide-react';

/**
 * BdsEmptyState (Clean Enterprise Zero-Data View)
 */
export default function BdsEmptyState({
  title = 'No Records Found',
  description = 'No telemetry or ERP transaction records match the active filter criteria.',
  icon: Icon = Inbox,
  action,
  className = ''
}) {
  return (
    <div className={`p-10 rounded-[var(--bds-radius,10px)] border border-dashed border-slate-200 dark:border-[#1C284E] bg-slate-50/50 dark:bg-[#060B18]/60 text-center flex flex-col items-center justify-center space-y-3 ${className}`}>
      <div className="w-11 h-11 rounded-xl bg-slate-100 dark:bg-[#111C3D] border border-slate-200/80 dark:border-[#1C284E] text-[#0066FF] dark:text-[#00C2FF] flex items-center justify-center">
        <Icon className="w-5 h-5" />
      </div>

      <div className="max-w-sm">
        <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 tracking-tight">
          {title}
        </h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
          {description}
        </p>
      </div>

      {action && <div className="pt-2">{action}</div>}
    </div>
  );
}
