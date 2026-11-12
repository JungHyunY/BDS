import React from 'react';
import { Server, Activity, Clock, Cpu, HardDrive, ArrowUpRight } from 'lucide-react';
import { cn } from '../../utils/cn';
import BdsStatusBeacon from './BdsStatusBeacon';
import BdsMetricGauge from './BdsMetricGauge';

/**
 * BdsNodeMonitorCard (BDS v2.0 Observability Suite)
 * Comprehensive infrastructure / service node telemetry card.
 */
export default function BdsNodeMonitorCard({
  nodeId = 'NODE-SAP-PRD-01',
  nodeName = 'SAP S/4HANA Core Gateway',
  status = 'online',
  latency = 14,
  uptime = '99.98%',
  cpu = 42,
  memory = 68,
  throughput = '1,240 req/s',
  lastChecked = 'Just now',
  onAction,
  actionLabel = 'Inspect Node',
  className = ''
}) {
  const isCritical = status === 'critical';
  const isWarning = status === 'warning';

  return (
    <div
      className={cn(
        'rounded-[var(--bds-radius,10px)] border p-5 transition-all duration-200 bg-white dark:bg-[#0B132B] flex flex-col justify-between gap-4 shadow-bds-card',
        isCritical
          ? 'border-rose-300 dark:border-rose-800/80 border-t-2 border-t-rose-500'
          : isWarning
          ? 'border-amber-300 dark:border-amber-800/80 border-t-2 border-t-amber-500'
          : 'border-slate-200/90 dark:border-[#1C284E] border-t-2 border-t-[#0066FF] hover:border-[#0066FF]/50 dark:hover:border-[#00C2FF]/50',
        className
      )}
    >
      {/* Top Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0">
          <div
            className={cn(
              'p-2.5 rounded-lg border shrink-0',
              isCritical
                ? 'bg-rose-50 border-rose-200 text-rose-600 dark:bg-rose-950/50 dark:border-rose-800 dark:text-rose-400'
                : isWarning
                ? 'bg-amber-50 border-amber-200 text-amber-600 dark:bg-amber-950/50 dark:border-amber-800 dark:text-amber-400'
                : 'bg-[#EFF6FF] border-[#BFDBFE] text-[#0066FF] dark:bg-[#0066FF]/15 dark:border-[#0066FF]/35 dark:text-[#00C2FF]'
            )}
          >
            <Server className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] font-bold text-[#0066FF] dark:text-[#00C2FF] tracking-wider uppercase truncate">
                {nodeId}
              </span>
            </div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate mt-0.5">
              {nodeName}
            </h4>
          </div>
        </div>

        <BdsStatusBeacon status={status} size="sm" />
      </div>

      {/* Key Telemetry Row */}
      <div className="grid grid-cols-3 gap-2 p-2.5 rounded-lg bg-slate-50 dark:bg-[#060B18] border border-slate-100 dark:border-[#1C284E]">
        <div>
          <span className="text-[10px] font-semibold text-slate-400 block">Latency</span>
          <span
            className={cn(
              'font-mono text-xs font-bold tabular-nums',
              latency > 200
                ? 'text-rose-600 dark:text-rose-400'
                : latency > 100
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-slate-800 dark:text-slate-100'
            )}
          >
            {latency} ms
          </span>
        </div>
        <div>
          <span className="text-[10px] font-semibold text-slate-400 block">Uptime</span>
          <span className="font-mono text-xs font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
            {uptime}
          </span>
        </div>
        <div>
          <span className="text-[10px] font-semibold text-slate-400 block">Throughput</span>
          <span className="font-mono text-xs font-bold text-slate-800 dark:text-slate-100 truncate block tabular-nums">
            {throughput}
          </span>
        </div>
      </div>

      {/* Resource Gauges */}
      <div className="space-y-3">
        <BdsMetricGauge
          variant="linear"
          label="CPU Load"
          value={cpu}
          unit="%"
          icon={Cpu}
          thresholds={{ warning: 75, critical: 90 }}
        />
        <BdsMetricGauge
          variant="linear"
          label="Memory Allocation"
          value={memory}
          unit="%"
          icon={HardDrive}
          thresholds={{ warning: 80, critical: 92 }}
        />
      </div>

      {/* Footer */}
      <div className="pt-3 border-t border-slate-100 dark:border-[#1C284E] flex items-center justify-between text-[11px] text-slate-400">
        <span className="inline-flex items-center gap-1 font-mono">
          <Clock className="w-3 h-3" />
          Synced: {lastChecked}
        </span>
        {onAction && (
          <button
            type="button"
            onClick={onAction}
            className="inline-flex items-center gap-1 font-semibold text-[#0066FF] dark:text-[#00C2FF] hover:underline"
          >
            {actionLabel}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
