import React from 'react';

export default function BdsSlider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  onChange,
  disabled = false
}) {
  return (
    <div className="w-full space-y-1.5 text-xs">
      <div className="flex justify-between items-center font-medium">
        <span className="text-slate-700 dark:text-slate-300 font-semibold">{label}</span>
        <span className="font-mono font-bold text-[#0066FF] dark:text-[#00C2FF] tabular-nums">
          {value}{unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange && onChange(Number(e.target.value))}
        disabled={disabled}
        className="w-full accent-[#0066FF] cursor-pointer disabled:opacity-50"
      />
    </div>
  );
}
