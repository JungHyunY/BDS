import React, { createContext, useCallback, useContext, useState } from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';
import { cn } from '../../utils/cn';

const ToastContext = createContext(null);

const VARIANT_STYLES = {
  info: {
    icon: Info,
    iconClass: 'text-[#0066FF] dark:text-sky-400',
    border: 'border-slate-200 dark:border-[#1C284E]',
  },
  success: {
    icon: CheckCircle2,
    iconClass: 'text-emerald-600 dark:text-emerald-400',
    border: 'border-emerald-200 dark:border-emerald-500/30',
  },
  warning: {
    icon: AlertTriangle,
    iconClass: 'text-amber-600 dark:text-amber-400',
    border: 'border-amber-200 dark:border-amber-500/30',
  },
  error: {
    icon: XCircle,
    iconClass: 'text-rose-600 dark:text-rose-400',
    border: 'border-rose-200 dark:border-rose-500/30',
  },
};

export function BdsToastProvider({ children, maxToasts = 5, position = 'bottom-right' }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = useCallback(({ title, description, variant = 'info', duration = 4000 }) => {
    const id = `bds_toast_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-(maxToasts - 1)), { id, title, description, variant }]);
    if (duration > 0) {
      setTimeout(() => dismiss(id), duration);
    }
    return id;
  }, [dismiss, maxToasts]);

  const posClass =
    position === 'top-right' ? 'top-4 right-4' :
    position === 'top-center' ? 'top-4 left-1/2 -translate-x-1/2' :
    position === 'bottom-left' ? 'bottom-4 left-4' : 'bottom-4 right-4';

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}
      <div
        role="region"
        aria-label="Notifications"
        className={cn('fixed z-[100] flex flex-col gap-2 w-80 max-w-[calc(100vw-2rem)] pointer-events-none', posClass)}
      >
        {toasts.map((item) => {
          const cfg = VARIANT_STYLES[item.variant] || VARIANT_STYLES.info;
          const Icon = cfg.icon;
          return (
            <div
              key={item.id}
              role="status"
              className={cn(
                'pointer-events-auto flex items-start gap-2.5 rounded-lg border bg-white dark:bg-[#0B132B] px-3.5 py-3 shadow-lg',
                cfg.border
              )}
            >
              <Icon className={cn('w-4 h-4 mt-0.5 shrink-0', cfg.iconClass)} />
              <div className="flex-1 min-w-0">
                {item.title && (
                  <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                    {item.title}
                  </div>
                )}
                {item.description && (
                  <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
                    {item.description}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => dismiss(item.id)}
                aria-label="Dismiss notification"
                className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-0.5 rounded"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useBdsToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useBdsToast must be used within a BdsToastProvider');
  }
  return ctx;
}

export default BdsToastProvider;
