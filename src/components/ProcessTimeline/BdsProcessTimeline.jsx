import React from 'react';
import { Check, Clock, AlertCircle, XCircle } from 'lucide-react';

/**
 * BdsProcessTimeline (SAP Fiori Process Flow & Audit Step Tracker)
 * Visualizes multi-stage approval flows and document audit logs.
 */
export function BdsProcessTimeline({
  steps = [
    { id: 1, title: 'Purchase Requisition Created', actor: 'John Doe', timestamp: '2026-09-01 09:15', status: 'completed' },
    { id: 2, title: 'Department Manager Approved', actor: 'Finance Mgr. Kim', timestamp: '2026-09-01 14:30', status: 'completed' },
    { id: 3, title: 'ERP Automatic Budget Validation', actor: 'SAP S/4HANA System', timestamp: '2026-09-02 08:00', status: 'in_progress', message: 'Verifying Q3 Cost Center limits...' },
    { id: 4, title: 'Vendor PO Transmission', actor: 'EDI Gateway', status: 'pending' }
  ],
  orientation = 'vertical', // 'vertical' | 'horizontal'
  className = ''
}) {
  const getStatusIcon = (st) => {
    switch (st) {
      case 'completed':
        return (
          <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/20">
            <Check className="w-4 h-4" />
          </div>
        );
      case 'in_progress':
        return (
          <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md shadow-blue-500/25 animate-pulse">
            <Clock className="w-4 h-4" />
          </div>
        );
      case 'rejected':
        return (
          <div className="w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-md shadow-rose-500/20">
            <XCircle className="w-4 h-4" />
          </div>
        );
      default:
        return (
          <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-400 flex items-center justify-center">
            <span className="w-2 h-2 rounded-full bg-slate-400" />
          </div>
        );
    }
  };

  return (
    <div className={`p-6 rounded-2xl border bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 shadow-sm ${className}`}>
      <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-6">
        Business Approval & Transaction Process Flow
      </h3>

      <div className="space-y-6 relative before:absolute before:left-4 before:top-4 before:bottom-4 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
        {steps.map((step, idx) => (
          <div key={step.id || idx} className="flex items-start gap-4 relative z-10 group">
            {getStatusIcon(step.status)}

            <div className="flex-1 bg-slate-50 dark:bg-slate-950/60 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                  {step.title}
                </h4>
                {step.timestamp && (
                  <span className="text-[10px] font-mono text-slate-400">
                    {step.timestamp}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 mt-1">
                <span className="text-[11px] text-slate-500 font-medium">Actor: <strong>{step.actor}</strong></span>
                <span
                  className={`text-[10px] px-2 py-0.2 rounded-full font-bold uppercase ${
                    step.status === 'completed'
                      ? 'text-emerald-700 bg-emerald-50 dark:bg-emerald-950 dark:text-emerald-300'
                      : step.status === 'in_progress'
                      ? 'text-blue-700 bg-blue-50 dark:bg-blue-950 dark:text-blue-300'
                      : 'text-slate-500 bg-slate-100 dark:bg-slate-800'
                  }`}
                >
                  {step.status}
                </span>
              </div>

              {step.message && (
                <p className="text-[11px] text-blue-600 dark:text-blue-400 mt-2 font-mono bg-blue-50/50 dark:bg-blue-950/40 p-2 rounded-lg border border-blue-200/50 dark:border-blue-900/40">
                  {step.message}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default BdsProcessTimeline;
