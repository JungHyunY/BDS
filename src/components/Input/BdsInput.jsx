import React from 'react';
import { cn } from '../../utils/cn';

export default function BdsInput({
  label,
  helperText,
  error,
  icon: Icon,
  type = 'text',
  placeholder,
  value,
  onChange,
  disabled = false,
  className = '',
  ...props
}) {
  return (
    <div className="w-full space-y-1.5 text-xs">
      {label && (
        <label className="block font-semibold text-slate-700 dark:text-slate-300">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <div className="absolute left-3.5 pointer-events-none text-slate-400 dark:text-slate-500">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={cn(
            'w-full rounded-[var(--bds-radius,10px)] py-2 text-xs font-medium outline-none transition',
            Icon ? 'pl-9 pr-3.5' : 'px-3.5',
            error
              ? 'bg-rose-50 border border-rose-300 text-rose-900 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-100'
              : 'bg-white border border-slate-300 text-slate-900 placeholder-slate-400 focus:border-[#0066FF] focus:ring-2 focus:ring-[#0066FF]/15 dark:bg-[#060B18] dark:border-[#1C284E] dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-[#00C2FF]',
            disabled && 'opacity-50 cursor-not-allowed',
            className
          )}
          {...props}
        />
      </div>
      {error ? (
        <p className="text-[11px] text-rose-600 dark:text-rose-400 font-medium">{error}</p>
      ) : helperText ? (
        <p className="text-[11px] text-slate-500 dark:text-slate-400">{helperText}</p>
      ) : null}
    </div>
  );
}
