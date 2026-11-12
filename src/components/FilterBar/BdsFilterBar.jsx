import React, { useState } from 'react';
import { Filter, RotateCcw, Search, SlidersHorizontal, ChevronDown, ChevronUp } from 'lucide-react';

const DEFAULT_SAP_FIELDS = [
  { key: 'companyCode', label: 'Company Code (회사코드)', type: 'text', defaultValue: '1000', badge: 'F4' },
  { key: 'costCenter', label: 'Cost Center (코스트센터)', type: 'text', defaultValue: 'CC-4020', badge: 'F4' },
  {
    key: 'fiscalYear',
    label: 'Fiscal Year (회계연도)',
    type: 'select',
    defaultValue: '2026',
    options: [
      { value: '2026', label: '2026 (Current)' },
      { value: '2025', label: '2025' },
      { value: '2024', label: '2024' }
    ]
  },
  {
    key: 'documentType',
    label: 'Document Type (전표유형)',
    type: 'select',
    defaultValue: 'ALL',
    options: [
      { value: 'ALL', label: 'ALL (전체 전표)' },
      { value: 'KR', label: 'KR (Vendor Invoice)' },
      { value: 'SA', label: 'SA (G/L Account Doc)' },
      { value: 'KZ', label: 'KZ (Vendor Payment)' }
    ]
  },
  { key: 'glAccount', label: 'G/L Account (계정과목)', type: 'text', defaultValue: '0050002000', placeholder: 'e.g. 0050002000' },
  { key: 'postingPeriod', label: 'Posting Period (전기기간)', type: 'text', defaultValue: '009 / 2026', placeholder: '001 ~ 012' }
];

/**
 * BdsFilterBar (SAP Fiori Smart Filter Bar with Dynamic Schema Support)
 */
export function BdsFilterBar({
  title = 'Standard SAP S/4HANA View (Default)',
  fields = DEFAULT_SAP_FIELDS,
  initialValues,
  onSearch,
  onReset,
  className = ''
}) {
  const buildInitialState = () => {
    const base = {};
    fields.forEach((f) => {
      base[f.key] = initialValues?.[f.key] !== undefined ? initialValues[f.key] : (f.defaultValue ?? '');
    });
    return base;
  };

  const [expanded, setExpanded] = useState(true);
  const [filters, setFilters] = useState(buildInitialState);

  const handleFieldChange = (key, val) => {
    setFilters((prev) => ({ ...prev, [key]: val }));
  };

  const handleReset = () => {
    const resetVal = buildInitialState();
    setFilters(resetVal);
    onReset && onReset(resetVal);
  };

  return (
    <div className={`rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-bds-card overflow-hidden ${className}`}>
      {/* Header Bar */}
      <div className="px-5 py-3 border-b border-slate-100 dark:border-[#1C284E] flex items-center justify-between bg-slate-50/50 dark:bg-[#111C3D]/50">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-slate-200">
          <Filter className="w-4 h-4 text-[#0066FF] dark:text-[#00C2FF]" />
          <span>Smart Filter Bar — {title}</span>
          <span className="px-2 py-0.5 rounded bg-[#EFF6FF] dark:bg-[#0066FF]/20 text-[#0066FF] dark:text-[#00C2FF] font-mono text-[10px] tabular-nums">
            {fields.length} Active Filters
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="text-xs text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center gap-1 font-medium px-2 py-1 rounded-lg hover:bg-slate-100 dark:hover:bg-[#1C284E] transition"
          >
            {expanded ? (
              <>
                <span>Hide Filters</span>
                <ChevronUp className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                <span>Show Filters</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Filter Fields Grid */}
      {expanded && (
        <div className="p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 text-xs">
            {fields.map((field) => (
              <div key={field.key} className="space-y-1.5">
                <label className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 block truncate">
                  {field.label}
                </label>
                {field.type === 'select' ? (
                  <select
                    value={filters[field.key] ?? ''}
                    onChange={(e) => handleFieldChange(field.key, e.target.value)}
                    className="w-full rounded-lg border border-slate-300 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] px-3 py-2 font-mono text-xs text-slate-900 dark:text-slate-100 focus:border-[#0066FF] dark:focus:border-[#00C2FF] outline-none"
                  >
                    {(field.options || []).map((opt) => (
                      <option key={opt.value ?? opt} value={opt.value ?? opt}>
                        {opt.label ?? opt}
                      </option>
                    ))}
                  </select>
                ) : (
                  <div className="relative">
                    <input
                      type="text"
                      value={filters[field.key] ?? ''}
                      placeholder={field.placeholder || ''}
                      onChange={(e) => handleFieldChange(field.key, e.target.value)}
                      className="w-full rounded-lg border border-slate-300 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] px-3 py-2 font-mono text-xs text-slate-900 dark:text-slate-100 focus:border-[#0066FF] dark:focus:border-[#00C2FF] outline-none tabular-nums"
                    />
                    {field.badge && (
                      <span className="absolute right-2.5 top-2 text-[10px] text-slate-400 font-mono">
                        {field.badge}
                      </span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Action Row */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 dark:border-[#1C284E]">
            <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#0066FF] dark:text-[#00C2FF]" />
              <span>Variant: Standard SAP S/4HANA Clean Core</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleReset}
                className="px-3.5 py-2 rounded-lg border border-slate-300 dark:border-[#1C284E] hover:bg-slate-100 dark:hover:bg-[#111C3D] text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
              <button
                type="button"
                onClick={() => onSearch && onSearch(filters)}
                className="px-5 py-2 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-bold flex items-center gap-1.5 shadow-sm transition"
              >
                <Search className="w-3.5 h-3.5" />
                Go (조회 실행)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default BdsFilterBar;
