import React, { useState, useMemo } from 'react';
import { Search, ChevronUp, ChevronDown, ChevronLeft, ChevronRight, Activity, ShieldCheck, ShieldAlert, AlertTriangle } from 'lucide-react';

/**
 * BdsTelemetryTable (Astryx Primitive for Real-Time Threat Streams & High-Density Telemetry)
 * Features live status diodes, micro-telemetry metrics, rapid sorting, and search filtering.
 */
export function BdsTelemetryTable({
  columns = [],
  data = [],
  showDiodes = true,
  searchable = true,
  pageSize = 10,
  onRowClick,
  className = ''
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortKey, setSortKey] = useState(null);
  const [sortDir, setSortDir] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);

  // Search filter
  const filteredData = useMemo(() => {
    if (!searchTerm.trim()) return data;
    const term = searchTerm.toLowerCase();
    return data.filter((row) =>
      Object.values(row).some((val) =>
        String(val).toLowerCase().includes(term)
      )
    );
  }, [data, searchTerm]);

  // Sorting
  const sortedData = useMemo(() => {
    if (!sortKey) return filteredData;
    return [...filteredData].sort((a, b) => {
      const valA = a[sortKey];
      const valB = b[sortKey];
      if (valA === valB) return 0;
      if (valA == null) return 1;
      if (valB == null) return -1;
      const compare = valA > valB ? 1 : -1;
      return sortDir === 'asc' ? compare : -compare;
    });
  }, [filteredData, sortKey, sortDir]);

  // Pagination
  const totalPages = Math.ceil(sortedData.length / pageSize) || 1;
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, currentPage, pageSize]);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const renderDiode = (statusVal) => {
    const status = String(statusVal).toUpperCase();
    if (status.includes('CRIT') || status.includes('ERR') || status.includes('BLOCK') || status.includes('FAIL')) {
      return (
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-rose-500/10 text-rose-500 border border-rose-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
          <span className="w-1.5 h-1.5 -ml-3 rounded-full bg-rose-500" />
          {statusVal}
        </span>
      );
    }
    if (status.includes('WARN') || status.includes('DEGRAD') || status.includes('HIGH')) {
      return (
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-500/10 text-amber-500 border border-amber-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
          {statusVal}
        </span>
      );
    }
    if (status.includes('NOMINAL') || status.includes('OK') || status.includes('SAFE') || status.includes('SUCCESS')) {
      return (
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          {statusVal}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium bg-[#00C2FF]/10 text-[#00C2FF] border border-[#00C2FF]/20">
        <span className="w-1.5 h-1.5 rounded-full bg-[#00C2FF]" />
        {statusVal}
      </span>
    );
  };

  return (
    <div className={`flex flex-col w-full rounded-xl border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] overflow-hidden ${className}`}>
      {/* Top Header & Search Bar */}
      {searchable && (
        <div className="flex items-center justify-between p-3.5 border-b border-slate-200 dark:border-[#1C284E] bg-slate-50/50 dark:bg-[#060B18]/60">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#0066FF] dark:text-[#00C2FF]" />
            <span className="text-xs font-bold tracking-wider text-slate-700 dark:text-slate-300 uppercase">
              실시간 텔레메트리 스트림 ({sortedData.length}건)
            </span>
          </div>
          <div className="relative w-64">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="IP, 위협 벡터, 상태 검색..."
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] text-slate-800 dark:text-slate-200 focus:outline-none focus:border-[#0066FF] dark:focus:border-[#00C2FF]"
            />
          </div>
        </div>
      )}

      {/* Table Body */}
      <div className="overflow-x-auto w-full">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-200 dark:border-[#1C284E] bg-slate-100/60 dark:bg-[#111C3D]/80 text-slate-500 dark:text-slate-400 font-medium">
              {columns.map((col) => (
                <th
                  key={col.key}
                  style={{ width: col.width }}
                  onClick={() => col.sortable && handleSort(col.key)}
                  className={`p-3 ${col.sortable ? 'cursor-pointer hover:text-slate-800 dark:hover:text-slate-200 select-none' : ''} ${
                    col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'
                  }`}
                >
                  <div className={`inline-flex items-center gap-1 ${col.align === 'right' ? 'justify-end' : col.align === 'center' ? 'justify-center' : ''}`}>
                    <span>{col.title}</span>
                    {col.sortable && (
                      <span className="text-slate-400">
                        {sortKey === col.key ? (
                          sortDir === 'asc' ? <ChevronUp className="w-3 h-3 text-[#0066FF] dark:text-[#00C2FF]" /> : <ChevronDown className="w-3 h-3 text-[#0066FF] dark:text-[#00C2FF]" />
                        ) : (
                          <ChevronUp className="w-3 h-3 opacity-30" />
                        )}
                      </span>
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-[#1C284E]/50 font-mono">
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="text-center py-8 text-slate-400 dark:text-slate-500 font-sans text-xs">
                  탐지된 텔레메트리 데이터가 없습니다.
                </td>
              </tr>
            ) : (
              paginatedData.map((row, idx) => (
                <tr
                  key={row.id || idx}
                  onClick={() => onRowClick && onRowClick(row)}
                  className={`transition-colors hover:bg-slate-50 dark:hover:bg-[#111C3D]/60 ${
                    onRowClick ? 'cursor-pointer' : ''
                  }`}
                >
                  {columns.map((col) => {
                    const val = row[col.key];
                    const isStatusCol = col.key.toLowerCase().includes('status') || col.key.toLowerCase().includes('threat') || col.key.toLowerCase().includes('level');
                    return (
                      <td
                        key={col.key}
                        className={`p-3 text-slate-800 dark:text-slate-200 ${
                          col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'
                        }`}
                      >
                        {showDiodes && isStatusCol ? renderDiode(val) : val}
                      </td>
                    );
                  })}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between p-3 border-t border-slate-200 dark:border-[#1C284E] bg-slate-50/50 dark:bg-[#060B18]/60 text-xs text-slate-500 dark:text-slate-400">
          <span>
            페이지 {currentPage} / {totalPages}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="p-1 rounded hover:bg-slate-200 dark:hover:bg-[#1C284E] disabled:opacity-40 disabled:pointer-events-none"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={currentPage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="p-1 rounded hover:bg-slate-200 dark:hover:bg-[#1C284E] disabled:opacity-40 disabled:pointer-events-none"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default BdsTelemetryTable;
