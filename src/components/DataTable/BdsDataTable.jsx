import React, { useState, useMemo } from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown, ChevronLeft, ChevronRight, Check } from 'lucide-react';

const SUCCESS_STATUSES = new Set([
  'posted', 'active', 'completed', 'approved', 'online', 'healthy',
  '승인완료', '승인 완료', '전기완료', '정상', '가동중', '검증완료'
]);

const WARNING_STATUSES = new Set([
  'pending', 'in review', 'warning', 'degraded', 'processing',
  '결재대기', '결재 대기', '검토중', '주의', '대기'
]);

const DANGER_STATUSES = new Set([
  'rejected', 'error', 'failed', 'critical', 'blocked',
  '반려', '오류', '장애', '차단', '실패'
]);

function getStatusBadgeClass(rawVal) {
  const norm = String(rawVal || '').trim().toLowerCase();
  if (SUCCESS_STATUSES.has(norm)) {
    return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70';
  }
  if (WARNING_STATUSES.has(norm)) {
    return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70';
  }
  if (DANGER_STATUSES.has(norm)) {
    return 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/70';
  }
  return 'bg-[#EFF6FF] text-[#0066FF] border-[#BFDBFE] dark:bg-[#0066FF]/15 dark:text-[#00C2FF] dark:border-[#0066FF]/35';
}

/**
 * BdsDataTable (Enterprise SAP ALV / Fiori Smart Data Grid)
 * Supports sorting, multi-row checkbox selection, custom cell renderers, bilingual status badges, and pagination.
 */
