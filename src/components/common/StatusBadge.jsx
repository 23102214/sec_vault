import React from 'react';
import { ShieldCheck, Lock, AlertTriangle, CheckCircle, Clock, XCircle } from 'lucide-react';

export function StatusBadge({ status }) {
  const getBadgeConfig = (st) => {
    switch (st?.toUpperCase()) {
      case 'ACTIVE':
      case 'APPROVED':
      case 'SUCCESS':
      case 'VERIFIED':
        return {
          bg: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800/60',
          icon: <CheckCircle className="w-3.5 h-3.5" />,
          label: st,
        };
      case 'PENDING':
        return {
          bg: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/60',
          icon: <Clock className="w-3.5 h-3.5" />,
          label: 'Pending Approval',
        };
      case 'REJECTED':
      case 'DEACTIVATED':
      case 'EXPIRED':
      case 'FAILED':
        return {
          bg: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/40 dark:text-rose-300 dark:border-rose-800/60',
          icon: <XCircle className="w-3.5 h-3.5" />,
          label: st,
        };
      default:
        return {
          bg: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800/60 dark:text-slate-300 dark:border-slate-700',
          icon: <ShieldCheck className="w-3.5 h-3.5" />,
          label: st || 'Normal',
        };
    }
  };

  const config = getBadgeConfig(status);

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${config.bg}`}
    >
      {config.icon}
      <span>{config.label}</span>
    </span>
  );
}
