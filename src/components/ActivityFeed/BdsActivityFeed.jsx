import React from 'react';
import { Clock, CheckCircle2, AlertCircle, FileText, User } from 'lucide-react';

/**
 * BdsActivityFeed (Dashboard Real-time Event & Audit Stream)
 */
export default function BdsActivityFeed({
  title = 'System Activity & Audit Stream',
  items = [
    { id: 1, user: 'Admin (System)', action: 'Automated nightly database backup completed', time: '5m ago', type: 'success' },
    { id: 2, user: 'Sarah Jenkins', action: 'Approved purchase invoice #INV-2026-901', time: '24m ago', type: 'info' },
    { id: 3, user: 'AI Sentinel', action: 'High memory spike detected on Node-04', time: '1h ago', type: 'warning' },
    { id: 4, user: 'Michael Chang', action: 'Deployed release v1.2.0 to Staging', time: '3h ago', type: 'info' }
  ],
  maxHeight = '360px',
  className = ''
}) {
  const getTypeDot = (t) => {
    switch (t) {
      case 'success':
        return 'bg-emerald-500 ring-4 ring-emerald-50 dark:ring-emerald-950/60';
      case 'warning':
        return 'bg-amber-500 ring-4 ring-amber-50 dark:ring-amber-950/60';
      case 'error':
        return 'bg-rose-500 ring-4 ring-rose-50 dark:ring-rose-950/60';
      default:
        return 'bg-blue-600 ring-4 ring-blue-50 dark:ring-blue-950/60';
    }
  };

  return (
    <div className={`p-5 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm flex flex-col ${className}`}>
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200">
          {title}
        </h3>
        <span className="text-[10px] font-mono text-slate-400">Live Telemetry</span>
      </div>

      <div className="overflow-y-auto space-y-4 pr-1" style={{ maxHeight }}>
        {items.map((item) => (
          <div key={item.id} className="flex items-start gap-3 group">
            <span className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${getTypeDot(item.type)}`} />

            <div className="flex-1 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-slate-800 dark:text-slate-200 font-sans">
                  {item.user}
                </span>
                <span className="text-[10px] text-slate-400 font-mono shrink-0">
                  {item.time}
                </span>
              </div>
              <p className="text-slate-600 dark:text-slate-400 text-[11px] mt-0.5 leading-relaxed">
                {item.action}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
