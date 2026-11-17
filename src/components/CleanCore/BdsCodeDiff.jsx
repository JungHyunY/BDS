import React, { useState, useMemo } from 'react';
import { Code2, CheckCircle2, Copy, Check, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';
import { cn } from '../../utils/cn';

const DEFAULT_LEGACY_LINES = [
  { line: 42, type: 'context', code: 'DATA: lt_ekpo TYPE TABLE OF ekpo,' },
  { line: 43, type: 'context', code: '      ls_ekpo TYPE ekpo,' },
  { line: 44, type: 'removed', code: '      lv_netwr TYPE netwr.' },
  { line: 45, type: 'removed', code: '* [DEAD CODE] Legacy R/3 manual loop & READ TABLE' },
  { line: 46, type: 'removed', code: 'READ TABLE lt_ekpo INTO ls_ekpo WITH KEY ebeln = iv_ebeln BINARY SEARCH.' },
  { line: 47, type: 'removed', code: 'IF sy-subrc = 0.' },
  { line: 48, type: 'removed', code: '  MOVE ls_ekpo-netwr TO lv_netwr.' },
  { line: 49, type: 'removed', code: 'ENDIF.' },
];

const DEFAULT_MODERN_LINES = [
  { line: 42, type: 'context', code: 'DATA: lt_ekpo TYPE SORTED TABLE OF ekpo WITH UNIQUE KEY ebeln.' },
  { line: 43, type: 'added', code: '" Clean ABAP 7.40+ Inline Declaration & Table Expression' },
  { line: 44, type: 'added', code: 'FINAL(lv_netwr) = VALUE netwr( lt_ekpo[ ebeln = iv_ebeln ]-netwr OPTIONAL ).' },
];

/**
 * BdsCodeDiff (Blueward Clean Core & ABAP 7.40+ Modernization Viewer)
 * Designed for AgentBlueS Clean Studio & Enterprise Code Intelligence.
 */
export default function BdsCodeDiff({
  title = 'ZMM_PO_CONFIRM_PROC · Clean ABAP 7.40+ Modernization',
  language = 'ABAP 7.40+ / S/4HANA Clean Core',
  equivalenceScore = '100% AST Verified',
  metrics = [
    { label: 'DB Loop Reduction', value: '-68.4%' },
    { label: 'Dead Code Removed', value: '14 Lines' },
    { label: 'Clean Core Level', value: 'Tier-1 (Cloud Ready)' }
  ],
  legacyLines = DEFAULT_LEGACY_LINES,
  modernLines = DEFAULT_MODERN_LINES,
  defaultView = 'split', // 'split' | 'unified'
  onApply,
  applyLabel = 'Apply Clean Core Patch',
  className = ''
}) {
  const [viewMode, setViewMode] = useState(defaultView);
  const [copied, setCopied] = useState(false);

  // Normalize legacyLines if passed as raw string or array
  const parsedLegacyLines = useMemo(() => {
    if (typeof legacyLines === 'string') {
      return legacyLines.split('\n').map((code, idx) => ({
        line: idx + 1,
        type: 'removed',
        code
      }));
    }
    return Array.isArray(legacyLines) ? legacyLines : DEFAULT_LEGACY_LINES;
  }, [legacyLines]);

  // Normalize modernLines if passed as raw string or array
  const parsedModernLines = useMemo(() => {
    if (typeof modernLines === 'string') {
      return modernLines.split('\n').map((code, idx) => ({
        line: idx + 1,
        type: 'added',
        code
      }));
    }
    return Array.isArray(modernLines) ? modernLines : DEFAULT_MODERN_LINES;
  }, [modernLines]);

  const handleCopyModern = () => {
    const text = parsedModernLines.map((l) => l.code).join('\n');
    if (navigator?.clipboard) {
      navigator.clipboard.writeText(text);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className={cn(
        'rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] shadow-bds-card overflow-hidden border-t-2 border-t-[#0066FF]',
        className
      )}
    >
      {/* Top Toolbar */}
      <div className="px-5 py-3.5 border-b border-slate-200 dark:border-[#1C284E] bg-slate-50/70 dark:bg-[#111C3D]/60 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="p-2 rounded-lg bg-[#0066FF]/10 dark:bg-[#0066FF]/20 text-[#0066FF] dark:text-[#00C2FF] shrink-0">
            <Code2 className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-xs font-bold text-slate-900 dark:text-white font-mono truncate">
                {title}
              </h3>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/70 dark:text-emerald-300 dark:border-emerald-800/70">
                <ShieldCheck className="w-3 h-3" />
                {equivalenceScore}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono mt-0.5">
              {language}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg p-0.5 bg-slate-200/70 dark:bg-[#060B18] border border-slate-300/60 dark:border-[#1C284E] text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => setViewMode('split')}
              className={cn(
                'px-2.5 py-1 rounded-md transition',
                viewMode === 'split'
                  ? 'bg-white dark:bg-[#111C3D] text-[#0066FF] dark:text-[#00C2FF] shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              )}
            >
              Split View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('unified')}
              className={cn(
                'px-2.5 py-1 rounded-md transition',
                viewMode === 'unified'
                  ? 'bg-white dark:bg-[#111C3D] text-[#0066FF] dark:text-[#00C2FF] shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              )}
            >
              Unified
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopyModern}
            className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-[#1C284E] hover:bg-slate-100 dark:hover:bg-[#1C284E] text-slate-600 dark:text-slate-300 text-xs font-semibold inline-flex items-center gap-1.5 transition"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy Clean Code'}</span>
          </button>
        </div>
      </div>

      {/* Metrics Bar */}
      {metrics && metrics.length > 0 && (
        <div className="px-5 py-2.5 bg-slate-100/60 dark:bg-[#060B18] border-b border-slate-200 dark:border-[#1C284E] flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-6">
            {metrics.map((m, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">{m.label}:</span>
                <span className="font-mono font-bold text-[#0066FF] dark:text-[#00C2FF] tabular-nums">{m.value}</span>
              </div>
            ))}
          </div>

          {onApply && (
            <button
              type="button"
              onClick={onApply}
              className="px-3 py-1 rounded-lg bg-[#0066FF] hover:bg-[#0052CC] text-white text-[11px] font-bold inline-flex items-center gap-1.5 shadow-sm transition"
            >
              <Sparkles className="w-3 h-3" />
              {applyLabel}
              <ArrowRight className="w-3 h-3" />
            </button>
          )}
        </div>
      )}

      {/* Diff Code Panels */}
      {viewMode === 'split' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 dark:divide-[#1C284E] bg-slate-50 dark:bg-[#060B18] text-slate-800 dark:text-slate-200 font-mono text-[11px]">
          {/* Left: Legacy */}
          <div className="overflow-x-auto max-h-80">
            <div className="px-4 py-2 bg-slate-100 dark:bg-[#0B132B] border-b border-slate-200 dark:border-[#1C284E] flex items-center justify-between text-[10px] font-bold text-rose-600 dark:text-rose-400 sticky top-0 z-10">
              <span>AS-IS · LEGACY CBO (SYNTAX WARNING)</span>
              <span>-{parsedLegacyLines.filter((l) => l.type === 'removed').length} lines</span>
            </div>
            <div className="p-3 space-y-0.5">
              {parsedLegacyLines.map((item, idx) => (
                <div
                  key={idx}
                  className={cn(
                    'flex items-start px-2 py-0.5 rounded leading-relaxed',
                    item.type === 'removed'
                      ? 'bg-rose-50 text-rose-900 border-l-2 border-rose-500 dark:bg-rose-950/55 dark:text-rose-200'
                      : 'text-slate-600 dark:text-slate-400'
                  )}
                >
                  <span className="w-8 shrink-0 text-slate-400 dark:text-slate-600 select-none tabular-nums">{item.line}</span>
                  <span className="w-4 shrink-0 select-none font-bold text-rose-500 dark:text-rose-400">
                    {item.type === 'removed' ? '-' : ' '}
                  </span>
                  <pre className="whitespace-pre overflow-x-auto">{item.code}</pre>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Clean Core */}
          <div className="overflow-x-auto max-h-80">
            <div className="px-4 py-2 bg-slate-100 dark:bg-[#0B132B] border-b border-slate-200 dark:border-[#1C284E] flex items-center justify-between text-[10px] font-bold text-emerald-600 dark:text-emerald-400 sticky top-0 z-10">
              <span>TO-BE · CLEAN ABAP 7.40+ (S/4HANA STANDARD)</span>
              <span>+{parsedModernLines.filter((l) => l.type === 'added').length} lines</span>
            </div>
            <div className="p-3 space-y-0.5">
              {parsedModernLines.map((item, idx) => (
                <div
                  key={idx}
                  className={cn(
                    'flex items-start px-2 py-0.5 rounded leading-relaxed',
                    item.type === 'added'
                      ? 'bg-emerald-50 text-emerald-900 border-l-2 border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200'
                      : 'text-slate-600 dark:text-slate-400'
                  )}
                >
                  <span className="w-8 shrink-0 text-slate-400 dark:text-slate-600 select-none tabular-nums">{item.line}</span>
                  <span className="w-4 shrink-0 select-none font-bold text-emerald-600 dark:text-emerald-400">
                    {item.type === 'added' ? '+' : ' '}
                  </span>
                  <pre className="whitespace-pre overflow-x-auto">{item.code}</pre>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-slate-50 dark:bg-[#060B18] text-slate-800 dark:text-slate-200 font-mono text-[11px] p-3 space-y-0.5 overflow-x-auto max-h-80">
          {parsedLegacyLines
            .filter((l) => l.type === 'removed')
            .map((item, idx) => (
              <div
                key={`rem-${idx}`}
                className="flex items-start px-2 py-0.5 rounded bg-rose-50 text-rose-900 border-l-2 border-rose-500 dark:bg-rose-950/50 dark:text-rose-200"
              >
                <span className="w-8 shrink-0 text-slate-400 dark:text-slate-600 select-none tabular-nums">{item.line}</span>
                <span className="w-4 shrink-0 select-none font-bold text-rose-500 dark:text-rose-400">-</span>
                <pre className="whitespace-pre">{item.code}</pre>
              </div>
            ))}
          {parsedModernLines.map((item, idx) => (
            <div
              key={`add-${idx}`}
              className={cn(
                'flex items-start px-2 py-0.5 rounded',
                item.type === 'added'
                  ? 'bg-emerald-50 text-emerald-900 border-l-2 border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200'
                  : 'text-slate-600 dark:text-slate-400'
              )}
            >
              <span className="w-8 shrink-0 text-slate-400 dark:text-slate-600 select-none tabular-nums">{item.line}</span>
              <span className="w-4 shrink-0 select-none font-bold text-emerald-600 dark:text-emerald-400">
                {item.type === 'added' ? '+' : ' '}
              </span>
              <pre className="whitespace-pre">{item.code}</pre>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
