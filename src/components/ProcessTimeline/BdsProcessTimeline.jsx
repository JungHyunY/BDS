import React from 'react';
import { Check, Clock, AlertCircle, ArrowRight } from 'lucide-react';

/**
 * BdsProcessTimeline (SAP Purchase-to-Pay / Approval Process Flow)
 */
export function BdsProcessTimeline({
  steps = [
    {
      id: 1,
      title: 'Purchase Requisition',
      docNo: 'PR-10049822',
      actor: 'Kim Min-su (R&D)',
      timestamp: '2026-09-01 09:14',
      status: 'completed'
    },
    {
      id: 2,
      title: 'Purchase Order Created',
      docNo: 'PO-450001928',
      actor: 'Lee Ji-eun (Procurement)',
      timestamp: '2026-09-01 14:30',
      status: 'completed'
    },
    {
      id: 3,
      title: 'Goods Receipt (MIGO)',
      docNo: 'GR-500088210',
      actor: 'Warehouse Bot #02',
      timestamp: '2026-09-02 11:05',
      status: 'current'
    },
    {
      id: 4,
      title: 'Invoice Verification (MIRO)',
      docNo: 'Pending FI Posting',
      actor: 'Finance Team',
      timestamp: 'Estimated: Today',
      status: 'upcoming'
    }
  ],
  className = ''
}) {
  const getStepStyle = (status) => {
    switch (status) {
      case 'completed':
        return {
          circle: 'bg-emerald-600 text-white border-emerald-600 shadow-sm',
          card: 'border-emerald-200/80 dark:border-emerald-900/60 bg-emerald-50/20 dark:bg-emerald-950/20',
          icon: <Check className="w-3.5 h-3.5 stroke-[3]" />
        };
      case 'current':
      case 'in_progress':
        return {
          circle: 'bg-[#0066FF] text-white border-[#0066FF] ring-4 ring-[#0066FF]/15 dark:ring-[#00C2FF]/20',
          card: 'border-[#0066FF]/50 dark:border-[#00C2FF]/50 bg-[#EFF6FF]/40 dark:bg-[#0066FF]/10 shadow-sm',
          icon: <Clock className="w-3.5 h-3.5" />
        };
      case 'error':
      case 'rejected':
        return {
          circle: 'bg-rose-600 text-white border-rose-600',
          card: 'border-rose-300 dark:border-rose-900/60 bg-rose-50/30 dark:bg-rose-950/20',
          icon: <AlertCircle className="w-3.5 h-3.5" />
        };
      default:
        return {
          circle: 'bg-slate-100 dark:bg-[#111C3D] text-slate-400 border-slate-300 dark:border-[#1C284E]',
          card: 'border-slate-200 dark:border-[#1C284E] bg-slate-50/40 dark:bg-[#060B18]/50 opacity-75',
          icon: <span className="w-2 h-2 rounded-full bg-slate-400" />
        };
    }
  };

  return (
    <div className={`p-5 rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-bds-card ${className}`}>
      <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-[#1C284E]">
        <h3 className="text-xs font-bold tracking-tight text-slate-900 dark:text-slate-100">
          SAP Document Flow & Process Lineage (전표 흐름도)
        </h3>
        <span className="text-[11px] font-mono text-[#0066FF] dark:text-[#00C2FF] font-semibold">
          End-to-End Traceability
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {steps.map((step, idx) => {
          const style = getStepStyle(step.status);
          return (
            <div key={step.id} className="relative flex flex-col">
              <div className={`p-4 rounded-xl border transition flex-1 flex flex-col justify-between gap-3 ${style.card}`}>
                <div className="flex items-center justify-between">
                  <div className={`w-7 h-7 rounded-full border flex items-center justify-center ${style.circle}`}>
                    {style.icon}
                  </div>
                  {idx < steps.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-slate-300 dark:text-slate-600 hidden md:block" />
                  )}
                </div>

                <div>
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </div>
                  <div className="text-[11px] font-mono font-semibold text-[#0066FF] dark:text-[#00C2FF] mt-0.5 tabular-nums">
                    {step.docNo}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200/60 dark:border-[#1C284E] text-[10px] text-slate-500 dark:text-slate-400 space-y-0.5">
                  <div className="font-medium truncate">{step.actor}</div>
                  <div className="font-mono opacity-80 tabular-nums">{step.timestamp}</div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export default BdsProcessTimeline;
