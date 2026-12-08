import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * BdsModal (WAI-ARIA Compliant Modal Dialog with ESC Key dismiss)
 */
export default function BdsModal({
  isOpen = false,
  onClose,
  title = 'Modal Dialog',
  children,
  footer,
  size = 'md', // 'sm' | 'md' | 'lg' | 'xl'
  className = ''
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose && onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeStyles = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl'
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="bds-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-2 sm:p-4 bg-[#060B18]/75 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className={cn(
          'w-full bg-white dark:bg-[#0B132B] border border-slate-200 dark:border-[#1C284E] rounded-t-2xl sm:rounded-[var(--bds-radius,10px)] shadow-2xl overflow-hidden flex flex-col max-h-[92dvh] transition-all border-t-2 border-t-[#0066FF]',
          sizeStyles[size],
          className
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-100 dark:border-[#1C284E] flex items-center justify-between bg-slate-50/50 dark:bg-[#111C3D]/50">
          <h3 id="bds-modal-title" className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Dialog"
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1C284E] text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto text-xs leading-relaxed text-slate-700 dark:text-slate-300">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <div className="px-5 py-3.5 border-t border-slate-100 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18]/80 flex items-center justify-end gap-2">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
