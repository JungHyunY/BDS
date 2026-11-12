import React from 'react';
import { cn } from '../../utils/cn';

const variantStyles = {
  brand:
    'bg-[#EFF6FF] text-[#0066FF] border-[#BFDBFE] dark:bg-[#0066FF]/15 dark:text-[#38BDF8] dark:border-[#0066FF]/35',
  forward:
    'bg-cyan-50 text-cyan-800 border-cyan-200 dark:bg-[#00C2FF]/15 dark:text-[#00C2FF] dark:border-[#00C2FF]/35',
  success:
    'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border-emerald-800/70',
  warning:
    'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-400 dark:border-amber-800/70',
  danger:
    'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-400 dark:border-rose-800/70',
  neutral:
    'bg-slate-100 text-slate-700 border-slate-200 dark:bg-[#111C3D] dark:text-slate-300 dark:border-[#1C284E]',
  marker:
    'bg-[#FFF4ED] text-[#CE500A] border-[#FF6F1E]/30 dark:bg-[#FF6F1E]/15 dark:text-[#FF6F1E] dark:border-[#FF6F1E]/35',
};

const dotColors = {
  brand: 'bg-[#0066FF] dark:bg-[#38BDF8]',
  forward: 'bg-[#00C2FF]',
  success: 'bg-emerald-500',
  warning: 'bg-amber-500',
  danger: 'bg-rose-500',
  neutral: 'bg-slate-400',
  marker: 'bg-[#FF6F1E]',
};

export default function BdsBadge({
  children,
  variant = 'brand',
  size = 'sm',
  icon: Icon,
  dot = false,
  className = '',
  ...props
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center font-semibold border rounded-md transition-colors select-none',
        size === 'sm' ? 'px-2 py-0.5 text-[10px] gap-1' : 'px-2.5 py-1 text-xs gap-1.5',
        variantStyles[variant] || variantStyles.brand,
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            'w-1.5 h-1.5 rounded-full shrink-0',
            dotColors[variant] || dotColors.brand
          )}
        />
      )}
      {Icon && <Icon className="w-3 h-3 shrink-0" />}
      {children}
    </span>
  );
}
