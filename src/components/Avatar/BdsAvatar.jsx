import React from 'react';

/**
 * BdsAvatar (Enterprise Profile & Agent Indicator)
 */
export default function BdsAvatar({
  name = 'Sarah Jenkins',
  src,
  size = 'md', // 'sm' | 'md' | 'lg' | 'xl'
  status, // 'online' | 'offline' | 'busy' | 'away'
  className = ''
}) {
  const sizeStyles = {
    sm: 'w-7 h-7 text-[10px]',
    md: 'w-9 h-9 text-xs',
    lg: 'w-11 h-11 text-sm',
    xl: 'w-14 h-14 text-base font-bold'
  };

  const getInitials = (n) => {
    if (!n) return 'BW';
    const parts = n.split(' ');
    if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    return n.slice(0, 2).toUpperCase();
  };

  const getStatusColor = (st) => {
    switch (st) {
      case 'online':
        return 'bg-emerald-500 ring-2 ring-white dark:ring-slate-900';
      case 'busy':
        return 'bg-rose-500 ring-2 ring-white dark:ring-slate-900';
      case 'away':
        return 'bg-amber-500 ring-2 ring-white dark:ring-slate-900';
      default:
        return 'bg-slate-400 ring-2 ring-white dark:ring-slate-900';
    }
  };

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${className}`}>
      {src ? (
        <img
          src={src}
          alt={name}
          className={`rounded-full object-cover border border-slate-200 dark:border-slate-800 ${sizeStyles[size]}`}
        />
      ) : (
        <div className={`rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 text-white font-bold flex items-center justify-center shadow-sm ${sizeStyles[size]}`}>
          {getInitials(name)}
        </div>
      )}

      {status && (
        <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ${getStatusColor(status)}`} />
      )}
    </div>
  );
}

export function BdsAvatarGroup({ avatars = [], max = 4, size = 'md', className = '' }) {
  const visible = avatars.slice(0, max);
  const remaining = avatars.length - max;

  return (
    <div className={`flex items-center -space-x-2 overflow-hidden ${className}`}>
      {visible.map((av, idx) => (
        <BdsAvatar key={idx} {...av} size={size} className="ring-2 ring-white dark:ring-slate-900" />
      ))}
      {remaining > 0 && (
        <div className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono text-xs font-bold flex items-center justify-center ring-2 ring-white dark:ring-slate-900 shadow-sm">
          +{remaining}
        </div>
      )}
    </div>
  );
}
