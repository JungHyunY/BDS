import React, { useState, useMemo, useEffect } from 'react';
import { Plus, Trash2, Save, RotateCcw, Search, ChevronRight, Layers, AlertCircle, Check } from 'lucide-react';

/**
 * BdsCrudTable (Enterprise SAP SM30 / SM34 Universal Table Maintenance & View Cluster)
 * 
 * Provides full inline cell editing, dynamic row insertion/deletion, dirty state tracking,
 * and optional multi-level view cluster navigation.
 */
export function BdsCrudTable({
  title = 'SAP Table Maintenance (SM30/SM34)',
  tableCode = 'TABLE_VIEW',
  columns = [],
  data = [],
  clusters = [],
  activeCluster = '',
  onClusterChange,
  onSave,
  onRowChange,
  className = ''
}) {
  const [rows, setRows] = useState(data);
  const [selectedIds, setSelectedIds] = useState([]);
  const [dirtyIds, setDirtyIds] = useState(new Set());
  const [newIds, setNewIds] = useState(new Set());
  const [deletedRows, setDeletedRows] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Sync with incoming data when it changes
  useEffect(() => {
    setRows(data);
    setSelectedIds([]);
    setDirtyIds(new Set());
    setNewIds(new Set());
    setDeletedRows([]);
  }, [data]);

  const isDirty = dirtyIds.size > 0 || newIds.size > 0 || deletedRows.length > 0;

  // Row selection
  const toggleSelectAll = (filteredRows) => {
    if (selectedIds.length === filteredRows.length && filteredRows.length > 0) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredRows.map((r, idx) => r.id ?? idx));
    }
  };

  const toggleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Add new entry
  const handleAddEntry = () => {
    const tempId = `NEW_${Date.now()}`;
    const newRow = { id: tempId };
    columns.forEach((col) => {
      newRow[col.key] = col.defaultValue ?? '';
    });

    setRows((prev) => [newRow, ...prev]);
    setNewIds((prev) => new Set(prev).add(tempId));
    setDirtyIds((prev) => new Set(prev).add(tempId));
  };

  // Delete selected entries
  const handleDeleteSelected = () => {
    if (selectedIds.length === 0) return;
    const removed = rows.filter((r, idx) => selectedIds.includes(r.id ?? idx));
    const remaining = rows.filter((r, idx) => !selectedIds.includes(r.id ?? idx));

    setDeletedRows((prev) => [...prev, ...removed]);
    setRows(remaining);
    setSelectedIds([]);
  };

  // Handle cell value change
  const handleCellChange = (rowId, key, value) => {
    setRows((prev) =>
      prev.map((r, idx) => {
        const currentId = r.id ?? idx;
        if (currentId === rowId) {
          const updated = { ...r, [key]: value };
          onRowChange && onRowChange(updated);
          return updated;
        }
        return r;
      })
    );
    setDirtyIds((prev) => new Set(prev).add(rowId));
  };

  // Discard all changes
  const handleDiscard = () => {
    setRows(data);
    setSelectedIds([]);
    setDirtyIds(new Set());
    setNewIds(new Set());
    setDeletedRows([]);
  };

  // Save changes
  const handleSave = () => {
    if (!isDirty) return;
    const addedRows = rows.filter((r) => newIds.has(r.id));
    const modifiedRows = rows.filter((r) => dirtyIds.has(r.id) && !newIds.has(r.id));

    onSave && onSave(rows, { addedRows, modifiedRows, deletedRows });

    setDirtyIds(new Set());
    setNewIds(new Set());
    setDeletedRows([]);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  // Filtered rows by search query
  const filteredRows = useMemo(() => {
    if (!searchQuery.trim()) return rows;
    const q = searchQuery.toLowerCase();
    return rows.filter((r) =>
      Object.values(r).some((val) => String(val).toLowerCase().includes(q))
    );
  }, [rows, searchQuery]);

  return (
    <div className={`rounded-[var(--bds-radius,10px)] border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] overflow-hidden shadow-bds-card ${className}`}>
      {/* Top Header & Toolbar */}
      <div className="px-5 py-3.5 border-b border-slate-200 dark:border-[#1C284E] bg-slate-50/70 dark:bg-[#111C3D]/60 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-sm text-slate-800 dark:text-slate-100">{title}</span>
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {tableCode}
            </span>
          </div>
          {isDirty && (
            <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300 border border-amber-300 dark:border-amber-700 animate-pulse">
              <AlertCircle className="w-3.5 h-3.5" />
              변경사항 미저장 ({dirtyIds.size + deletedRows.length}건)
            </span>
          )}
          {saveSuccess && (
            <span className="flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700">
              <Check className="w-3.5 h-3.5" />
              저장 완료
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Quick Search */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="테이블 검색..."
              className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#070D1E] text-slate-700 dark:text-slate-200 focus:outline-none focus:border-[#0066FF] w-36 sm:w-48 transition"
            />
          </div>

          <button
            type="button"
            onClick={handleAddEntry}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#111C3D] border border-slate-300 dark:border-[#1C284E] text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#1A2850] shadow-sm transition"
          >
            <Plus className="w-3.5 h-3.5 text-[#0066FF]" />
            신규 엔트리
          </button>

          <button
            type="button"
            onClick={handleDeleteSelected}
            disabled={selectedIds.length === 0}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#111C3D] border border-rose-200 dark:border-rose-900/50 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 disabled:opacity-40 disabled:cursor-not-allowed shadow-sm transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
            선택 삭제 ({selectedIds.length})
          </button>

          <button
            type="button"
            onClick={handleDiscard}
            disabled={!isDirty}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-slate-200 dark:border-[#1C284E] text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#111C3D] disabled:opacity-30 disabled:cursor-not-allowed transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            취소
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={!isDirty}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-[#0066FF] text-white hover:bg-[#0052CC] disabled:opacity-40 disabled:cursor-not-allowed shadow-sm transition"
          >
            <Save className="w-3.5 h-3.5" />
            저장
          </button>
        </div>
      </div>

      {/* Main Body (Cluster Sidebar + Grid) */}
      <div className="flex flex-col lg:flex-row">
        {/* Optional SM34 View Cluster Navigation */}
        {clusters && clusters.length > 0 && (
          <div className="w-full lg:w-64 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-[#1C284E] bg-slate-50/30 dark:bg-[#091024]/50 p-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 px-2">
              <Layers className="w-3.5 h-3.5 text-[#0066FF]" />
              뷰 클러스터 계층 구조
            </div>
            <div className="space-y-1">
              {clusters.map((c) => {
                const isActive = (activeCluster || clusters[0].id) === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => onClusterChange && onClusterChange(c.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-left transition ${
                      isActive
                        ? 'bg-[#EFF6FF] dark:bg-[#0066FF]/20 text-[#0066FF] dark:text-[#00C2FF] font-bold border border-[#BFDBFE] dark:border-[#0066FF]/40'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-[#111C3D]'
                    }`}
                  >
                    <span>{c.label}</span>
                    <span className="text-[11px] font-mono opacity-60">({c.count ?? 0})</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Editable Table Container */}
        <div className="flex-1 overflow-x-auto min-h-[320px]">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-[#1C284E] bg-slate-50 dark:bg-[#0E1738]">
                <th className="py-2.5 px-3 w-10 text-center">
                  <input
                    type="checkbox"
                    checked={filteredRows.length > 0 && selectedIds.length === filteredRows.length}
                    onChange={() => toggleSelectAll(filteredRows)}
                    className="rounded border-slate-300 dark:border-[#1C284E] text-[#0066FF] focus:ring-0 cursor-pointer"
                  />
                </th>
                {columns.map((col) => (
                  <th
                    key={col.key}
                    style={{ width: col.width }}
                    className="py-2.5 px-3 font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap"
                  >
                    <div className="flex items-center gap-1">
                      {col.label}
                      {col.required && <span className="text-rose-500">*</span>}
                    </div>
                  </th>
                ))}
                <th className="py-2.5 px-3 w-16 text-center text-slate-400 font-mono text-[11px]">
                  상태
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#152042]">
              {filteredRows.length === 0 ? (
                <tr>
                  <td colSpan={columns.length + 2} className="py-12 text-center text-slate-400 text-xs">
                    표시할 테이블 레코드가 없습니다.
                  </td>
                </tr>
              ) : (
                filteredRows.map((row, idx) => {
                  const rowId = row.id ?? idx;
                  const isSelected = selectedIds.includes(rowId);
                  const isNew = newIds.has(rowId);
                  const isRowDirty = dirtyIds.has(rowId);

                  return (
                    <tr
                      key={rowId}
                      className={`hover:bg-slate-50/80 dark:hover:bg-[#111C3D]/40 transition ${
                        isSelected ? 'bg-blue-50/50 dark:bg-[#0066FF]/10' : ''
                      } ${isNew ? 'bg-emerald-50/40 dark:bg-emerald-950/20' : ''}`}
                    >
                      <td className="py-2 px-3 text-center">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleSelectRow(rowId)}
                          className="rounded border-slate-300 dark:border-[#1C284E] text-[#0066FF] focus:ring-0 cursor-pointer"
                        />
                      </td>

                      {/* Editable Cells */}
                      {columns.map((col) => {
                        const cellVal = row[col.key] ?? '';
                        const isColEditable = col.editable !== false;

                        return (
                          <td key={col.key} className="py-1.5 px-3">
                            {isColEditable ? (
                              col.type === 'select' ? (
                                <select
                                  value={cellVal}
                                  onChange={(e) => handleCellChange(rowId, col.key, e.target.value)}
                                  className="w-full py-1 px-2 rounded border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#070D1E] text-slate-800 dark:text-slate-100 focus:outline-none focus:border-[#0066FF] transition"
                                >
                                  {(col.options || []).map((opt) => (
                                    <option key={opt.value} value={opt.value}>
                                      {opt.label}
                                    </option>
                                  ))}
                                </select>
                              ) : (
                                <input
                                  type={col.type === 'number' ? 'number' : 'text'}
                                  value={cellVal}
                                  onChange={(e) => handleCellChange(rowId, col.key, e.target.value)}
                                  className="w-full py-1 px-2 rounded border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#070D1E] text-slate-800 dark:text-slate-100 focus:outline-none focus:border-[#0066FF] transition"
                                />
                              )
                            ) : (
                              <span className="text-slate-700 dark:text-slate-300 font-mono">
                                {cellVal}
                              </span>
                            )}
                          </td>
                        );
                      })}

                      {/* Row State Status Badge */}
                      <td className="py-2 px-3 text-center">
                        {isNew ? (
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300">
                            신규
                          </span>
                        ) : isRowDirty ? (
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300">
                            수정
                          </span>
                        ) : (
                          <span className="text-slate-400 text-[11px]">-</span>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer Status Bar */}
      <div className="px-5 py-2.5 border-t border-slate-200 dark:border-[#1C284E] bg-slate-50/50 dark:bg-[#0E1738]/50 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
        <div>
          총 <span className="font-bold text-slate-700 dark:text-slate-200">{rows.length}</span>개 엔트리
          {deletedRows.length > 0 && ` (삭제 대기: ${deletedRows.length}개)`}
        </div>
        <div className="font-mono text-[10px] text-slate-400">
          SAP View Cluster Maintenance · BDS v2.0
        </div>
      </div>
    </div>
  );
}

export default BdsCrudTable;
