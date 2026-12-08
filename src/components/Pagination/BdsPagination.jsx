import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../utils/cn';

function buildPageList(page, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages = [1];
  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);
  if (start > 2) pages.push('ellipsis-left');
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < totalPages - 1) pages.push('ellipsis-right');
  pages.push(totalPages);
  return pages;
}

export default function BdsPagination({
  page = 1,
  totalPages = 1,
  totalItems,
  onPageChange,
  className,
}) {
  const safeTotal = Math.max(1, totalPages);
  const safePage = Math.min(Math.max(1, page), safeTotal);
  const pages = buildPageList(safePage, safeTotal);

  const go = (p) => {
    if (p >= 1 && p <= safeTotal && p !== safePage && onPageChange) {
      onPageChange(p);
    }
  };

  const btnBase =
    'min-w-[28px] h-7 px-2 rounded-md text-xs font-mono font-medium inline-flex items-center justify-center transition-colors border';

  return (
    <nav aria-label="Pagination" className={cn('flex items-center justify-between gap-3 flex-wrap', className)}>
      {totalItems !== undefined && (
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
          Total <strong className="text-slate-800 dark:text-slate-200">{Number(totalItems).toLocaleString()}</strong>
        </span>
      )}
      <div className="flex items-center gap-1 ml-auto">
        <button
          type="button"
          onClick={() => go(safePage - 1)}
          disabled={safePage <= 1}
          aria-label="Previous page"
          className={cn(
            btnBase,
            'border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] text-slate-600 dark:text-slate-300',
            safePage <= 1 ? 'opacity-40 cursor-not-allowed' : 'hover:bg-slate-100 dark:hover:bg-[#1C284E]'
          )}
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        {pages.map((p, idx) =>
          typeof p === 'string' ? (
            <span key={`${p}_${idx}`} className="px-1.5 text-xs text-slate-400 select-none">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              aria-current={p === safePage ? 'page' : undefined}
              onClick={() => go(p)}
              className={cn(
                btnBase,
                p === safePage
                  ? 'bg-[#0066FF] border-[#0066FF] text-white'
                  : 'border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1C284E]'
              )}
            >
              {p}
            </button>
          )
        )}

        <button
          type="button"
          onClick={() => go(safePage + 1)}
          disabled={safePage >= safeTotal}
          aria-label="Next page"
          className={cn(
            btnBase,
            'border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] text-slate-600 dark:text-slate-300',
            safePage >= safeTotal ? 'opacity-40 cursor-not-allowed' : 'hover:bg-slate-100 dark:hover:bg-[#1C284E]'
          )}
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </nav>
  );
}
