import React from 'react';

/**
 * BdsProgressBar (Dashboard Metric & Task Progress Gauge)
 */
export default function BdsProgressBar({
  value = 65,
  max = 100,
  label,
  showValue = true,
  size = 'md', // 'sm' | 'md' | 'lg'
  variant = 'primary', // 'primary' | 'success' | 'warning' | 'danger' | 'gradient'
  animated = false,
  className = ''
}) {
  const pct = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  const sizeStyles = {
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3'
  };

  const variantStyles = {
    primary: 'bg-[#0066FF]',
    success: 'bg-emerald-500',
    warning: 'bg-amber-500',
    danger: 'bg-rose-500',
    gradient: 'bg-gradient-to-r from-[#0066FF] to-[#00C2FF]'
  };

  return (
    <div className={`w-full space-y-1.5 ${className}`}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-xs">
          {label && <span className="font-semibold text-slate-700 dark:text-slate-300">{label}</span>}
          {showValue && (
            <span className="font-mono font-bold text-slate-900 dark:text-white tabular-nums">
              {pct}%
            </span>
          )}
        </div>
      )}

      <div className={`w-full bg-slate-100 dark:bg-[#060B18] border border-slate-200/60 dark:border-[#1C284E] rounded-full overflow-hidden ${sizeStyles[size]}`}>
        <div
          className={`h-full rounded-full transition-all duration-500 ${variantStyles[variant] || variantStyles.primary} ${
            animated ? 'animate-pulse' : ''
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
