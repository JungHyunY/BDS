import React, { useEffect, useRef, useState } from 'react';
import { cn } from '../../utils/cn';

export default function BdsDropdownMenu({ trigger, items = [], align = 'right', className }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={cn('relative inline-block text-left', className)}>
      <div onClick={() => setOpen((v) => !v)} className="inline-flex cursor-pointer">
        {trigger}
      </div>

      {open && (
        <div
          role="menu"
          className={cn(
            'absolute z-50 mt-1.5 min-w-[180px] rounded-lg border bg-white dark:bg-[#0B132B] border-slate-200 dark:border-[#1C284E] py-1 shadow-lg',
            align === 'left' ? 'left-0' : 'right-0'
          )}
        >
          {items.map((item, idx) => {
            if (item.divider) {
              return <div key={`div_${idx}`} className="my-1 border-t border-slate-200 dark:border-[#1C284E]" />;
            }
            const Icon = item.icon;
            return (
              <button
                key={item.key || item.label || idx}
                type="button"
                role="menuitem"
                disabled={item.disabled}
                onClick={() => {
                  if (item.disabled) return;
                  setOpen(false);
                  if (item.onClick) item.onClick();
                }}
                className={cn(
                  'w-full flex items-center gap-2 px-3 py-1.5 text-left text-xs transition-colors',
                  item.disabled
                    ? 'opacity-45 cursor-not-allowed text-slate-400'
                    : item.danger
                      ? 'text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-500/10'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1C284E]/60'
                )}
              >
                {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
                <span className="flex-1 truncate font-medium">{item.label}</span>
                {item.shortcut && (
                  <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">{item.shortcut}</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
