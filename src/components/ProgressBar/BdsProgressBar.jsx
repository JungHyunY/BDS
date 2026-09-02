import React from 'react';

/**
 * BdsProgressBar (Dashboard Progress & Threshold Indicator)
 */
export default function BdsProgressBar({
  value = 65,
  max = 100,
  label,
  showValue = true,
  size = 'md', // 'sm' | 'md' | 'lg'
  variant = 'primary', // 'primary' | 'success' | 'warning' | 'danger' | 'gradient'
  striped = false,
  animated = false,
  className = ''
}) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  const heightStyles = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4 text-[10px]'
  };

  const getVariantStyles = (v) => {
    switch (v) {
      case 'success':
        return 'bg-emerald-500';
      case 'warning':
        return 'bg-amber-500';
      case 'danger':
        return 'bg-rose-500';
      case 'gradient':
        return 'bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400';
      default:
        return 'bg-blue-600 dark:bg-blue-500';
    }
  };

  return (
    <div className={`space-y-1.5 ${className}`}>
      {(label || showValue) && (
        <div className="flex items-center justify-between text-xs">
          {label && <span className="font-semibold text-slate-700 dark:text-slate-300">{label}</span>}
          {showValue && (
            <span className="font-mono font-bold text-slate-500 dark:text-slate-400">
              {percentage.toFixed(0)}%
            </span>
          )}
        </div>
      )}

      <div className={`w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden ${heightStyles[size]} border border-slate-200/60 dark:border-slate-800/80`}>
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out flex items-center justify-center font-bold font-mono text-white ${getVariantStyles(variant)} ${
            animated ? 'animate-pulse' : ''
          }`}
          style={{ width: `${percentage}%` }}
        >
          {size === 'lg' && percentage > 15 && `${percentage.toFixed(0)}%`}
        </div>
      </div>
    </div>
  );
}
