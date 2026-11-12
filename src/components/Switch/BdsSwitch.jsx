import React from 'react';

export default function BdsSwitch({ checked = false, onChange, label, description, disabled = false }) {
  return (
    <label className="flex items-start gap-3 cursor-pointer select-none">
      <div className="relative inline-flex items-center mt-0.5">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => !disabled && onChange && onChange(e.target.checked)}
          disabled={disabled}
          className="sr-only peer"
        />
        <div className="w-9 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer dark:bg-[#1C284E] peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#0066FF]"></div>
      </div>
      {(label || description) && (
        <div>
          {label && <span className="block text-xs font-semibold text-slate-800 dark:text-slate-200">{label}</span>}
          {description && <span className="block text-[11px] text-slate-500 dark:text-slate-400">{description}</span>}
        </div>
      )}
    </label>
  );
}
