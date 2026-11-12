import React from 'react';
import { cn } from '../../utils/cn';

const variantStyles = {
  default:
    'bg-white dark:bg-[#0B132B] border-slate-200/90 dark:border-[#1C284E] shadow-bds-card',
  flat:
    'bg-slate-50/80 dark:bg-[#060B18]/80 border-slate-200/70 dark:border-[#1C284E]/70',
  raised:
    'bg-white dark:bg-[#111C3D] border-slate-200 dark:border-[#263563] shadow-md',
  bordered:
    'bg-transparent border-slate-300 dark:border-[#1C284E]',
  tactile:
    'bg-[#FFFFFF] dark:bg-[#0B132B] border-[#E2E8F0] dark:border-[#1C284E] shadow-[0_1px_3px_0_rgba(6,11,24,0.08),0_1px_2px_0_rgba(6,11,24,0.04)]',
};

const topAccentStyles = {
  primary: 'border-t-2 border-t-[#0066FF]',
  electric: 'border-t-2 border-t-[#00C2FF]',
  marker: 'border-t-2 border-t-[#FF6F1E]',
  success: 'border-t-2 border-t-emerald-500',
  warning: 'border-t-2 border-t-amber-500',
  danger: 'border-t-2 border-t-rose-500',
};

export default function BdsCard({
  children,
  variant = 'default',
  topAccent,
  tag,
  hoverable = false,
  title,
  subtitle,
  icon: Icon,
  badge,
  action,
  className = '',
  headerClassName = '',
  bodyClassName = '',
  ...props
}) {
  return (
    <div
      className={cn(
        'rounded-[var(--bds-radius,10px)] border transition-all duration-200 overflow-hidden',
        variantStyles[variant] || variantStyles.default,
        topAccent && topAccentStyles[topAccent],
        hoverable &&
          'hover:border-[#0066FF]/50 dark:hover:border-[#00C2FF]/50 hover:shadow-md hover:-translate-y-0.5 cursor-pointer',
        className
      )}
      {...props}
    >
      {(title || Icon || badge || action || tag) && (
        <div
          className={cn(
            'px-5 py-3.5 border-b border-slate-100 dark:border-[#1C284E] flex items-center justify-between gap-4 bg-slate-50/40 dark:bg-[#111C3D]/40',
            headerClassName
          )}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            {Icon && (
              <div className="p-2 rounded-lg bg-[#0066FF]/10 dark:bg-[#0066FF]/20 text-[#0066FF] dark:text-[#00C2FF] shrink-0">
                <Icon className="w-4 h-4" />
              </div>
            )}
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                {tag && (
                  <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#060B18] border border-slate-200 dark:border-[#1C284E] font-mono text-[10px] font-bold text-[#0066FF] dark:text-[#00C2FF]">
                    {tag}
                  </span>
                )}
                {title && (
                  <h3 className="text-xs font-bold tracking-tight text-slate-900 dark:text-slate-100 truncate">
                    {title}
                  </h3>
                )}
              </div>
              {subtitle && (
                <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {badge}
            {action}
          </div>
        </div>
      )}
      <div className={cn('p-5', bodyClassName)}>{children}</div>
    </div>
  );
}
