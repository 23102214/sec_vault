import React, { useState } from 'react';
import { User, ShieldCheck, Key, Lock, Laptop, Smartphone, CheckCircle, Save } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { validatePasswordStrength } from '../../utils/validators';
import toast from 'react-hot-toast';

export function ProfilePage() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || '');
  const [mfaEnabled, setMfaEnabled] = useState(true);

  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const passStrength = validatePasswordStrength(newPassword);

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    toast.success('Profile details saved successfully.');
  };

  const handleChangePassword = (e) => {
    e.preventDefault();
    if (!passStrength.isValid) {
      toast.error('Password does not meet enterprise complexity requirements.');
      return;
    }
    toast.success('Password updated successfully.');
    setOldPassword('');
    setNewPassword('');
  };

  return (
    <div className="space-y-6 font-sans max-w-4xl mx-auto">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">Security Operator Profile</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">Manage identity parameters, 2FA hardware tokens, and active session enclaves</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Profile Info Form */}
        <div className="md:col-span-2 space-y-6">
          <form onSubmit={handleUpdateProfile} className="sleek-card p-6 space-y-4 text-xs">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 pb-2">Identity Credentials</h3>

            <div className="flex items-center gap-4 py-2">
              <img
                src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250'}
                alt="Avatar"
                className="w-16 h-16 rounded-2xl border-2 border-[#0A5BD3]/40 object-cover"
              />
              <div>
                <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{user?.name}</span>
                <p className="text-[11px] text-[#0A5BD3] dark:text-blue-400 font-mono mt-0.5 font-semibold">Role: {user?.role}</p>
              </div>
            </div>

            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Display Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#0A5BD3]"
              />
            </div>

            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Corporate Email</label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="w-full p-2.5 bg-slate-100 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-500 font-mono"
              />
            </div>

            <button
              type="submit"
              className="sleek-btn-primary"
            >
              Save Profile
            </button>
          </form>

          {/* Password Change Box */}
          <form onSubmit={handleChangePassword} className="sleek-card p-6 space-y-4 text-xs">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 pb-2">Change Account Password</h3>

            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Current Password</label>
              <input
                type="password"
                value={oldPassword}
                onChange={(e) => setOldPassword(e.target.value)}
                required
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#0A5BD3] font-mono"
              />
            </div>

            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">New Enterprise Password</label>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#0A5BD3] font-mono"
              />
            </div>

            {newPassword && (
              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
                <div className="flex justify-between text-[11px]">
                  <span className="text-slate-500 dark:text-slate-400">Complexity Score:</span>
                  <span className="font-bold text-[#0A5BD3] dark:text-blue-400">{passStrength.label}</span>
                </div>
                {passStrength.feedback.map((f, i) => (
                  <p key={i} className="text-[10px] text-rose-600 dark:text-rose-400">• {f}</p>
                ))}
              </div>
            )}

            <button
              type="submit"
              className="sleek-btn-secondary"
            >
              Update Password
            </button>
          </form>
        </div>

        {/* 2FA & Active Sessions */}
        <div className="space-y-6">
          <div className="sleek-card p-5 space-y-3 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-bold text-slate-900 dark:text-slate-100">Hardware 2FA / TOTP</span>
              <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-500/30 text-[10px] font-bold">
                ENFORCED
              </span>
            </div>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              Multi-Factor Authentication is active via YubiKey / Google Authenticator TOTP.
            </p>
          </div>

          <div className="sleek-card p-5 space-y-3 text-xs">
            <h4 className="font-bold text-slate-900 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 pb-2">Active Session Enclaves</h4>
            <div className="space-y-3">
              <div className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800 dark:text-slate-200">MacBook Pro (macOS)</span>
                  <span className="text-[10px] text-[#0A5BD3] dark:text-blue-400 font-semibold">Current Session</span>
                </div>
                <p className="text-[10px] font-mono text-slate-400 dark:text-slate-500">192.168.1.104 • Chrome 128</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
