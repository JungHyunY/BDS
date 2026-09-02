import React from 'react';

/**
 * BdsObjectHeader (SAP Fiori Style Object Header)
 * Displays essential business object header info: title, status, key attributes, and KPI counters.
 */
export function BdsObjectHeader({
  title = 'PO-2026-08892',
  subtitle = 'Global Supply Chain Purchase Order',
  status = { label: 'Approved', variant: 'success' },
  attributes = [
    { label: 'Vendor', value: 'Blueward Tech Co., Ltd.' },
    { label: 'Created By', value: 'Sarah Jenkins (Procurement)' },
    { label: 'Posting Date', value: '2026-09-02' },
    { label: 'Payment Terms', value: 'Net 30 Days' }
  ],
  kpis = [
    { label: 'Total Value', value: '₩ 42,500,000', change: '+12.5%', isPositive: true },
    { label: 'Delivered Qty', value: '92.4%', subtext: '462 / 500 EA' }
  ],
  actions,
  className = ''
}) {
  const getStatusBadge = (variant) => {
    switch (variant) {
      case 'success':
        return 'bg-emerald-50 text-emerald-700 border-emerald-300 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800';
      case 'warning':
        return 'bg-amber-50 text-amber-700 border-amber-300 dark:bg-amber-950 dark:text-amber-300 dark:border-amber-800';
      case 'error':
        return 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-950 dark:text-rose-300 dark:border-rose-800';
      default:
        return 'bg-blue-50 text-blue-700 border-blue-300 dark:bg-blue-950 dark:text-blue-300 dark:border-blue-800';
    }
  };

  return (
    <div className={`p-6 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm transition-all ${className}`}>
      {/* Top Bar: Title & Actions */}
      <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
              {title}
            </h2>
            {status && (
              <span className={`text-xs px-2.5 py-0.5 rounded-full font-bold border ${getStatusBadge(status.variant)}`}>
                {status.label}
              </span>
            )}
          </div>
          {subtitle && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
              {subtitle}
            </p>
          )}
        </div>

        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>

      {/* Middle & Bottom: Key Attributes + KPI Cards */}
      <div className="grid grid-cols-12 gap-6 pt-5">
        {/* Attributes Grid (8 cols) */}
        <div className="col-span-8 grid grid-cols-2 gap-y-3.5 gap-x-6">
          {attributes.map((attr, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                {attr.label}
              </span>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-0.5 font-sans">
                {attr.value}
              </span>
            </div>
          ))}
        </div>

        {/* KPIs (4 cols) */}
        <div className="col-span-4 flex items-center justify-end gap-3 border-l border-slate-100 dark:border-slate-800 pl-6">
          {kpis.map((kpi, idx) => (
            <div key={idx} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200/80 dark:border-slate-800 text-right min-w-[120px]">
              <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 block">
                {kpi.label}
              </span>
              <span className="text-base font-extrabold text-slate-900 dark:text-white font-mono block mt-0.5">
                {kpi.value}
              </span>
              {kpi.change && (
                <span className={`text-[10px] font-bold font-mono ${kpi.isPositive ? 'text-emerald-600' : 'text-rose-600'}`}>
                  {kpi.change}
                </span>
              )}
              {kpi.subtext && (
                <span className="text-[10px] text-slate-400 block font-mono">
                  {kpi.subtext}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
export default BdsObjectHeader;
