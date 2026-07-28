import React from 'react';
import { ShieldCheck, Lock, Activity } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-800/80 bg-slate-950/60 py-4 px-6 text-xs text-slate-500 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[11px] font-medium">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          KMS Key Engine Online
        </span>
        <span className="text-slate-600">|</span>
        <span>SecureVault v2.4.0 Enterprise</span>
      </div>

      <div className="flex items-center gap-6 text-[11px] font-mono">
        <span className="flex items-center gap-1 hover:text-slate-300 transition-colors">
          <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> SOC 2 Type II
        </span>
        <span className="flex items-center gap-1 hover:text-slate-300 transition-colors">
          <Lock className="w-3.5 h-3.5 text-cyan-400" /> FIPS 140-3 Validated
        </span>
        <span className="flex items-center gap-1 hover:text-slate-300 transition-colors">
          <Activity className="w-3.5 h-3.5 text-emerald-400" /> ISO 27001
        </span>
      </div>
    </footer>
  );
}
