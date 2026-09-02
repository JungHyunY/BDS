import React, { useState } from 'react';
import { Filter, Search, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react';

/**
 * BdsFilterBar (SAP Fiori Standard Dynamic Filter Bar)
 * Provides collapsible multi-attribute querying for enterprise reports.
 */
export function BdsFilterBar({
  onSearch,
  onReset,
  className = ''
}) {
  const [expanded, setExpanded] = useState(true);
  const [filters, setFilters] = useState({
    companyCode: '1000 - Blueward HQ',
    costCenter: '',
    fiscalYear: '2026',
    documentType: 'All',
    postingDateFrom: '2026-09-01',
    postingDateTo: '2026-09-30'
  });

  const handleChange = (key, val) => {
    setFilters((prev) => ({ ...prev, [key]: val }));
  };

  const handleReset = () => {
    setFilters({
      companyCode: '1000 - Blueward HQ',
      costCenter: '',
      fiscalYear: '2026',
      documentType: 'All',
      postingDateFrom: '',
      postingDateTo: ''
    });
    onReset && onReset();
  };

  return (
    <div className={`p-5 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm transition ${className}`}>
      {/* Header Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200 font-bold text-xs">
          <Filter className="w-4 h-4 text-blue-600" />
          <span>Enterprise Adaptable Filter Bar (SAP Fiori Spec)</span>
        </div>

        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1 text-xs text-slate-500 hover:text-blue-600 font-medium"
        >
          <span>{expanded ? 'Hide Filters' : 'Show Filters'}</span>
          {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Expandable Filter Fields */}
      {expanded && (
        <div className="pt-4 space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1">
                Company Code
              </label>
              <input
                type="text"
                value={filters.companyCode}
                onChange={(e) => handleChange('companyCode', e.target.value)}
                className="w-full text-xs p-2 rounded-xl border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1">
                Cost Center / WBS Element
              </label>
              <input
                type="text"
                value={filters.costCenter}
                placeholder="e.g. CC-DEV-2026"
                onChange={(e) => handleChange('costCenter', e.target.value)}
                className="w-full text-xs p-2 rounded-xl border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1">
                Document Type
              </label>
              <select
                value={filters.documentType}
                onChange={(e) => handleChange('documentType', e.target.value)}
                className="w-full text-xs p-2 rounded-xl border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 outline-none focus:border-blue-600 cursor-pointer"
              >
                <option value="All">All Types</option>
                <option value="KR">KR - Vendor Invoice</option>
                <option value="KZ">KZ - Vendor Payment</option>
                <option value="DR">DR - Customer Invoice</option>
                <option value="SA">SA - General GL Entry</option>
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-[11px] text-slate-400 font-mono">
              6 Filter Criteria Configured
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-300 text-xs font-semibold hover:bg-slate-50 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>

              <button
                onClick={() => onSearch && onSearch(filters)}
                className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md shadow-blue-500/25 transition"
              >
                <Search className="w-3.5 h-3.5" />
                Execute Query (Go)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default BdsFilterBar;
