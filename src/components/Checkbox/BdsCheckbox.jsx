import React, { useEffect, useRef } from 'react';
import { Check, Minus } from 'lucide-react';
import { cn } from '../../utils/cn';

export default function BdsCheckbox({
  checked = false,
  indeterminate = false,
  onChange,
  label,
  description,
  disabled = false,
  className,
}) {
  const inputRef = useRef(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = Boolean(indeterminate);
    }
  }, [indeterminate]);

  const active = checked || indeterminate;

  return (
    <label className={cn('inline-flex items-start gap-2.5 select-none', disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer', className)}>
      <span className="relative inline-flex items-center justify-center mt-0.5">
        <input
          ref={inputRef}
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(e) => !disabled && onChange && onChange(e.target.checked)}
          className="sr-only peer"
        />
        <span
          className={cn(
            'w-4 h-4 rounded-[4px] border flex items-center justify-center transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#0066FF]/40',
            active
              ? 'bg-[#0066FF] border-[#0066FF] text-white'
              : 'bg-white dark:bg-[#0B132B] border-slate-300 dark:border-[#2A3B6E]'
          )}
        >
          {indeterminate ? <Minus className="w-3 h-3 stroke-[3]" /> : checked ? <Check className="w-3 h-3 stroke-[3]" /> : null}
        </span>
      </span>
      {(label || description) && (
        <span className="leading-snug">
          {label && <span className="block text-xs font-semibold text-slate-800 dark:text-slate-200">{label}</span>}
          {description && <span className="block text-[11px] text-slate-500 dark:text-slate-400">{description}</span>}
        </span>
      )}
    </label>
  );
}
