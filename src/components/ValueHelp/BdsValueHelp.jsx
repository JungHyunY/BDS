import React, { useState } from 'react';
import { Search, ExternalLink, X, Check } from 'lucide-react';

/**
 * BdsValueHelp (SAP Fiori F4 Value Help Modal)
 * Enterprise master data search and selection popup for General Ledger, Cost Center, Vendors.
 */
export function BdsValueHelp({
  label = 'General Ledger Account (F4 Help)',
  value = '',
  onChange,
  options = [
    { code: '1000100', name: 'Cash on Hand (KRW)', category: 'Assets', balance: '₩ 1,240,000,000' },
    { code: '1000200', name: 'Standard Chartered Bank Account', category: 'Assets', balance: '₩ 8,920,000,000' },
    { code: '2100100', name: 'Accounts Payable - Domestic Trade', category: 'Liabilities', balance: '₩ 450,000,000' },
    { code: '5000100', name: 'Software Cloud License Expenses', category: 'Expenses', balance: '₩ 68,000,000' },
    { code: '5000200', name: 'AI Infrastructure & GPU Cloud', category: 'Expenses', balance: '₩ 125,000,000' }
  ],
  placeholder = 'Select Master Data Code...'
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  const filtered = options.filter(
    (opt) =>
      opt.code.toLowerCase().includes(search.toLowerCase()) ||
      opt.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleConfirm = () => {
    if (selectedItem) {
      onChange && onChange(selectedItem.code, selectedItem);
    }
    setIsOpen(false);
  };

  return (
    <div className="space-y-1">
      {label && (
        <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
          {label}
        </label>
      )}

      {/* Input Field with F4 Icon */}
      <div className="relative flex items-center">
        <input
          type="text"
          value={value}
          readOnly
          onClick={() => setIsOpen(true)}
          placeholder={placeholder}
          className="w-full text-xs font-mono font-bold p-2.5 pr-10 rounded-xl border border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 cursor-pointer hover:border-blue-500 transition"
        />
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="absolute right-2 p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-slate-200 dark:hover:bg-slate-800 transition"
          title="F4 Master Data Value Help"
        >
          <ExternalLink className="w-4 h-4" />
        </button>
      </div>

      {/* Value Help Modal Dialog */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
          <div className="w-full max-w-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh]">
            {/* Header */}
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  Master Data Search Help (F4 Value Help)
                </h3>
                <p className="text-[11px] text-slate-500">Select an authorized Master Record to populate the document field</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Search filter in modal */}
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter by account code, name, category..."
                  className="w-full text-xs pl-9 pr-4 py-2 rounded-xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 outline-none focus:border-blue-600"
                  autoFocus
                />
              </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800 p-2">
              {filtered.map((item) => (
                <div
                  key={item.code}
                  onClick={() => setSelectedItem(item)}
                  onDoubleClick={() => {
                    setSelectedItem(item);
                    onChange && onChange(item.code, item);
                    setIsOpen(false);
                  }}
                  className={`p-3 rounded-xl cursor-pointer flex items-center justify-between transition ${
                    selectedItem?.code === item.code
                      ? 'bg-blue-50 dark:bg-blue-950/60 border border-blue-300 dark:border-blue-800'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-xs text-blue-600 dark:text-blue-400">
                        {item.code}
                      </span>
                      <span className="font-bold text-xs text-slate-900 dark:text-white">
                        {item.name}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-0.5 font-sans">
                      Category: {item.category}
                    </span>
                  </div>

                  <span className="font-mono text-xs font-bold text-slate-700 dark:text-slate-300">
                    {item.balance}
                  </span>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950">
              <span className="text-xs text-slate-500 font-mono">
                {selectedItem ? `Selected: ${selectedItem.code} (${selectedItem.name})` : 'Select an item to continue'}
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-800 text-xs font-semibold hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirm}
                  disabled={!selectedItem}
                  className="flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-xs font-bold shadow-md transition"
                >
                  <Check className="w-3.5 h-3.5" />
                  Select & Apply
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
export default BdsValueHelp;
