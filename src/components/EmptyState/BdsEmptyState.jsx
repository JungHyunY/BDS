import React from 'react';
import { Database, FolderOpen, Inbox, Search } from 'lucide-react';

/**
 * BdsEmptyState (Clean Enterprise Zero-Data View)
 */
export default function BdsEmptyState({
  title = 'No Data Available',
  description = 'There are currently no items matching your filter criteria.',
  icon: Icon = Inbox,
  action,
  className = ''
}) {
  return (
    <div className={`p-10 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-center flex flex-col items-center justify-center space-y-3 ${className}`}>
      <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800/80 text-slate-400 dark:text-slate-500 flex items-center justify-center shadow-inner">
        <Icon className="w-6 h-6" />
      </div>

      <div className="max-w-sm">
        <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">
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
