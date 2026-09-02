import React from 'react';
import { Info, CheckCircle2, AlertTriangle, XCircle, X } from 'lucide-react';

/**
 * BdsMessageStrip (SAP Fiori Contextual Notice & Alert Banner)
 */
export function BdsMessageStrip({
  type = 'info', // 'info' | 'success' | 'warning' | 'error'
  title,
  children = 'SAP S/4HANA Cloud synchronized 4,200 transaction records successfully.',
  onClose,
  actionButton,
  className = ''
}) {
  const getStyles = (t) => {
    switch (t) {
      case 'success':
        return {
          wrapper: 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200',
          icon: <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
        };
      case 'warning':
        return {
          wrapper: 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200',
          icon: <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
        };
      case 'error':
        return {
          wrapper: 'bg-rose-50 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200',
          icon: <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
        };
      default:
        return {
          wrapper: 'bg-blue-50 dark:bg-blue-950/60 border-blue-300 dark:border-blue-800 text-blue-900 dark:text-blue-200',
          icon: <Info className="w-4 h-4 text-blue-600 shrink-0" />
        };
    }
  };

  const style = getStyles(type);

  return (
    <div className={`p-3.5 rounded-xl border flex items-start justify-between gap-3 text-xs ${style.wrapper} ${className}`}>
      <div className="flex items-start gap-2.5 flex-1">
        {style.icon}
        <div>
          {title && <h5 className="font-bold text-xs mb-0.5">{title}</h5>}
          <div className="font-medium text-[11px] leading-relaxed">{children}</div>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {actionButton}
        {onClose && (
          <button onClick={onClose} className="p-1 rounded-lg opacity-60 hover:opacity-100 transition">
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
export default BdsMessageStrip;
