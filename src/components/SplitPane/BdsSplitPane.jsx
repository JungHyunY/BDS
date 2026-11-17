import React, { useState, useRef, useCallback, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ChevronUp, ChevronDown, GripVertical, GripHorizontal } from 'lucide-react';

/**
 * BdsSplitPane (Astryx Primitive for SOC & Clean Core Multi-Pane View)
 * Supports horizontal/vertical split, smooth drag-resizing, and quick pane collapsing.
 */
export function BdsSplitPane({
  direction = 'horizontal',
  initialSplit = 50,
  minSize = 15,
  leftPane,
  rightPane,
  className = ''
}) {
  const [split, setSplit] = useState(initialSplit);
  const [isDragging, setIsDragging] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(null); // 'left' | 'right' | null
  const containerRef = useRef(null);

  const isHorizontal = direction === 'horizontal';

  const handleMouseDown = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleMouseMove = useCallback(
    (e) => {
      if (!isDragging || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      let newSplit;

      if (isHorizontal) {
        const offset = e.clientX - rect.left;
        newSplit = (offset / rect.width) * 100;
      } else {
        const offset = e.clientY - rect.top;
        newSplit = (offset / rect.height) * 100;
      }

      if (newSplit >= minSize && newSplit <= 100 - minSize) {
        setSplit(newSplit);
        setIsCollapsed(null);
      }
    },
    [isDragging, isHorizontal, minSize]
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  const leftSize = isCollapsed === 'left' ? 0 : isCollapsed === 'right' ? 100 : split;
  const rightSize = 100 - leftSize;

  return (
    <div
      ref={containerRef}
      className={`relative flex ${
        isHorizontal ? 'flex-row' : 'flex-col'
      } w-full h-full min-h-[360px] overflow-hidden rounded-xl border border-slate-200 dark:border-[#1C284E] bg-white dark:bg-[#0B132B] ${className}`}
    >
      {/* Left / Top Pane */}
      <div
        style={{
          [isHorizontal ? 'width' : 'height']: `${leftSize}%`,
          display: isCollapsed === 'left' ? 'none' : 'block'
        }}
        className="overflow-auto relative transition-[width,height] duration-75 ease-out"
      >
        {leftPane}
      </div>

      {/* Resizer Handle */}
      <div
        onMouseDown={handleMouseDown}
        className={`relative z-20 flex items-center justify-center select-none transition-colors ${
          isHorizontal
            ? 'w-2 hover:w-2.5 cursor-col-resize border-x border-slate-200 dark:border-[#1C284E] bg-slate-100 dark:bg-[#060B18] hover:bg-[#0066FF]/20 dark:hover:bg-[#00C2FF]/30'
            : 'h-2 hover:h-2.5 cursor-row-resize border-y border-slate-200 dark:border-[#1C284E] bg-slate-100 dark:bg-[#060B18] hover:bg-[#0066FF]/20 dark:hover:bg-[#00C2FF]/30'
        } ${isDragging ? 'bg-[#0066FF]/30 dark:bg-[#00C2FF]/40' : ''}`}
      >
        {isHorizontal ? (
          <GripVertical className="w-3 h-3 text-slate-400 dark:text-slate-500 opacity-60" />
        ) : (
          <GripHorizontal className="w-3 h-3 text-slate-400 dark:text-slate-500 opacity-60" />
        )}

        {/* Quick Collapse Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setIsCollapsed((prev) => (prev === 'left' ? null : 'left'));
          }}
          className="absolute -top-3 z-30 p-0.5 rounded bg-slate-200 dark:bg-[#111C3D] hover:bg-slate-300 dark:hover:bg-[#1C284E] text-slate-600 dark:text-slate-300 shadow-sm"
          title="Toggle Pane"
        >
          {isHorizontal ? (
            isCollapsed === 'left' ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />
          ) : (
            isCollapsed === 'left' ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />
          )}
        </button>
      </div>

      {/* Right / Bottom Pane */}
      <div
        style={{
          [isHorizontal ? 'width' : 'height']: `${rightSize}%`,
          display: isCollapsed === 'right' ? 'none' : 'block'
        }}
        className="overflow-auto relative flex-1 transition-[width,height] duration-75 ease-out"
      >
        {rightPane}
      </div>
    </div>
  );
}

export default BdsSplitPane;
