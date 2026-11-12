import React, { useState } from 'react';
import { Calendar, ChevronDown, Check } from 'lucide-react';
import { cn } from '../../utils/cn';

/**
 * BdsDateRangePicker (Enterprise SAP & Fiscal Period Range Selector)
 */
export default function BdsDateRangePicker({
  startDate = '2026-09-01',
  endDate = '2026-09-30',
  onChange,
  presets = [
    { label: 'Today (오늘)', range: ['2026-09-02', '2026-09-02'] },
    { label: 'Yesterday (어제)', range: ['2026-09-01', '2026-09-01'] },
    { label: 'Last 7 Days (최근 7일)', range: ['2026-08-26', '2026-09-02'] },
    { label: 'Month to Date (당월)', range: ['2026-09-01', '2026-09-30'] },
    { label: 'Q3 Fiscal Period (3분기)', range: ['2026-07-01', '2026-09-30'] },
    { label: 'Year to Date (연간 누적)', range: ['2026-01-01', '2026-09-02'] }
  ],
  className = ''
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [activePreset, setActivePreset] = useState('Month to Date (당월)');
  const [customStart, setCustomStart] = useState(startDate);
  const [customEnd, setCustomEnd] = useState(endDate);

  const handleSelectPreset = (preset) => {
    setActivePreset(preset.label);
    setCustomStart(preset.range[0]);
    setCustomEnd(preset.range[1]);
    onChange && onChange(preset.range[0], preset.range[1]);
    setIsOpen(false);
  };

  const handleApplyCustom = () => {
    setActivePreset('Custom Range');
    onChange && onChange(customStart, customEnd);
    setIsOpen(false);
  };

  return (
    <div className={cn('relative inline-block text-xs', className)}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className="flex items-center gap-2 px-3.5 py-2 rounded-[var(--bds-radius,10px)] border border-slate-300 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] text-slate-800 dark:text-slate-100 hover:border-[#0066FF] dark:hover:border-[#00C2FF] shadow-sm transition"
      >
        <Calendar className="w-4 h-4 text-[#0066FF] dark:text-[#00C2FF]" />
        <span className="font-mono font-bold tabular-nums">{customStart} ~ {customEnd}</span>
        <span className="text-[10px] px-2 py-0.5 rounded font-semibold bg-[#EFF6FF] text-[#0066FF] dark:bg-[#0066FF]/20 dark:text-[#00C2FF] border border-[#BFDBFE] dark:border-[#0066FF]/40">
          {activePreset}
        </span>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="absolute right-0 mt-2 z-50 w-80 rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-2xl overflow-hidden p-4 space-y-4 animate-fadeIn"
        >
          <div>
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block mb-2">
              Preset Fiscal Periods
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {presets.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => handleSelectPreset(p)}
                  className={cn(
                    'p-2 rounded-lg text-left text-[11px] font-semibold transition flex items-center justify-between',
                    activePreset === p.label
                      ? 'bg-[#EFF6FF] text-[#0066FF] dark:bg-[#0066FF]/20 dark:text-[#00C2FF] border border-[#BFDBFE] dark:border-[#0066FF]/40'
                      : 'hover:bg-slate-100 dark:hover:bg-[#111C3D] text-slate-700 dark:text-slate-300'
                  )}
                >
                  <span className="truncate">{p.label}</span>
                  {activePreset === p.label && <Check className="w-3 h-3 text-[#0066FF] dark:text-[#00C2FF] shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 dark:border-[#1C284E] space-y-2">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
              Custom Date Range
            </span>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="date"
                value={customStart}
                onChange={(e) => setCustomStart(e.target.value)}
                className="w-full text-xs font-mono p-1.5 rounded-lg border border-slate-300 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] text-slate-800 dark:text-slate-200 outline-none"
              />
              <input
                type="date"
                value={customEnd}
                onChange={(e) => setCustomEnd(e.target.value)}
                className="w-full text-xs font-mono p-1.5 rounded-lg border border-slate-300 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] text-slate-800 dark:text-slate-200 outline-none"
              />
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-500 hover:bg-slate-100 dark:hover:bg-[#111C3D]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleApplyCustom}
                className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#0066FF] hover:bg-[#0052CC] text-white transition"
              >
                Apply Period
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
