import React from 'react';
import { Trash2, RefreshCw, AlertTriangle, Shield, Check } from 'lucide-react';
import { useDocuments } from '../../hooks/useDocuments';
import { formatBytes, formatDate } from '../../utils/formatters';
import { EmptyState } from '../../components/common/EmptyState';
import toast from 'react-hot-toast';

export function TrashDocumentsPage() {
  const { trash, restoreDoc, permanentDeleteDoc } = useDocuments();

  return (
    <div className="space-y-6 font-sans">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">Recycle Bin</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">Soft-deleted documents retained for 30-day compliance recovery</p>
        </div>
      </div>

      {trash.length === 0 ? (
        <EmptyState
          title="Recycle Bin is Empty"
          description="Deleted documents will appear here before permanent purging."
          icon={Trash2}
        />
      ) : (
        <div className="sleek-card overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FCFDFF] dark:bg-slate-950/80 text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-4">Document Title</th>
                <th className="p-4">Classification</th>
                <th className="p-4">Deleted Date</th>
                <th className="p-4">Size</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-sans">
              {trash.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="p-4 font-bold text-slate-900 dark:text-slate-200">{doc.title}</td>
                  <td className="p-4 font-mono text-slate-600 dark:text-slate-400">{doc.classification}</td>
                  <td className="p-4 text-slate-500 dark:text-slate-400">{formatDate(doc.deletedAt)}</td>
                  <td className="p-4 font-mono text-slate-500 dark:text-slate-400">{formatBytes(doc.fileSize)}</td>
                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => {
                        restoreDoc(doc.id);
                        toast.success(`Restored ${doc.title} to Vault`);
                      }}
                      className="px-3 py-1.5 bg-blue-50 dark:bg-blue-500/10 hover:bg-blue-100 dark:hover:bg-blue-500/20 text-[#0A5BD3] dark:text-blue-400 border border-blue-200 dark:border-blue-500/30 rounded-xl cursor-pointer font-semibold inline-flex items-center gap-1"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Restore
                    </button>
                    <button
                      onClick={() => {
                        permanentDeleteDoc(doc.id);
                        toast.error(`Permanently purged ${doc.title}`);
                      }}
                      className="px-3 py-1.5 bg-rose-50 dark:bg-rose-500/10 hover:bg-rose-100 dark:hover:bg-rose-500/20 text-rose-700 dark:text-rose-400 border border-rose-200 dark:border-rose-500/30 rounded-xl cursor-pointer font-semibold inline-flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Purge
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
