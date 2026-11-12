import React from 'react';

/**
 * BdsGrid & BdsGridCol
 * Enterprise 12-Column Responsive CSS Grid System for Dashboards & Observability Layouts
 */

const GAP_MAP = {
  none: 'gap-0',
  xs: 'gap-1.5', // 6px
  sm: 'gap-3',   // 12px
  md: 'gap-4',   // 16px
  lg: 'gap-6',   // 24px
  xl: 'gap-8',   // 32px
};

const COLS_MAP = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-6',
  7: 'grid-cols-7',
  8: 'grid-cols-8',
  9: 'grid-cols-9',
  10: 'grid-cols-10',
  11: 'grid-cols-11',
  12: 'grid-cols-12',
};

const COLS_SM_MAP = {
  1: 'sm:grid-cols-1',
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-3',
  4: 'sm:grid-cols-4',
  6: 'sm:grid-cols-6',
  12: 'sm:grid-cols-12',
};

const COLS_MD_MAP = {
  1: 'md:grid-cols-1',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-4',
  6: 'md:grid-cols-6',
  12: 'md:grid-cols-12',
};

const COLS_LG_MAP = {
  1: 'lg:grid-cols-1',
  2: 'lg:grid-cols-2',
  3: 'lg:grid-cols-3',
  4: 'lg:grid-cols-4',
  5: 'lg:grid-cols-5',
  6: 'lg:grid-cols-6',
  12: 'lg:grid-cols-12',
};

const COLS_XL_MAP = {
  1: 'xl:grid-cols-1',
  2: 'xl:grid-cols-2',
  3: 'xl:grid-cols-3',
  4: 'xl:grid-cols-4',
  5: 'xl:grid-cols-5',
  6: 'xl:grid-cols-6',
  12: 'xl:grid-cols-12',
};

export function BdsGrid({
  children,
  cols = 12,
  colsSm,
  colsMd,
  colsLg,
  colsXl,
  gap = 'md',
  autoFit = false,
  minColWidth = '280px',
  className = '',
  ...props
}) {
  const gapClass = GAP_MAP[gap] || GAP_MAP.md;

  if (autoFit) {
    return (
      <div
        className={`grid ${gapClass} ${className}`}
        style={{ gridTemplateColumns: `repeat(auto-fit, minmax(${minColWidth}, 1fr))` }}
        {...props}
      >
        {children}
      </div>
    );
  }

  const baseCol = COLS_MAP[cols] || 'grid-cols-12';
  const smCol = colsSm ? COLS_SM_MAP[colsSm] || '' : '';
  const mdCol = colsMd ? COLS_MD_MAP[colsMd] || '' : '';
  const lgCol = colsLg ? COLS_LG_MAP[colsLg] || '' : '';
  const xlCol = colsXl ? COLS_XL_MAP[colsXl] || '' : '';

  return (
    <div
      className={`grid ${baseCol} ${smCol} ${mdCol} ${lgCol} ${xlCol} ${gapClass} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

const SPAN_MAP = {
  1: 'col-span-1',
  2: 'col-span-2',
  3: 'col-span-3',
  4: 'col-span-4',
  5: 'col-span-5',
  6: 'col-span-6',
  7: 'col-span-7',
  8: 'col-span-8',
  9: 'col-span-9',
  10: 'col-span-10',
  11: 'col-span-11',
  12: 'col-span-12',
  full: 'col-span-full',
};

const SPAN_SM_MAP = {
  1: 'sm:col-span-1',
  2: 'sm:col-span-2',
  3: 'sm:col-span-3',
  4: 'sm:col-span-4',
  6: 'sm:col-span-6',
  12: 'sm:col-span-12',
  full: 'sm:col-span-full',
};

const SPAN_MD_MAP = {
  1: 'md:col-span-1',
  2: 'md:col-span-2',
  3: 'md:col-span-3',
  4: 'md:col-span-4',
  6: 'md:col-span-6',
  8: 'md:col-span-8',
  12: 'md:col-span-12',
  full: 'md:col-span-full',
};

const SPAN_LG_MAP = {
  1: 'lg:col-span-1',
  2: 'lg:col-span-2',
  3: 'lg:col-span-3',
  4: 'lg:col-span-4',
  6: 'lg:col-span-6',
  8: 'lg:col-span-8',
  9: 'lg:col-span-9',
  12: 'lg:col-span-12',
  full: 'lg:col-span-full',
};

const SPAN_XL_MAP = {
  1: 'xl:col-span-1',
  2: 'xl:col-span-2',
  3: 'xl:col-span-3',
  4: 'xl:col-span-4',
  6: 'xl:col-span-6',
  8: 'xl:col-span-8',
  9: 'xl:col-span-9',
  12: 'xl:col-span-12',
  full: 'xl:col-span-full',
};

export function BdsGridCol({
  children,
  span = 12,
  spanSm,
  spanMd,
  spanLg,
  spanXl,
  className = '',
  ...props
}) {
  const baseSpan = SPAN_MAP[span] || 'col-span-12';
  const smSpan = spanSm ? SPAN_SM_MAP[spanSm] || '' : '';
  const mdSpan = spanMd ? SPAN_MD_MAP[spanMd] || '' : '';
  const lgSpan = spanLg ? SPAN_LG_MAP[spanLg] || '' : '';
  const xlSpan = spanXl ? SPAN_XL_MAP[spanXl] || '' : '';

  return (
    <div
      className={`${baseSpan} ${smSpan} ${mdSpan} ${lgSpan} ${xlSpan} ${className}`.trim()}
      {...props}
    >
      {children}
    </div>
  );
}

export default BdsGrid;
