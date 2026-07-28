import React from 'react';
import { Lock, Key, ShieldAlert } from 'lucide-react';

export function EncryptionBadge({ classification = 'CONFIDENTIAL', algorithm = 'AES-256-GCM' }) {
  const getClassConfig = (c) => {
    switch (c) {
      case 'TOP_SECRET':
        return 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/60';
      case 'CONFIDENTIAL':
        return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/60';
      case 'RESTRICTED':
        return 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-300 dark:border-blue-800/60';
      default:
        return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60';
    }
  };

  return (
    <div className="inline-flex items-center gap-2">
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-semibold uppercase tracking-wider border ${getClassConfig(
          classification
        )}`}
      >
        <Lock className="w-3 h-3" />
        {classification.replace('_', ' ')}
      </span>
      <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-mono text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/80 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700/60">
        <Key className="w-3 h-3 text-[#0A5BD3] dark:text-cyan-400" />
        {algorithm}
      </span>
    </div>
  );
}