export function BdsDataTable({
  columns = [],
  data = [],
  selectable = true,
  pageSize = 5,
  rowKey,
  onRowClick,
  onSelectionChange,
  onSelectRow,
  className = ''
}) {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: null });
  const [selectedIds, setSelectedIds] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  const getRowId = (row, index) => {
    if (rowKey) {
      return typeof rowKey === 'function' ? rowKey(row, index) : row[rowKey];
    }
    return row.id ?? row.key ?? row._id ?? `row-${index}`;
  };

  const notifySelection = (next) => {
    setSelectedIds(next);
    onSelectionChange && onSelectionChange(next);
    onSelectRow && onSelectRow(next);
  };

  const handleSort = (key, sortable) => {
    if (sortable === false) return;
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    } else if (sortConfig.key === key && sortConfig.direction === 'desc') {
      direction = null;
    }
    setSortConfig({ key: direction ? key : null, direction });
  };

  const sortedData = useMemo(() => {
    if (!sortConfig.key || !sortConfig.direction) return data;
    return [...data].sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [data, sortConfig]);

  const totalPages = Math.max(1, Math.ceil(sortedData.length / pageSize));
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return sortedData.slice(start, start + pageSize);
  }, [sortedData, currentPage, pageSize]);

  const allSelected =
    paginatedData.length > 0 &&
    paginatedData.every((row, idx) =>
      selectedIds.includes(getRowId(row, (currentPage - 1) * pageSize + idx))
    );

  const toggleAll = () => {
    const pageKeys = paginatedData.map((r, idx) =>
      getRowId(r, (currentPage - 1) * pageSize + idx)
    );
    if (allSelected) {
      const next = selectedIds.filter((id) => !pageKeys.includes(id));
      notifySelection(next);
    } else {
      const next = Array.from(new Set([...selectedIds, ...pageKeys]));
      notifySelection(next);
    }
  };

  const toggleRow = (id, e) => {
    e.stopPropagation();
    const next = selectedIds.includes(id)
      ? selectedIds.filter((item) => item !== id)
      : [...selectedIds, id];
    notifySelection(next);
  };

  return (
    <div className={`rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] overflow-hidden shadow-bds-card ${className}`}>
      {/* Top Toolbar */}
      <div className="px-5 py-3 border-b border-slate-200 dark:border-[#1C284E] flex items-center justify-between bg-slate-50/60 dark:bg-[#111C3D]/50 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-700 dark:text-slate-200">
            Total Records ({sortedData.length})
          </span>
          {selectedIds.length > 0 && (
            <span className="px-2 py-0.5 rounded bg-[#EFF6FF] dark:bg-[#0066FF]/20 text-[#0066FF] dark:text-[#00C2FF] font-mono font-semibold text-[11px] tabular-nums">
              {selectedIds.length} selected
            </span>
          )}
        </div>
        <div className="text-slate-400 font-mono text-[11px]">
          SAP ALV Grid · BDS v2.0
        </div>
      </div>

      {/* Table Body */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="border-b border-slate-200 dark:border-[#1C284E] bg-slate-50 dark:bg-[#060B18] text-slate-500 dark:text-slate-400 font-semibold">
              {selectable && (
                <th className="py-3 px-4 w-10 text-center">
                  <button
                    type="button"
                    onClick={toggleAll}
                    aria-label="Select all rows"
                    className={`w-4 h-4 rounded flex items-center justify-center border transition ${
                      allSelected
                        ? 'bg-[#0066FF] border-[#0066FF] text-white'
                        : 'border-slate-300 dark:border-[#263563] bg-white dark:bg-[#0B132B]'
                    }`}
                  >
                    {allSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </button>
                </th>
              )}
              {columns.map((col) => {
                const isSorted = sortConfig.key === col.key;
                return (
                  <th
                    key={col.key}
                    onClick={() => handleSort(col.key, col.sortable)}
                    className={`py-3 px-4 select-none ${
                      col.sortable !== false ? 'cursor-pointer hover:text-slate-900 dark:hover:text-white' : ''
                    } ${col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'}`}
                    style={{ width: col.width }}
                  >
                    <div className={`inline-flex items-center gap-1.5 ${col.align === 'right' ? 'justify-end' : ''}`}>
                      <span>{col.label || col.title}</span>
                      {col.sortable !== false && (
                        <span className="text-slate-400">
                          {isSorted && sortConfig.direction === 'asc' ? (
                            <ArrowUp className="w-3.5 h-3.5 text-[#0066FF] dark:text-[#00C2FF]" />
                          ) : isSorted && sortConfig.direction === 'desc' ? (
                            <ArrowDown className="w-3.5 h-3.5 text-[#0066FF] dark:text-[#00C2FF]" />
                          ) : (
                            <ArrowUpDown className="w-3 h-3 opacity-40" />
                          )}
                        </span>
                      )}
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/60 dark:divide-[#1C284E]/70">
            {paginatedData.map((row, idx) => {
              const rowId = getRowId(row, (currentPage - 1) * pageSize + idx);
              const isSelected = selectedIds.includes(rowId);
              return (
                <tr
                  key={rowId}
                  onClick={() => onRowClick && onRowClick(row)}
                  className={`transition ${
                    isSelected
                      ? 'bg-[#EFF6FF]/60 dark:bg-[#0066FF]/15'
                      : 'hover:bg-slate-50 dark:hover:bg-[#111C3D]/60'
                  } ${onRowClick ? 'cursor-pointer' : ''}`}
                >
                  {selectable && (
                    <td className="py-3 px-4 text-center">
                      <button
                        type="button"
                        onClick={(e) => toggleRow(rowId, e)}
                        aria-label={`Select row ${rowId}`}
                        className={`w-4 h-4 rounded flex items-center justify-center border transition ${
                          isSelected
                            ? 'bg-[#0066FF] border-[#0066FF] text-white'
                            : 'border-slate-300 dark:border-[#263563] bg-white dark:bg-[#060B18]'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                      </button>
                    </td>
                  )}
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`py-3 px-4 ${
                        col.mono || col.align === 'right'
                          ? 'font-mono text-[11px] tabular-nums'
                          : 'font-sans'
                      } ${
                        col.align === 'right'
                          ? 'text-right font-semibold'
                          : col.align === 'center'
                          ? 'text-center'
                          : 'text-left'
                      } text-slate-700 dark:text-slate-200`}
                    >
                      {typeof col.render === 'function' ? (
                        col.render(row[col.key], row)
                      ) : col.key === 'status' ? (
                        <span className={`inline-flex items-center px-2 py-0.5 rounded text-[11px] font-bold border ${getStatusBadgeClass(row[col.key])}`}>
                          {row[col.key]}
                        </span>
                      ) : (
                        row[col.key]
                      )}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="px-5 py-3 border-t border-slate-200 dark:border-[#1C284E] flex items-center justify-between text-xs bg-slate-50/40 dark:bg-[#060B18]/60">
        <span className="text-slate-500 dark:text-slate-400 font-mono text-[11px] tabular-nums">
          Page {currentPage} of {totalPages}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-[#1C284E] hover:bg-slate-100 dark:hover:bg-[#111C3D] disabled:opacity-40 transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-[#1C284E] hover:bg-slate-100 dark:hover:bg-[#111C3D] disabled:opacity-40 transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
export default BdsDataTable;
