import React from 'react';
import { Cpu, AlertTriangle, CheckCircle2, ArrowRight, Terminal, ShieldAlert, X, Activity } from 'lucide-react';
import { cn } from '../../utils/cn';

const DEFAULT_EVIDENCE_CHAIN = [
  {
    step: '01',
    layer: 'SAP BAPI Connector',
    detail: 'BAPI_PO_GETDETAIL1 returned E_TIMEOUT on Doc #4500012345 (3,420 ms > SLA 500 ms)',
    status: 'critical'
  },
  {
    step: '02',
    layer: 'Custom CBO Trace',
    detail: 'Nested SELECT inside LOOP detected in ZMM_PO_CONFIRM_PROC (Line 46: Full Table Scan on EKPO)',
    status: 'warning'
  },
  {
    step: '03',
    layer: 'Deterministic AST Engine',
    detail: 'Replaced nested READ TABLE with SORTED TABLE key expression; verified 100% output equivalence',
    status: 'resolved'
  }
];

/**
 * BdsRcaDrawer (AI Root Cause Analysis & Diagnostic Panel)
 * Supports both inline panel mode ('inline') and slide-over drawer mode ('drawer').
 */
export default function BdsRcaDrawer({
  mode = 'inline', // 'inline' | 'drawer'
  isOpen = true,
  onClose,
  incidentId = 'RCA-2026-SAP-089',
  title = 'Purchase Order #4500012345 Approval Timeout Diagnosis',
  targetObject = 'CBO Program: ZMM_PO_CONFIRM_PROC',
  confidence = 98.4,
  engineMode = 'Deterministic AST + Hybrid LLM',
  summary = 'Unindexed nested READ TABLE on EKPO (1.2M rows) triggered RFC worker pool exhaustion during peak MM batch closing.',
  evidenceChain = DEFAULT_EVIDENCE_CHAIN,
  onPrimaryAction,
  primaryActionLabel = 'Open in Clean Studio (1-Click Refactor)',
  className = ''
}) {
  if (mode === 'drawer' && !isOpen) return null;

  const content = (
    <div
      className={cn(
        'rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-bds-card overflow-hidden border-t-2 border-t-[#00C2FF]',
        mode === 'drawer' && 'w-full max-w-xl h-full rounded-none border-t-0 border-l flex flex-col justify-between shadow-2xl',
        className
      )}
    >
      <div>
        {/* Header */}
        <div className="p-5 border-b border-slate-100 dark:border-[#1C284E] bg-slate-50/60 dark:bg-[#111C3D]/60 flex items-start justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="p-2.5 rounded-lg bg-[#0066FF] text-white shrink-0 shadow-sm">
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-[#060B18] text-[#00C2FF] border border-[#1C284E]">
                  {incidentId}
                </span>
                <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70 tabular-nums">
                  Confidence {confidence}%
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1.5 tracking-tight">
                {title}
              </h3>
              <p className="text-[11px] font-mono text-[#0066FF] dark:text-[#00C2FF] font-semibold mt-0.5">
                {targetObject}
              </p>
            </div>
          </div>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-[#1C284E] transition"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Executive Root Cause Summary */}
        <div className="p-5 space-y-4">
          <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-[#060B18] border border-slate-200/80 dark:border-[#1C284E] space-y-1.5">
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span className="inline-flex items-center gap-1.5 font-bold text-rose-500 dark:text-rose-400">
                <ShieldAlert className="w-3.5 h-3.5" />
                ROOT CAUSE IDENTIFIED
              </span>
              <span>Engine: {engineMode}</span>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
              {summary}
            </p>
          </div>

          {/* Causal Evidence Chain */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
              Telemetry & AST Causal Trace
            </span>
            <div className="space-y-2">
              {evidenceChain.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg border border-slate-200/80 dark:border-[#1C284E] bg-white dark:bg-[#111C3D]/40 flex items-start gap-3 text-xs"
                >
                  <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 dark:bg-[#060B18] text-[#0066FF] dark:text-[#00C2FF] border border-slate-200 dark:border-[#1C284E] tabular-nums shrink-0">
                    {item.step}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-slate-800 dark:text-slate-100">{item.layer}</span>
                      {item.status === 'critical' && (
                        <AlertTriangle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                      )}
                      {item.status === 'warning' && (
                        <Activity className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      )}
                      {item.status === 'resolved' && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] font-mono text-slate-600 dark:text-slate-300 mt-0.5 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="px-5 py-3.5 border-t border-slate-100 dark:border-[#1C284E] bg-slate-50/70 dark:bg-[#060B18]/80 flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-slate-500 dark:text-slate-400">
          <Terminal className="w-3.5 h-3.5 text-[#0066FF] dark:text-[#00C2FF]" />
          Fail-Safe Rollback Snapshot Ready
        </span>

        {onPrimaryAction && (
          <button
            type="button"
            onClick={onPrimaryAction}
            className="px-4 py-2 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-sm transition"
          >
            <span>{primaryActionLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );

  if (mode === 'drawer') {
    return (
      <div
        role="dialog"
        aria-modal="true"
        className="fixed inset-0 z-50 flex justify-end bg-[#060B18]/70 backdrop-blur-sm animate-fadeIn"
        onClick={onClose}
      >
        <div onClick={(e) => e.stopPropagation()} className="h-full">
          {content}
        </div>
      </div>
    );
  }

  return content;
}
