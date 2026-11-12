import React from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * BdsSelect (Enterprise Select Dropdown)
 */
export function BdsSelect({
  label,
  value,
  onChange,
  options = [],
  placeholder = 'Select an option...',
  disabled = false,
  className = ''
}) {
  return (
    <div className={cn('space-y-1.5', className)}>
      {label && (
        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
          {label}
        </label>
      )}
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange && onChange(e.target.value)}
          disabled={disabled}
          className="w-full appearance-none rounded-[var(--bds-radius,10px)] border border-slate-300 dark:border-[#1C284E] bg-white dark:bg-[#060B18] text-slate-800 dark:text-slate-100 text-xs px-3.5 py-2 pr-8 outline-none focus:border-[#0066FF] dark:focus:border-[#00C2FF] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((opt) => (
            <option key={opt.value || opt} value={opt.value || opt}>
              {opt.label || opt}
            </option>
          ))}
        </select>
        <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-2.5 pointer-events-none" />
      </div>
    </div>
  );
}
export default BdsSelect;
