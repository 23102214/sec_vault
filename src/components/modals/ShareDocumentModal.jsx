import React, { useState } from 'react';
import { X, Share2, Mail, Lock, Shield, Check } from 'lucide-react';
import toast from 'react-hot-toast';

export function ShareDocumentModal({ doc, onClose }) {
  const [email, setEmail] = useState('');
  const [permissionLevel, setPermissionLevel] = useState('READ'); // 'READ' | 'DOWNLOAD' | 'ADMIN'
  const [expiryDays, setExpiryDays] = useState('7');

  if (!doc) return null;

  const handleShare = (e) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter a recipient email address');
      return;
    }
    toast.success(`Encrypted grant key issued for ${email} (${permissionLevel})`);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden p-6 space-y-5">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-base">
            <Share2 className="w-5 h-5" />
            <span>Share Encrypted Document</span>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-100 rounded-lg cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div>
          <p className="text-xs text-slate-400 mb-1 font-semibold truncate">Target: {doc.title}</p>
          <p className="text-[11px] text-slate-500 font-mono">Classification: {doc.classification}</p>
        </div>

        <form onSubmit={handleShare} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-300 font-medium mb-1.5">Recipient Enterprise Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="email"
                placeholder="colleague@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-9 pr-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-medium mb-1.5">Permission Scope</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'READ', label: 'View Only' },
                { id: 'DOWNLOAD', label: 'View & Download' },
                { id: 'ADMIN', label: 'Full Access' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPermissionLevel(item.id)}
                  className={`py-2 px-2 rounded-xl text-[11px] font-semibold border transition-all cursor-pointer ${
                    permissionLevel === item.id
                      ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/40'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-slate-300 font-medium mb-1.5">Access Link Expiry</label>
            <select
              value={expiryDays}
              onChange={(e) => setExpiryDays(e.target.value)}
              className="w-full px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-100 focus:outline-none focus:border-cyan-500"
            >
              <option value="1">24 Hours</option>
              <option value="7">7 Days</option>
              <option value="30">30 Days</option>
              <option value="90">90 Days</option>
            </select>
          </div>

          <div className="pt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400 cursor-pointer"
            >
              Grant Access
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
