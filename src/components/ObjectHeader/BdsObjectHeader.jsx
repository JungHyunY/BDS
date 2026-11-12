import React from 'react';
import { FileText, CheckCircle2, AlertTriangle, Clock } from 'lucide-react';

/**
 * BdsObjectHeader (SAP Fiori 3.0 Object Page Header)
 */
export function BdsObjectHeader({
  title = 'PO-2026-SAP-8892',
  subtitle = 'Enterprise Cloud Infrastructure & AI GPU Cluster Supply Contract',
  status = { label: 'Approved & Posted', variant: 'success' },
  attributes = [
    { label: 'Company Code', value: '1000 (Blueward HQ)' },
    { label: 'Vendor', value: '104920 (NVIDIA Enterprise)' },
    { label: 'Purchasing Group', value: 'PG-01 (Cloud Infra)' },
    { label: 'Created By', value: 'J.H. Yoon (SAP Architect)' }
  ],
  kpis = [
    { label: 'Net Order Value', value: '$1,420,000.00', change: '+12.4%', isPositive: true },
    { label: 'Tax Amount (10%)', value: '$142,000.00', subtext: 'Tax Code: V0' },
    { label: 'Delivery Progress', value: '85.0%', subtext: '17 of 20 Nodes Delivered' }
  ],
  actions,
  className = ''
}) {
  const getStatusBadge = (variant) => {
    switch (variant) {
      case 'success':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70';
      case 'warning':
        return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70';
      case 'error':
        return 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/70';
      default:
        return 'bg-[#EFF6FF] text-[#0066FF] border-[#BFDBFE] dark:bg-[#0066FF]/15 dark:text-[#00C2FF] dark:border-[#0066FF]/35';
    }
  };

  return (
    <div className={`rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-bds-card overflow-hidden border-t-2 border-t-[#0066FF] ${className}`}>
      {/* Top Bar */}
      <div className="p-6 border-b border-slate-100 dark:border-[#1C284E] flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#0066FF] text-white flex items-center justify-center shadow-sm shrink-0">
            <FileText className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-xl font-extrabold font-mono tracking-tight text-slate-900 dark:text-white tabular-nums">
                {title}
              </h2>
              {status && (
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-bold border ${getStatusBadge(status.variant)}`}>
                  {status.variant === 'success' && <CheckCircle2 className="w-3.5 h-3.5" />}
                  {status.variant === 'warning' && <Clock className="w-3.5 h-3.5" />}
                  {status.variant === 'error' && <AlertTriangle className="w-3.5 h-3.5" />}
                  {status.label}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              {subtitle}
            </p>
          </div>
        </div>

        {actions && (
          <div className="flex flex-wrap items-center gap-2">
            {actions}
          </div>
        )}
      </div>

      {/* Bottom Facets: Master Attributes & KPIs */}
      <div className="p-6 bg-slate-50/50 dark:bg-[#060B18]/60 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {attributes.map((attr, idx) => (
            <div key={idx} className="space-y-1">
              <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 block">
                {attr.label}
              </span>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 font-mono block truncate tabular-nums">
                {attr.value}
              </span>
            </div>
          ))}
        </div>

        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-slate-200 dark:border-[#1C284E] lg:pl-6">
          {kpis.map((kpi, idx) => (
            <div key={idx} className="space-y-0.5">
              <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 block">
                {kpi.label}
              </span>
              <div className="text-base font-extrabold font-mono text-[#0066FF] dark:text-[#00C2FF] tracking-tight tabular-nums">
                {kpi.value}
              </div>
              {kpi.change && (
                <span className={`text-[10px] font-bold font-mono tabular-nums ${kpi.isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                  {kpi.change} vs Budget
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
