import React from 'react';
import { cn } from '../../utils/cn';

const variantStyles = {
  primary:
    'bg-[#0066FF] hover:bg-[#0052CC] text-white shadow-sm border border-[#0052CC]/60 focus:ring-2 focus:ring-[#0066FF]/35',
  electric:
    'bg-[#00C2FF] hover:bg-[#00A8E0] text-[#060B18] font-bold shadow-sm border border-[#00C2FF]/80 focus:ring-2 focus:ring-[#00C2FF]/40',
  secondary:
    'bg-slate-100 hover:bg-slate-200 text-slate-800 dark:bg-[#111C3D] dark:hover:bg-[#1C284E] dark:text-slate-100 border border-slate-300 dark:border-[#263563]',
  outline:
    'border border-slate-300 dark:border-[#1C284E] hover:border-[#0066FF] dark:hover:border-[#00C2FF] hover:bg-slate-50 dark:hover:bg-[#111C3D] text-slate-700 dark:text-slate-200',
  ghost:
    'hover:bg-slate-100 dark:hover:bg-[#111C3D] text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white',
  danger:
    'bg-rose-600 hover:bg-rose-500 text-white shadow-sm border border-rose-500/40 focus:ring-2 focus:ring-rose-500/30',
  pill:
    'bg-blue-50 hover:bg-blue-100 text-[#0066FF] border border-blue-200 dark:bg-[#111C3D] dark:text-blue-300 rounded-[20px] shadow-xs font-bold tracking-tight',
  marker:
    'bg-[#FF6F1E] hover:bg-[#CE500A] text-white shadow-sm border border-[#CE500A]/40 focus:ring-2 focus:ring-[#FF6F1E]/30',
};

const sizeStyles = {
  sm: 'px-2.5 py-1.5 text-xs gap-1.5',
  md: 'px-4 py-2 text-xs gap-2',
  lg: 'px-5 py-2.5 text-sm gap-2.5',
};

export default function BdsButton({
  children,
  variant = 'primary',
  size = 'md',
  shape = 'default',
  icon: Icon,
  loading = false,
  disabled = false,
  className = '',
  ...props
}) {
  const isPill = shape === 'pill' || variant === 'pill';

  return (
    <button
      disabled={disabled || loading}
      className={cn(
        'inline-flex items-center justify-center font-semibold transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none select-none whitespace-nowrap shrink-0',
        isPill ? 'rounded-[20px]' : 'rounded-[var(--bds-radius,10px)]',
        variantStyles[variant] || variantStyles.primary,
        sizeStyles[size] || sizeStyles.md,
        className
      )}
      {...props}
    >
      {loading ? (
        <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
      ) : Icon ? (
        <Icon className="w-4 h-4 shrink-0" />
      ) : null}
      {children}
    </button>
  );
}
