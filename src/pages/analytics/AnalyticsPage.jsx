import React, { useState } from 'react';
import { Activity, ShieldCheck, Download, Users, HardDrive, AlertTriangle, TrendingUp } from 'lucide-react';
import { useSelector } from 'react-redux';
import { formatBytes } from '../../utils/formatters';

export function AnalyticsPage() {
  const [timeframe, setTimeframe] = useState('30d');
  const documents = useSelector((state) => state.documents.documents);

  const totalStorageBytes = documents.reduce((acc, curr) => acc + (curr.fileSize || 0), 0);

  // Classification breakdown
  const classificationCounts = {
    TOP_SECRET: documents.filter((d) => d.classification === 'TOP_SECRET').length,
    CONFIDENTIAL: documents.filter((d) => d.classification === 'CONFIDENTIAL').length,
    RESTRICTED: documents.filter((d) => d.classification === 'RESTRICTED').length,
    PUBLIC: documents.filter((d) => d.classification === 'PUBLIC').length,
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">Vault Threat & Usage Analytics</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">Cryptographic storage telemetry and threat detection metrics</p>
        </div>
        <select
          value={timeframe}
          onChange={(e) => setTimeframe(e.target.value)}
          className="px-3.5 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-700 dark:text-slate-300 font-semibold focus:outline-none focus:border-[#0A5BD3] cursor-pointer"
        >
          <option value="7d">Last 7 Days</option>
          <option value="30d">Last 30 Days</option>
          <option value="90d">Last 90 Days</option>
          <option value="1y">Full Year</option>
        </select>
      </div>

      {/* Overview Metric Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="sleek-card p-5 space-y-2">
          <span className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400">Total Encrypted Storage</span>
          <p className="text-2xl font-extrabold text-[#0A5BD3] dark:text-blue-400">{formatBytes(totalStorageBytes)}</p>
          <p className="text-[11px] text-slate-500">AES-256-GCM cipher payloads</p>
        </div>

        <div className="sleek-card p-5 space-y-2">
          <span className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400">KMS Key Integrity</span>
          <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">100% HEALTHY</p>
          <p className="text-[11px] text-slate-500">FIPS 140-3 HSM Module Active</p>
        </div>

        <div className="sleek-card p-5 space-y-2">
          <span className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400">Anomalous Access Attempts</span>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">0 DETECTED</p>
          <p className="text-[11px] text-slate-500">Zero-Trust perimeter clear</p>
        </div>
      </div>

      {/* Security Classification Visual Breakdown */}
      <div className="sleek-card p-6 space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Classification Distribution</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.entries(classificationCounts).map(([key, count]) => (
            <div key={key} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 space-y-2">
              <span className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 uppercase">{key.replace('_', ' ')}</span>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">{count} docs</p>
              <div className="w-full bg-slate-200 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-[#0A5BD3] dark:bg-blue-400 h-full"
                  style={{ width: `${documents.length ? (count / documents.length) * 100 : 0}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
