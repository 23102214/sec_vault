import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Shield, Lock, Mail, Eye, EyeOff, ArrowRight, ShieldAlert, CheckCircle2, UserPlus, ArrowLeft } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';

export function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, loading, error, isAuthenticated, user } = useAuth();

  const registeredEmail = location.state?.registeredEmail;

  const [identifier, setIdentifier] = useState(registeredEmail || 'admin@securevault.io');
  const [password, setPassword] = useState(registeredEmail ? '' : 'EnterprisePass2026!');
  const [rolePreset, setRolePreset] = useState('ADMIN');
  const [showPassword, setShowPassword] = useState(false);

  const handleQuickRoleSelect = (selectedRole) => {
    setRolePreset(selectedRole);
    if (selectedRole === 'ADMIN') {
      setIdentifier('admin@securevault.io');
      setPassword('EnterprisePass2026!');
    } else if (selectedRole === 'MANAGER') {
      setIdentifier('manager@securevault.io');
      setPassword('EnterprisePass2026!');
    } else {
      setIdentifier('employee@securevault.io');
      setPassword('EnterprisePass2026!');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!identifier.trim()) {
      toast.error('Please enter your Username or Email ID');
      return;
    }
    if (!password) {
      toast.error('Please enter your password');
      return;
    }

    try {
      await login({ identifier, email: identifier, password, role: rolePreset });
      toast.success(`Successfully authenticated as ${rolePreset}`);
      navigate('/app/dashboard');
    } catch (err) {
      toast.error(typeof err === 'string' ? err : err?.message || 'Authentication failed');
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC] dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex items-center justify-center p-6 font-sans relative overflow-hidden transition-colors">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-8 space-y-6 relative z-10">
        {/* Navigation back */}
        <div className="flex items-center justify-between text-xs text-slate-500">
          <Link to="/" className="inline-flex items-center gap-1.5 hover:text-[#0A5BD3] dark:hover:text-blue-400 transition-colors font-medium">
            <ArrowLeft className="w-3.5 h-3.5" /> Home Page
          </Link>
          <span className="font-mono text-[10px] uppercase text-slate-400">Gate: Auth Portal</span>
        </div>

        {/* Header Logo */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#0A5BD3] mx-auto flex items-center justify-center text-white shadow-md">
            <Shield className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">SecureVault Gateway</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">Zero-Trust Encrypted Authentication Portal</p>
        </div>

        {/* Registered Success Banner if coming from register */}
        {registeredEmail && (
          <div className="p-3 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 rounded-xl text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>Account created for <strong>{registeredEmail}</strong>! Enter password to sign in.</span>
          </div>
        )}

        {/* Quick Role Switcher Presets */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            <span className="uppercase tracking-wider">Demo Quick Presets</span>
            <span className="text-[10px] text-slate-400 font-normal">Click to test instant roles</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {['ADMIN', 'MANAGER', 'EMPLOYEE'].map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => handleQuickRoleSelect(r)}
                className={`py-2 px-1 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  rolePreset === r
                    ? 'bg-blue-50 text-[#0A5BD3] border-blue-200 dark:bg-blue-500/20 dark:text-blue-400 dark:border-blue-500/50 shadow-2xs'
                    : 'bg-slate-50 text-slate-600 border-slate-200 dark:bg-slate-950 dark:text-slate-400 dark:border-slate-800 hover:border-slate-300'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="p-3 bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 rounded-xl text-xs text-rose-700 dark:text-rose-400 flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1.5">
              Username or Email ID <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
                placeholder="Username or email@company.com"
                className="w-full pl-9 pr-3 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#0A5BD3] font-medium"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-slate-700 dark:text-slate-300 font-semibold">Password</label>
              <Link to="/forgot-password" className="text-[#0A5BD3] dark:text-blue-400 hover:underline text-[11px] font-medium">
                Forgot password?
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="••••••••••••"
                className="w-full pl-9 pr-10 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#0A5BD3] font-mono"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full sleek-btn-primary justify-center text-sm mt-2"
          >
            {loading ? 'Authenticating Token...' : 'Sign In to SecureVault'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Register CTA Link */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-600 dark:text-slate-400">
          New user? Need a vault account?{' '}
          <Link to="/register" className="text-[#0A5BD3] dark:text-blue-400 font-bold hover:underline inline-flex items-center gap-1">
            <UserPlus className="w-3.5 h-3.5" /> Register Account First
          </Link>
        </div>

        <div className="text-center text-[10px] text-slate-400 dark:text-slate-500 font-mono">
          Protected by AES-256-GCM & FIPS 140-3 Cryptographic Module
        </div>
      </div>
    </div>
  );
}
