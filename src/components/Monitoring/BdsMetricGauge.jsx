import React from 'react';

/**
 * BdsMetricGauge
 * Circular & Linear Gauge Widget for monitoring resource utilization & threshold tracking.
 */
export default function BdsMetricGauge({
  label = 'Resource Usage',
  value = 65,
  min = 0,
  max = 100,
  unit = '%',
  thresholds = { warning: 70, critical: 85 },
  variant = 'circular', // 'circular' | 'linear'
  size = 120, // for circular
  subtext,
  icon: Icon,
  className = '',
}) {
  const normalized = Math.min(Math.max(value, min), max);
  const percentage = Math.round(((normalized - min) / (max - min)) * 100);

  // Status color based on thresholds
  let statusColor = 'emerald';
  let strokeColor = '#10B981'; // emerald-500
  let textColor = 'text-emerald-700 dark:text-emerald-400';
  let badgeBg = 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:border-emerald-800';

  if (percentage >= thresholds.critical) {
    statusColor = 'rose';
    strokeColor = '#F43F5E'; // rose-500
    textColor = 'text-rose-700 dark:text-rose-400';
    badgeBg = 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:border-rose-800';
  } else if (percentage >= thresholds.warning) {
    statusColor = 'amber';
    strokeColor = '#F59E0B'; // amber-500
    textColor = 'text-amber-700 dark:text-amber-400';
    badgeBg = 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:border-amber-800';
  }

  // Circular calculations
  const strokeWidth = 9;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  // Use 270 degree arc for gauge look
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  if (variant === 'linear') {
    return (
      <div className={`p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xs ${className}`}>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            {Icon && <Icon className="w-4 h-4 text-slate-500" />}
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 font-sans">{label}</span>
          </div>
          <span className={`font-mono text-xs font-bold px-2 py-0.5 rounded-md border ${badgeBg}`}>
            {value}{unit}
          </span>
        </div>
        <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 rounded-full ${
              statusColor === 'rose'
                ? 'bg-rose-500'
                : statusColor === 'amber'
                ? 'bg-amber-500'
                : 'bg-emerald-500'
            }`}
            style={{ width: `${percentage}%` }}
          />
        </div>
        <div className="flex justify-between items-center mt-2 text-[11px] text-slate-400 font-mono">
          <span>{min}{unit}</span>
          {subtext && <span className="font-sans text-slate-500">{subtext}</span>}
          <span>{max}{unit}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center justify-center p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xs ${className}`}>
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className="text-slate-100 dark:text-slate-800"
            fill="transparent"
          />
          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className={`font-mono font-extrabold text-xl tracking-tight ${textColor}`}>
            {value}
            <span className="text-xs font-semibold ml-0.5 opacity-80">{unit}</span>
          </span>
          {Icon && <Icon className="w-3.5 h-3.5 text-slate-400 mt-0.5" />}
        </div>
      </div>
      <div className="mt-2 text-center">
        <div className="text-xs font-bold text-slate-800 dark:text-slate-200 font-sans">{label}</div>
        {subtext && <div className="text-[11px] text-slate-400 font-mono mt-0.5">{subtext}</div>}
      </div>
    </div>
  );
}
