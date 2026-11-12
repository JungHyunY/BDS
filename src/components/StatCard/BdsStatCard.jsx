import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

/**
 * BdsStatCard (Dashboard KPI & Metric Card)
 */
export default function BdsStatCard({
  title = 'Total Revenue',
  value = '$42,890',
  change = '+12.5%',
  changeType = 'increase', // 'increase' | 'decrease' | 'neutral'
  changePeriod = 'vs last month',
  icon: Icon,
  iconColor = 'blue', // 'blue' | 'cyan' | 'emerald' | 'amber' | 'rose' | 'marker'
  progress,
  sparklineData = [],
  className = ''
}) {
  const getIconStyles = (c) => {
    switch (c) {
      case 'emerald':
        return 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 border-emerald-200/80 dark:border-emerald-800/70';
      case 'amber':
        return 'bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400 border-amber-200/80 dark:border-amber-800/70';
      case 'cyan':
      case 'purple':
        return 'bg-cyan-50 text-cyan-700 dark:bg-[#00C2FF]/15 dark:text-[#00C2FF] border-cyan-200/80 dark:border-[#00C2FF]/35';
      case 'marker':
        return 'bg-[#FFF4ED] text-[#FF6F1E] dark:bg-[#FF6F1E]/15 dark:text-[#FF6F1E] border-[#FF6F1E]/30';
      case 'rose':
        return 'bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 border-rose-200/80 dark:border-rose-800/70';
      default:
        return 'bg-[#EFF6FF] text-[#0066FF] dark:bg-[#0066FF]/15 dark:text-[#38BDF8] border-[#BFDBFE] dark:border-[#0066FF]/35';
    }
  };

  const getChangeBadge = (type) => {
    switch (type) {
      case 'increase':
        return {
          cls: 'text-emerald-700 bg-emerald-50 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-800/60',
          icon: <TrendingUp className="w-3 h-3" />
        };
      case 'decrease':
        return {
          cls: 'text-rose-700 bg-rose-50 dark:bg-rose-950/60 dark:text-rose-400 border border-rose-200/70 dark:border-rose-800/60',
          icon: <TrendingDown className="w-3 h-3" />
        };
      default:
        return {
          cls: 'text-slate-600 bg-slate-100 dark:bg-[#111C3D] dark:text-slate-400 border border-slate-200 dark:border-[#1C284E]',
          icon: <Minus className="w-3 h-3" />
        };
    }
  };

  const badge = getChangeBadge(changeType);

  return (
    <div className={`p-5 rounded-[var(--bds-radius,10px)] border bg-white dark:bg-[#0B132B] border-slate-200 dark:border-[#1C284E] shadow-bds-card hover:border-[#0066FF]/40 dark:hover:border-[#00C2FF]/40 transition-all flex flex-col justify-between ${className}`}>
      {/* Header Row */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
            {title}
          </span>
          <h4 className="text-2xl font-extrabold font-mono text-slate-900 dark:text-white mt-1.5 tracking-tight tabular-nums">
            {value}
          </h4>
        </div>

        {Icon && (
          <div className={`p-2.5 rounded-lg border shrink-0 ${getIconStyles(iconColor)}`}>
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      {/* Sparkline Bar Chart (Optional) */}
      {sparklineData.length > 0 && (
        <div className="flex items-end gap-1 h-9 mt-4 pt-2">
          {sparklineData.map((val, idx) => {
            const max = Math.max(...sparklineData, 1);
            const heightPct = Math.max(15, Math.round((val / max) * 100));
            return (
              <div
                key={idx}
                className="flex-1 rounded-t bg-[#0066FF]/20 dark:bg-[#00C2FF]/20 hover:bg-[#0066FF] dark:hover:bg-[#00C2FF] transition-all"
                style={{ height: `${heightPct}%` }}
                title={`${val}`}
              />
            );
          })}
        </div>
      )}

      {/* Progress Bar (Optional) */}
      {typeof progress === 'number' && (
        <div className="mt-4 space-y-1">
          <div className="flex justify-between text-[10px] font-mono text-slate-400 tabular-nums">
            <span>Utilization</span>
            <span className="font-bold text-slate-700 dark:text-slate-300">{progress}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 dark:bg-[#060B18] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#0066FF] dark:bg-[#00C2FF] rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
            />
          </div>
        </div>
      )}

      {/* Footer Change Row */}
      {change && (
        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-slate-100 dark:border-[#1C284E]">
          <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono font-bold tabular-nums ${badge.cls}`}>
            {badge.icon}
            {change}
          </span>
          <span className="text-[11px] text-slate-400 font-medium">{changePeriod}</span>
        </div>
      )}
    </div>
  );
}
