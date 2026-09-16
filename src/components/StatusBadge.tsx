import React from 'react';
import { ProjectStatus } from '../data/projects';

interface StatusBadgeProps {
  status: ProjectStatus;
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status, size = 'md' }) => {
  const getColors = () => {
    switch (status) {
      case 'Built':
        return 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 border-emerald-200/80 dark:border-emerald-800/60';
      case 'In Progress':
        return 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300 border-amber-200/80 dark:border-amber-800/60';
      case 'Project / Prototype':
      case 'Project':
        return 'bg-stone-100 dark:bg-stone-900/50 text-stone-800 dark:text-stone-300 border-stone-300/80 dark:border-stone-700/60';
      case 'Concept / Development':
        return 'bg-zinc-100 dark:bg-zinc-900/50 text-zinc-700 dark:text-zinc-300 border-zinc-300/80 dark:border-zinc-700/60';
      default:
        return 'bg-surface dark:bg-surface-dark text-ink dark:text-canvas border-border-subtle dark:border-border-dark';
    }
  };

  const getDotColor = () => {
    switch (status) {
      case 'Built':
        return 'bg-emerald-500 dark:bg-emerald-400';
      case 'In Progress':
        return 'bg-amber-500 dark:bg-amber-400 animate-pulse';
      case 'Project / Prototype':
      case 'Project':
        return 'bg-stone-500 dark:bg-stone-400';
      case 'Concept / Development':
        return 'bg-zinc-400 dark:bg-zinc-400';
      default:
        return 'bg-ink dark:bg-canvas';
    }
  };

  const sizeClasses = size === 'sm' 
    ? 'text-xs px-2 py-0.5 space-x-1.5' 
    : 'text-xs px-2.5 py-1 space-x-2';

  return (
    <span className={`inline-flex items-center font-mono font-medium rounded-full border ${getColors()} ${sizeClasses}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${getDotColor()}`} />
      <span>{status}</span>
    </span>
  );
};
