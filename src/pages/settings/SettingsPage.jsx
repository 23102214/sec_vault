import React, { useState } from 'react';
import { Settings, Shield, Lock, Key, Server, Save } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { updateSecuritySettings } from '../../redux/slices/settingsSlice';
import toast from 'react-hot-toast';

export function SettingsPage() {
  const dispatch = useDispatch();
  const securitySettings = useSelector((state) => state.settings.security);

  const [autoLock, setAutoLock] = useState(securitySettings.autoLockMinutes || 15);
  const [ipWhitelist, setIpWhitelist] = useState(securitySettings.whitelistedIPs?.join(', ') || '192.168.1.0/24');
  const [apiEndpoint, setApiEndpoint] = useState('http://localhost:8080/api/v1');

  const handleSaveSettings = (e) => {
    e.preventDefault();
    const ips = ipWhitelist.split(',').map((s) => s.trim()).filter(Boolean);
    dispatch(updateSecuritySettings({ autoLockMinutes: autoLock, whitelistedIPs: ips }));
    toast.success('Enterprise security policies updated.');
  };

  return (
    <div className="space-y-6 font-sans max-w-4xl mx-auto">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">System Security Policies</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">Configure global zero-trust parameters and Spring Boot API endpoints</p>
        </div>
        <button
          onClick={handleSaveSettings}
          className="sleek-btn-primary"
        >
          <Save className="w-4 h-4" /> Save Configuration
        </button>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-6 text-xs">
        {/* Policy Section 1: Inactivity & Session */}
        <div className="sleek-card p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 pb-2">Session Inactivity Protection</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Auto-Lock Inactivity Timeout</label>
              <select
                value={autoLock}
                onChange={(e) => setAutoLock(Number(e.target.value))}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#0A5BD3] cursor-pointer"
              >
                <option value={5}>5 Minutes</option>
                <option value={15}>15 Minutes (Default)</option>
                <option value={30}>30 Minutes</option>
                <option value={60}>60 Minutes</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">IP Whitelist Subnets (Comma Separated)</label>
              <input
                type="text"
                value={ipWhitelist}
                onChange={(e) => setIpWhitelist(e.target.value)}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 font-mono focus:outline-none focus:border-[#0A5BD3]"
              />
            </div>
          </div>
        </div>

        {/* Policy Section 2: Spring Boot Integration API Settings */}
        <div className="sleek-card p-6 space-y-4">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 pb-2 flex items-center gap-2">
            <Server className="w-4 h-4 text-[#0A5BD3] dark:text-blue-400" /> Spring Boot Backend Integration Endpoint
          </h3>

          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">REST API Gateway Target URL</label>
            <input
              type="text"
              value={apiEndpoint}
              onChange={(e) => setApiEndpoint(e.target.value)}
              className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 font-mono focus:outline-none focus:border-[#0A5BD3]"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              Axios requests use request interceptors to automatically append standard Bearer JWT headers to this gateway.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
