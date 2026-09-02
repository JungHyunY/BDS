import React from 'react';

export default function BdsCard({
  children,
  title,
  subtitle,
  icon: Icon,
  badge,
  action,
  className = '',
  headerClassName = '',
  bodyClassName = ''
}) {
  return (
    <div className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col ${className}`}>
      {(title || Icon || badge || action) && (
        <div className={`px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/40 ${headerClassName}`}>
          <div className="flex items-center gap-2.5">
            {Icon && (
              <div className="w-7 h-7 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                <Icon className="w-3.5 h-3.5" />
              </div>
            )}
            <div>
              <div className="flex items-center gap-2">
                {title && <h3 className="text-xs font-bold text-slate-900 dark:text-slate-200 uppercase tracking-wider">{title}</h3>}
                {badge}
              </div>
              {subtitle && <p className="text-[11px] text-slate-500 dark:text-slate-400">{subtitle}</p>}
            </div>
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className={`p-4 flex-1 ${bodyClassName}`}>
        {children}
      </div>
    </div>
  );
}
