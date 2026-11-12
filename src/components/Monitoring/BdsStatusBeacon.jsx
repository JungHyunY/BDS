import React from 'react';

/**
 * BdsStatusBeacon
 * Monitoring Status Beacon with optional real-time pulse animation.
 * Ideal for infrastructure, SAP RFC connections, and health overview tiles.
 */

const STATUS_CONFIGS = {
  online: {
    dot: 'bg-emerald-500',
    ring: 'bg-emerald-400',
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-400 dark:border-emerald-800',
    defaultLabel: '정상 가동',
  },
  warning: {
    dot: 'bg-amber-500',
    ring: 'bg-amber-400',
    badge: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-400 dark:border-amber-800',
    defaultLabel: '경고',
  },
  critical: {
    dot: 'bg-rose-500',
    ring: 'bg-rose-400',
    badge: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-400 dark:border-rose-800',
    defaultLabel: '위험 / 중단',
  },
  busy: {
    dot: 'bg-blue-500',
    ring: 'bg-blue-400',
    badge: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-400 dark:border-blue-800',
    defaultLabel: '처리 중',
  },
  maintenance: {
    dot: 'bg-purple-500',
    ring: 'bg-purple-400',
    badge: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/60 dark:text-purple-400 dark:border-purple-800',
    defaultLabel: '점검 중',
  },
  offline: {
    dot: 'bg-slate-400',
    ring: 'bg-slate-300',
    badge: 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700',
    defaultLabel: '연결 끊김',
  },
};

const SIZES = {
  sm: { dot: 'w-2 h-2', ping: 'w-2 h-2', text: 'text-[11px]' },
  md: { dot: 'w-2.5 h-2.5', ping: 'w-2.5 h-2.5', text: 'text-xs' },
  lg: { dot: 'w-3 h-3', ping: 'w-3 h-3', text: 'text-sm' },
};

export default function BdsStatusBeacon({
  status = 'online',
  label,
  pulse = true,
  size = 'md',
  metric,
  variant = 'badge', // 'badge' | 'inline' | 'dot-only'
  className = '',
}) {
  const cfg = STATUS_CONFIGS[status] || STATUS_CONFIGS.online;
  const s = SIZES[size] || SIZES.md;
  const displayLabel = label !== undefined ? label : cfg.defaultLabel;
  const shouldPulse = pulse && status !== 'offline';

  if (variant === 'dot-only') {
    return (
      <span className={`relative inline-flex items-center justify-center ${className}`} title={displayLabel}>
        {shouldPulse && (
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${cfg.ring} opacity-75`} />
        )}
        <span className={`relative inline-flex rounded-full ${s.dot} ${cfg.dot}`} />
      </span>
    );
  }

  if (variant === 'inline') {
    return (
      <div className={`inline-flex items-center gap-2 ${s.text} font-medium text-slate-700 dark:text-slate-200 ${className}`}>
        <span className="relative flex items-center justify-center">
          {shouldPulse && (
            <span className={`animate-ping absolute inline-flex ${s.ping} rounded-full ${cfg.ring} opacity-75`} />
          )}
          <span className={`relative inline-flex rounded-full ${s.dot} ${cfg.dot}`} />
        </span>
        {displayLabel && <span>{displayLabel}</span>}
        {metric && (
          <span className="font-mono text-[11px] text-slate-400 font-semibold ml-0.5">({metric})</span>
        )}
      </div>
    );
  }

  // default 'badge' style
  return (
    <div
      className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full border ${cfg.badge} ${s.text} font-semibold transition-all ${className}`}
    >
      <span className="relative flex items-center justify-center">
        {shouldPulse && (
          <span className={`animate-ping absolute inline-flex ${s.ping} rounded-full ${cfg.ring} opacity-75`} />
        )}
        <span className={`relative inline-flex rounded-full ${s.dot} ${cfg.dot}`} />
      </span>
      {displayLabel && <span>{displayLabel}</span>}
      {metric && (
        <span className="font-mono text-[10px] opacity-80 pl-1 border-l border-current/20 font-bold">
          {metric}
        </span>
      )}
    </div>
  );
}
