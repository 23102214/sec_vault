import React, { useState } from 'react';
import { X, Lock, ShieldAlert } from 'lucide-react';
import toast from 'react-hot-toast';

export function RequestAccessModal({ doc, onClose, onRequestSubmitted }) {
  const [reason, setReason] = useState('');

  if (!doc) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!reason.trim()) {
      toast.error('Please specify a business justification reason.');
      return;
    }
    onRequestSubmitted(doc.id, doc.title, reason);
    toast.success('Access request submitted to document owner.');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-base">
            <Lock className="w-5 h-5" />
            <span>Restricted Document</span>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-100 rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-xs text-amber-300">
          This document is classified as <strong>{doc.classification}</strong>. You must submit a justification to request clearance.
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-medium mb-1.5">Business Justification Reason</label>
            <textarea
              rows={4}
              placeholder="e.g., Required for Q3 audit compliance verification..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
              className="w-full p-3 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 cursor-pointer"
            >
              Submit Access Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
