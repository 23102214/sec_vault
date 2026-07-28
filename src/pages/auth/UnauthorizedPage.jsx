import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldAlert, ArrowLeft, Lock } from 'lucide-react';

export function UnauthorizedPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6 text-center font-sans">
      <div className="max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-5 shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 mx-auto flex items-center justify-center">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <span className="text-xs font-mono text-rose-400 uppercase tracking-widest">HTTP 403 Forbidden</span>
          <h1 className="text-2xl font-bold text-slate-100">Access Restricted</h1>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Your current Role or KMS security clearance does not authorize access to this resource. Please contact your System Administrator to request elevated RBAC permissions.
        </p>
        <div className="pt-2">
          <Link
            to="/app/dashboard"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Vault Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
