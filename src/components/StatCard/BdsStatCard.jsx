import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

/**
 * BdsStatCard (Enterprise Dashboard KPI Metric Card)
 */
export default function BdsStatCard({
  title = 'Total Revenue',
  value = '₩ 248,500,000',
  change = '+14.2%',
  changeType = 'increase', // 'increase' | 'decrease' | 'neutral'
  changePeriod = 'vs last month',
  icon: Icon,
  iconColor = 'blue', // 'blue' | 'emerald' | 'amber' | 'purple' | 'rose'
  progress, // number 0~100 optional
  sparklineData = [35, 45, 40, 60, 55, 75, 70, 90], // optional
  className = ''
}) {
  const getIconStyles = (c) => {
    switch (c) {
      case 'emerald':
        return 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/80 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800';
      case 'amber':
        return 'bg-amber-50 text-amber-600 dark:bg-amber-950/80 dark:text-amber-400 border-amber-200 dark:border-amber-800';
      case 'rose':
        return 'bg-rose-50 text-rose-600 dark:bg-rose-950/80 dark:text-rose-400 border-rose-200 dark:border-rose-800';
      case 'purple':
        return 'bg-purple-50 text-purple-600 dark:bg-purple-950/80 dark:text-purple-400 border-purple-200 dark:border-purple-800';
      default:
        return 'bg-blue-50 text-blue-600 dark:bg-blue-950/80 dark:text-blue-400 border-blue-200 dark:border-blue-800';
    }
  };

  const getTrendBadge = (type) => {
    if (type === 'increase') {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-bold font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-900">
          <TrendingUp className="w-3 h-3" />
          {change}
        </span>
      );
    }
    if (type === 'decrease') {
      return (
        <span className="inline-flex items-center gap-1 text-[11px] font-bold font-mono text-rose-700 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 px-2 py-0.5 rounded-full border border-rose-200 dark:border-rose-900">
          <TrendingDown className="w-3 h-3" />
          {change}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-bold font-mono text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full border border-slate-200 dark:border-slate-700">
        <Minus className="w-3 h-3" />
        {change}
      </span>
    );
  };

  return (
    <div className={`p-5 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between ${className}`}>
      {/* Top Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
            {title}
          </span>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white font-mono mt-1 tracking-tight">
            {value}
          </h3>
        </div>

        {Icon && (
          <div className={`w-11 h-11 rounded-2xl flex items-center justify-center border shadow-sm ${getIconStyles(iconColor)}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      {/* Sparkline Visual (optional) */}
      {sparklineData && sparklineData.length > 0 && (
        <div className="h-9 flex items-end gap-1.5 my-3 pt-2">
          {sparklineData.map((val, idx) => {
            const maxVal = Math.max(...sparklineData);
            const heightPct = Math.max((val / maxVal) * 100, 15);
            return (
              <div
                key={idx}
                className="flex-1 bg-blue-100 dark:bg-blue-950 hover:bg-blue-500 dark:hover:bg-blue-400 rounded-t transition-all duration-200"
                style={{ height: `${heightPct}%` }}
                title={`Value: ${val}`}
              />
            );
          })}
        </div>
      )}

      {/* Progress Bar (optional) */}
      {typeof progress === 'number' && (
        <div className="my-3 space-y-1">
          <div className="flex justify-between text-[11px] font-mono text-slate-400">
            <span>Progress Target</span>
            <strong className="text-slate-700 dark:text-slate-200">{progress}%</strong>
          </div>
          <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 dark:bg-blue-500 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* Bottom Trend */}
      <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80 text-xs">
        {change && getTrendBadge(changeType)}
        {changePeriod && (
          <span className="text-[11px] text-slate-400 dark:text-slate-500">
            {changePeriod}
          </span>
        )}
      </div>
    </div>
  );
}
