import React from 'react';
import { ShieldAlert, FileCode, Plus, UploadCloud } from 'lucide-react';

export function EmptyState({
  title = 'No Documents Found',
  description = 'Your vault is clear. Drag and drop encrypted files or click Upload to securely archive your documents.',
  icon: Icon = FileCode,
  actionLabel = 'Upload Document',
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center bg-white/60 dark:bg-slate-900/40 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg mx-auto my-8">
      <div className="w-16 h-16 rounded-2xl bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 flex items-center justify-center text-[#0A5BD3] dark:text-blue-400 mb-4 shadow-2xs">
        <Icon className="w-8 h-8" />
      </div>
      <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-1">{title}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 leading-relaxed max-w-md">{description}</p>
      {onAction && (
        <button
          onClick={onAction}
          className="sleek-btn-primary"
        >
          <UploadCloud className="w-4 h-4" />
          {actionLabel}
        </button>
      )}
    </div>
  );
}
