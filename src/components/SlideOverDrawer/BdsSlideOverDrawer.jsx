import React, { useEffect, useCallback } from 'react';
import { X, Shield, Terminal } from 'lucide-react';

/**
 * BdsSlideOverDrawer (Astryx Primitive for SOC Threat Drill-Down & SAP Object Inspector)
 * Features slide-over animation, backdrop blur, ESC key closing, and high-density sapphire styling.
 */
export function BdsSlideOverDrawer({
  isOpen = false,
  onClose,
  title,
  subtitle,
  width = '480px',
  children,
  footer,
  className = ''
}) {
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape' && isOpen && onClose) {
        onClose();
      }
    },
    [isOpen, onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end animate-fadeIn">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
      />

      {/* Slide-Over Drawer Container */}
      <div
        style={{ width, maxWidth: '100vw' }}
        className={`relative z-10 flex flex-col h-full bg-white dark:bg-[#0B132B] border-l border-slate-200 dark:border-[#1C284E] shadow-2xl transition-transform duration-300 ease-in-out ${className}`}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-5 border-b border-slate-200 dark:border-[#1C284E] bg-slate-50/60 dark:bg-[#060B18]/70">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#0066FF]/10 dark:bg-[#00C2FF]/10 text-[#0066FF] dark:text-[#00C2FF]">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">
                {title}
              </h2>
              {subtitle && (
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {subtitle}
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1C284E] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {children}
        </div>

        {/* Footer Actions */}
        {footer && (
          <div className="p-4 border-t border-slate-200 dark:border-[#1C284E] bg-slate-50/60 dark:bg-[#060B18]/70 flex items-center justify-end gap-2">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export default BdsSlideOverDrawer;
