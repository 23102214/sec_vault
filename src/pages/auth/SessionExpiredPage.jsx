import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ShieldAlert } from 'lucide-react';

export function SessionExpiredPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6 text-center font-sans">
      <div className="max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-5 shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 mx-auto flex items-center justify-center">
          <Clock className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <span className="text-xs font-mono text-amber-400 uppercase tracking-widest">JWT Token Expired</span>
          <h1 className="text-2xl font-bold text-slate-100">Session Expired</h1>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          Your 60-minute enterprise zero-trust JWT token has expired due to inactivity. Re-authentication is required to re-establish secure HSM memory enclaves.
        </p>
        <div className="pt-2">
          <Link
            to="/login"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl text-xs font-bold cursor-pointer"
          >
            Re-Authenticate Session
          </Link>
        </div>
      </div>
    </div>
  );
}

export function ServerErrorPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-6 text-center font-sans">
      <div className="max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-5 shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 mx-auto flex items-center justify-center">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <span className="text-xs font-mono text-rose-400 uppercase tracking-widest">HTTP 500 Internal Error</span>
          <h1 className="text-2xl font-bold text-slate-100">Gateway Error</h1>
        </div>
        <p className="text-xs text-slate-400 leading-relaxed">
          The enterprise KMS backend experienced a transient key sync error. Automatic failover logs have been logged to the SOC dashboard.
        </p>
        <div className="pt-2">
          <Link
            to="/app/dashboard"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold cursor-pointer"
          >
            Try Again
          </Link>
        </div>
      </div>
    </div>
  );
}
