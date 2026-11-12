import React, { useState } from 'react';
import { Search, Copy, X, Check } from 'lucide-react';

/**
 * BdsValueHelp (SAP F4 Master Data Lookup Field & Modal)
 */
export function BdsValueHelp({
  label = 'G/L Account (F4 Lookup)',
  value = '0050002000',
  onChange,
  options = [
    { code: '0050002000', name: 'Cloud GPU Compute Expense', category: 'OPEX / R&D', company: '1000' },
    { code: '0040001100', name: 'Enterprise SaaS Subscription Revenue', category: 'Revenue', company: '1000' },
    { code: '0021001050', name: 'Accounts Payable - Domestic Vendors', category: 'Liability', company: '1000' },
    { code: '0011100500', name: 'Cash & Equivalents (KRW)', category: 'Asset', company: '1000' },
    { code: '0062004500', name: 'AI Model Training & API Token Cost', category: 'COGS', company: '2000' },
  ]
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedCode, setSelectedCode] = useState(value);

  const selectedItem = options.find((item) => item.code === selectedCode) || options[0];

  const filtered = options.filter(
    (item) =>
      item.code.toLowerCase().includes(query.toLowerCase()) ||
      item.name.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelect = (item) => {
    setSelectedCode(item.code);
    onChange && onChange(item.code, item);
    setIsOpen(false);
  };

  return (
    <div className="space-y-1.5 text-xs">
      {label && (
        <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 block">
          {label}
        </label>
      )}

      {/* Input with F4 Trigger */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            value={selectedCode}
            onChange={(e) => setSelectedCode(e.target.value)}
            className="w-full rounded-[var(--bds-radius,10px)] border border-slate-300 dark:border-[#1C284E] bg-white dark:bg-[#060B18] pl-3.5 pr-10 py-2 font-mono text-xs font-bold text-slate-900 dark:text-white focus:border-[#0066FF] dark:focus:border-[#00C2FF] outline-none tabular-nums"
          />
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            title="Open SAP F4 Value Help"
            className="absolute right-1.5 top-1.5 px-2 py-1 rounded bg-slate-100 dark:bg-[#111C3D] hover:bg-[#EFF6FF] dark:hover:bg-[#0066FF]/30 text-slate-600 dark:text-slate-300 hover:text-[#0066FF] font-mono text-[10px] font-bold flex items-center gap-1 transition"
          >
            <Copy className="w-3 h-3" />
            F4
          </button>
        </div>

        {selectedItem && (
          <span className="text-xs text-slate-500 dark:text-slate-400 truncate max-w-[220px] font-medium">
            {selectedItem.name}
          </span>
        )}
      </div>

      {/* Value Help Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#060B18]/75 backdrop-blur-sm">
          <div className="w-full max-w-xl rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-2xl overflow-hidden border-t-2 border-t-[#0066FF]">
            {/* Modal Header */}
            <div className="p-4 border-b border-slate-200 dark:border-[#1C284E] flex items-center justify-between bg-slate-50 dark:bg-[#111C3D]/50">
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                  Value Help (F4): G/L Account Master
                </h4>
                <p className="text-[11px] text-slate-500 font-mono">
                  Table: SKA1 / SKB1 · {options.length} Master Entries
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-[#1C284E] text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Search Input */}
            <div className="p-4 border-b border-slate-100 dark:border-[#1C284E]">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-2.5" />
                <input
                  type="text"
                  placeholder="Search by G/L Code, Description, or Account Group..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] pl-9 pr-4 py-2 text-xs text-slate-900 dark:text-slate-100 outline-none focus:border-[#0066FF]"
                />
              </div>
            </div>

            {/* Results Table */}
            <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-[#1C284E]">
              {filtered.map((item) => {
                const isSelected = item.code === selectedCode;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => handleSelect(item)}
                    className={`w-full p-3.5 text-left flex items-center justify-between hover:bg-[#EFF6FF]/60 dark:hover:bg-[#111C3D] transition ${
                      isSelected ? 'bg-[#EFF6FF] dark:bg-[#0066FF]/20' : ''
                    }`}
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-[#0066FF] dark:text-[#00C2FF] tabular-nums">
                          {item.code}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-[#060B18] border border-slate-200 dark:border-[#1C284E] text-[10px] font-mono text-slate-600 dark:text-slate-300">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                        {item.name}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[11px] text-slate-400">
                        CoCode: {item.company}
                      </span>
                      {isSelected && <Check className="w-4 h-4 text-[#0066FF] dark:text-[#00C2FF]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default BdsValueHelp;
