import React, { useState } from 'react';
import { ShieldCheck, Search, Download, Filter, FileText, Lock, Globe } from 'lucide-react';
import { useSelector } from 'react-redux';
import { formatDate } from '../../utils/formatters';
import { StatusBadge } from '../../components/common/StatusBadge';
import toast from 'react-hot-toast';

export function AuditLogsPage() {
  const auditLogs = useSelector((state) => state.audit.logs);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const filteredLogs = auditLogs.filter((log) => {
    if (search) {
      const q = search.toLowerCase();
      if (
        !log.user?.toLowerCase().includes(q) &&
        !log.action?.toLowerCase().includes(q) &&
        !log.ipAddress?.includes(q)
      ) {
        return false;
      }
    }
    if (statusFilter !== 'ALL' && log.status !== statusFilter) return false;
    return true;
  });

  const handleExportCSV = () => {
    const headers = ['Timestamp', 'User', 'Role', 'Action', 'IP Address', 'Device', 'Status', 'Details'];
    const rows = filteredLogs.map((l) => [
      l.timestamp,
      l.user,
      l.role,
      l.action,
      l.ipAddress,
      `"${l.device}"`,
      l.status,
      `"${l.details}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `securevault_audit_logs_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    toast.success('Exported audit trail to CSV file.');
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">Zero-Trust Audit Trail</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">Cryptographically verifiable, tamper-evident security audit events</p>
        </div>
        <button
          onClick={handleExportCSV}
          className="sleek-btn-secondary"
        >
          <Download className="w-4 h-4" /> Export CSV Audit Log
        </button>
      </div>

      {/* Filter Bar */}
      <div className="sleek-card p-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Filter audit logs by user, action, or IP address..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-[#0A5BD3]"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-700 dark:text-slate-300 focus:outline-none focus:border-[#0A5BD3] cursor-pointer"
        >
          <option value="ALL">All Statuses</option>
          <option value="SUCCESS">Success Only</option>
          <option value="PENDING">Pending</option>
          <option value="FAILED">Failed</option>
        </select>
      </div>

      {/* Audit Log Table */}
      <div className="sleek-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FCFDFF] dark:bg-slate-950/80 text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-4">Timestamp</th>
                <th className="p-4">User & Role</th>
                <th className="p-4">Action</th>
                <th className="p-4">IP & Device</th>
                <th className="p-4">Status</th>
                <th className="p-4">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-sans">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500 font-mono">
                    No matching audit records in current session.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="p-4 font-mono text-slate-500 dark:text-slate-400 whitespace-nowrap">{formatDate(log.timestamp)}</td>
                    <td className="p-4">
                      <p className="font-bold text-slate-900 dark:text-slate-200">{log.user}</p>
                      <span className="text-[10px] font-mono text-[#0A5BD3] dark:text-blue-400">{log.role}</span>
                    </td>
                    <td className="p-4 font-mono font-bold text-slate-800 dark:text-slate-300">{log.action}</td>
                    <td className="p-4 font-mono text-slate-500 dark:text-slate-400">
                      <p className="text-slate-800 dark:text-slate-200">{log.ipAddress}</p>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500">{log.device}</p>
                    </td>
                    <td className="p-4">
                      <StatusBadge status={log.status} />
                    </td>
                    <td className="p-4 text-slate-600 dark:text-slate-400 max-w-xs truncate">{log.details || 'N/A'}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
