import React, { useState } from 'react';
import { cn } from '../../utils/cn';

const PLACEMENT_CLASSES = {
  top: 'bottom-full left-1/2 -translate-x-1/2 mb-1.5',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-1.5',
  left: 'right-full top-1/2 -translate-y-1/2 mr-1.5',
  right: 'left-full top-1/2 -translate-y-1/2 ml-1.5',
};

export default function BdsTooltip({ content, placement = 'top', children, className }) {
  const [open, setOpen] = useState(false);

  if (!content) return children;

  return (
    <span
      className={cn('relative inline-flex items-center', className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      {open && (
        <span
          role="tooltip"
          className={cn(
            'pointer-events-none absolute z-50 whitespace-nowrap rounded-md px-2.5 py-1 text-[11px] font-medium shadow-md',
            'bg-slate-900 text-white border border-slate-700 dark:bg-[#0B132B] dark:text-slate-100 dark:border-[#1C284E]',
            PLACEMENT_CLASSES[placement] || PLACEMENT_CLASSES.top
          )}
        >
          {content}
        </span>
      )}
    </span>
  );
}
