import React from 'react';

/**
 * BdsRadarSkeleton (Astryx Primitive for SOC Observability & High-Density Telemetry Loading)
 * Features a laser radar sweep beam animation over sapphire dark surfaces.
 */
export function BdsRadarSkeleton({
  width = '100%',
  height = '140px',
  variant = 'radar',
  rounded = 'rounded-xl',
  lines = 1,
  className = ''
}) {
  const isRadar = variant === 'radar';

  if (lines > 1) {
    return (
      <div className={`space-y-3 w-full ${className}`}>
        {Array.from({ length: lines }).map((_, i) => (
          <BdsRadarSkeleton
            key={i}
            width={i === lines - 1 ? '70%' : width}
            height={height}
            variant={variant}
            rounded={rounded}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      style={{ width, height }}
      className={`relative overflow-hidden ${rounded} border border-slate-200/60 dark:border-[#1C284E]/70 bg-slate-100 dark:bg-[#0B132B]/80 ${
        variant === 'pulse' ? 'animate-pulse' : ''
      } ${className}`}
    >
      {/* Background Cyber Grid Accent */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06] bg-[radial-gradient(#00C2FF_1px,transparent_1px)] [background-size:16px_16px]" />

      {/* Laser Radar Sweep Beam */}
      {isRadar && (
        <div className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-[#00C2FF]/15 to-transparent pointer-events-none animate-bds-radar" />
      )}

      {/* Surface Shimmer */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 dark:via-white/5 to-transparent -translate-x-full animate-[shimmer_2.5s_infinite]" />
    </div>
  );
}

export default BdsRadarSkeleton;
