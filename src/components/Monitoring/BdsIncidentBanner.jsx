import React from 'react';
import { AlertCircle, AlertTriangle, Info, CheckCircle2, X, ArrowRight } from 'lucide-react';

/**
 * BdsIncidentBanner
 * High-visibility monitoring incident / alert banner with pulse beacon.
 */

const SEVERITY_CONFIGS = {
  critical: {
    bg: 'bg-rose-50 border-rose-200 dark:bg-rose-950/70 dark:border-rose-900',
    text: 'text-rose-900 dark:text-rose-100',
    iconColor: 'text-rose-600 dark:text-rose-400',
    badge: 'bg-rose-600 text-white',
    icon: AlertCircle,
    defaultTitle: '긴급 시스템 장애',
  },
  warning: {
    bg: 'bg-amber-50 border-amber-200 dark:bg-amber-950/70 dark:border-amber-900',
    text: 'text-amber-900 dark:text-amber-100',
    iconColor: 'text-amber-600 dark:text-amber-400',
    badge: 'bg-amber-600 text-white',
    icon: AlertTriangle,
    defaultTitle: '성능 지연 경고',
  },
  info: {
    bg: 'bg-blue-50 border-blue-200 dark:bg-blue-950/70 dark:border-blue-900',
    text: 'text-blue-900 dark:text-blue-100',
    iconColor: 'text-blue-600 dark:text-blue-400',
    badge: 'bg-blue-600 text-white',
    icon: Info,
    defaultTitle: '시스템 공지',
  },
  success: {
    bg: 'bg-emerald-50 border-emerald-200 dark:bg-emerald-950/70 dark:border-emerald-900',
    text: 'text-emerald-900 dark:text-emerald-100',
    iconColor: 'text-emerald-600 dark:text-emerald-400',
    badge: 'bg-emerald-600 text-white',
    icon: CheckCircle2,
    defaultTitle: '정상 복구 완료',
  },
};

export default function BdsIncidentBanner({
  severity = 'critical',
  title,
  message = 'SAP RFC 통신 모듈 지연(>500ms)이 감지되었습니다.',
  timestamp = '방금 전',
  actionText,
  onAction,
  onDismiss,
  className = '',
}) {
  const cfg = SEVERITY_CONFIGS[severity] || SEVERITY_CONFIGS.critical;
  const Icon = cfg.icon;

  return (
    <div
      className={`border rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs ${cfg.bg} ${className}`}
    >
      <div className="flex items-start sm:items-center gap-3">
        <div className={`p-1.5 rounded-lg shrink-0 ${cfg.iconColor} bg-white dark:bg-slate-900 shadow-2xs`}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded-full uppercase tracking-wider ${cfg.badge}`}>
              {severity}
            </span>
            <span className={`text-xs font-bold font-sans ${cfg.text}`}>
              {title || cfg.defaultTitle}
            </span>
            {timestamp && (
              <span className="text-[11px] font-mono opacity-60 text-slate-500 dark:text-slate-400">
                · {timestamp}
              </span>
            )}
          </div>
          <p className="text-xs font-medium text-slate-700 dark:text-slate-300 mt-1 font-sans">
            {message}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
        {actionText && onAction && (
          <button
            onClick={onAction}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold bg-white dark:bg-slate-900 border border-current/20 hover:bg-slate-50 cursor-pointer transition-colors shadow-2xs"
          >
            <span>{actionText}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-black/5 dark:hover:bg-white/5 cursor-pointer transition-colors"
            title="닫기"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
