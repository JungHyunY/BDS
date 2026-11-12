import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Search, Trash2, Copy, Check, ArrowDown, Filter } from 'lucide-react';

/**
 * BdsLogConsole
 * Live Streaming Log Viewer and Terminal for System Observability & Tracing.
 */

const LEVEL_STYLES = {
  INFO: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/70 dark:text-blue-300 dark:border-blue-800',
  WARN: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-800',
  ERROR: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/70 dark:text-rose-300 dark:border-rose-800',
  DEBUG: 'bg-slate-100 text-slate-600 border-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:border-slate-700',
};

export default function BdsLogConsole({
  title = 'Real-time System Logs',
  logs = [],
  maxHeight = '360px',
  showSearch = true,
  showLevelFilter = true,
  autoScroll: defaultAutoScroll = true,
  onClear,
  className = '',
}) {
  const [search, setSearch] = useState('');
  const [levelFilter, setLevelFilter] = useState('ALL');
  const [autoScroll, setAutoScroll] = useState(defaultAutoScroll);
  const [copied, setCopied] = useState(false);
  const logContainerRef = useRef(null);

  // Auto-scroll to bottom on new logs
  useEffect(() => {
    if (autoScroll && logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs, autoScroll]);

  // Filtering
  const filteredLogs = logs.filter((log) => {
    if (levelFilter !== 'ALL' && log.level !== levelFilter) return false;
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      log.message?.toLowerCase().includes(q) ||
      log.source?.toLowerCase().includes(q) ||
      log.timestamp?.toLowerCase().includes(q)
    );
  });

  const handleCopy = () => {
    const text = filteredLogs
      .map((l) => `[${l.timestamp}] [${l.level}] ${l.source ? `[${l.source}] ` : ''}${l.message}`)
      .join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-xs flex flex-col font-sans ${className}`}>
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900 gap-2">
        <div className="flex items-center gap-2">
          <Terminal className="w-4 h-4 text-slate-600 dark:text-slate-400" />
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200">{title}</span>
          <span className="font-mono text-[11px] text-slate-500 bg-slate-200/60 dark:bg-slate-800 px-2 py-0.5 rounded-full font-semibold">
            {filteredLogs.length} lines
          </span>
        </div>

        {/* Toolbar Controls */}
        <div className="flex items-center gap-2 flex-wrap text-xs">
          {showSearch && (
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="로그 검색..."
                className="pl-8 pr-3 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-blue-500 w-36 sm:w-48"
              />
            </div>
          )}

          {showLevelFilter && (
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="px-2 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-xs text-slate-700 dark:text-slate-200 font-semibold focus:outline-none cursor-pointer"
            >
              <option value="ALL">전체 레벨</option>
              <option value="INFO">INFO</option>
              <option value="WARN">WARN</option>
              <option value="ERROR">ERROR</option>
              <option value="DEBUG">DEBUG</option>
            </select>
          )}

          <button
            onClick={() => setAutoScroll(!autoScroll)}
            className={`p-1.5 rounded-lg border text-xs cursor-pointer transition-colors ${
              autoScroll
                ? 'bg-blue-50 text-[#0066FF] border-blue-200 dark:bg-blue-950 dark:border-blue-800'
                : 'bg-white text-slate-400 border-slate-200 dark:bg-slate-800 dark:border-slate-700'
            }`}
            title={autoScroll ? '자동 스크롤 켜짐' : '자동 스크롤 꺼짐'}
          >
            <ArrowDown className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handleCopy}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 cursor-pointer transition-colors"
            title="로그 전체 복사"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          </button>

          {onClear && (
            <button
              onClick={onClear}
              className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-rose-600 hover:bg-rose-50 cursor-pointer transition-colors"
              title="로그 지우기"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Log Console Body */}
      <div
        ref={logContainerRef}
        className="overflow-y-auto p-4 bg-[#060B18] text-slate-200 font-mono text-[11px] leading-relaxed divide-y divide-slate-800/40"
        style={{ maxHeight }}
      >
        {filteredLogs.length === 0 ? (
          <div className="text-center py-12 text-slate-500 font-mono">
            표시할 로그 데이터가 없습니다.
          </div>
        ) : (
          filteredLogs.map((item, idx) => {
            const lvl = item.level || 'INFO';
            const lvlClass = LEVEL_STYLES[lvl] || LEVEL_STYLES.INFO;
            return (
              <div key={item.id || idx} className="py-1.5 flex items-start gap-2.5 hover:bg-slate-800/30 px-1 rounded transition-colors">
                <span className="text-slate-500 select-none shrink-0 text-[10px]">
                  {item.timestamp || '00:00:00'}
                </span>
                <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold border shrink-0 ${lvlClass}`}>
                  {lvl}
                </span>
                {item.source && (
                  <span className="text-cyan-400 font-bold shrink-0">
                    [{item.source}]
                  </span>
                )}
                <span className="text-slate-300 break-all whitespace-pre-wrap flex-1">
                  {item.message}
                </span>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
