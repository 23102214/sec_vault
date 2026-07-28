import React from 'react';
import { Link } from 'react-router-dom';
import {
  Shield,
  Key,
  ShieldCheck,
  FileCheck,
  Users,
  ArrowRight,
  LogIn,
  UserPlus,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export function LandingPage() {
  const { isAuthenticated } = useAuth();

  const features = [
    {
      title: 'Zero-Trust Architecture',
      description: 'Every file request is authenticated, authorized, and decrypted client-side in secure memory enclaves.',
      icon: ShieldCheck,
    },
    {
      title: 'AES-256-GCM & HSM Keys',
      description: 'Hardware Security Module (HSM) key generation with automated 90-day cryptographically enforced rotation.',
      icon: Key,
    },
    {
      title: 'Role-Based Access (RBAC)',
      description: 'Granular permission matrix across Admin, Manager, and Employee tiers with instant revocation.',
      icon: Users,
    },
    {
      title: 'Immutable Audit Trail',
      description: 'Tamper-evident activity logs capturing user identity, IP address, device fingerprint, and cryptographic hashes.',
      icon: FileCheck,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F9FC] dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors flex flex-col justify-between">
      {/* Navigation Bar */}
      <nav className="border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md fixed top-0 left-0 right-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#0A5BD3] flex items-center justify-center text-white shadow-md">
              <Shield className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-xl tracking-tight text-slate-900 dark:text-slate-100">
                Secure<span className="text-[#0A5BD3] dark:text-blue-400">Vault</span>
              </span>
              <span className="text-[10px] font-mono text-[#0A5BD3] dark:text-blue-400 uppercase tracking-widest font-semibold">
                Enterprise Cryptography
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-3">
            <Link
              to="/register"
              className="sleek-btn-secondary"
            >
              <UserPlus className="w-4 h-4" /> Register
            </Link>
            <Link
              to="/login"
              className="sleek-btn-secondary"
            >
              <LogIn className="w-4 h-4" /> Sign In
            </Link>
            <Link
              to={isAuthenticated ? "/app/dashboard" : "/login"}
              className="sleek-btn-primary"
            >
              Launch Vault <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-36 pb-20 px-6 max-w-7xl mx-auto relative overflow-hidden text-center flex-1 flex flex-col justify-center">
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="text-center max-w-3xl mx-auto space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/30 text-[#0A5BD3] dark:text-blue-400 text-xs font-mono font-semibold">
            <ShieldCheck className="w-4 h-4" /> Zero-Trust Encrypted Document Management System
          </div>

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 leading-tight">
            Role-Based Cryptographic Protection for Enterprise Intelligence
          </h1>

          <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl mx-auto">
            SecureVault delivers zero-knowledge document encryption, granular RBAC matrices, and immutable audit logs designed for critical banking, government, and enterprise cybersecurity operations.
          </p>

          {/* Centered Primary Action Buttons */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto">
            <Link
              to="/register"
              className="w-full sm:w-1/2 sleek-btn-primary text-sm px-6 py-3.5 justify-center flex items-center gap-2 shadow-lg shadow-blue-500/20"
            >
              <UserPlus className="w-5 h-5" /> Register Account
            </Link>
            <Link
              to="/login"
              className="w-full sm:w-1/2 sleek-btn-secondary text-sm px-6 py-3.5 justify-center flex items-center gap-2"
            >
              <LogIn className="w-5 h-5" /> Sign In
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-16 px-6 max-w-7xl mx-auto border-t border-slate-200 dark:border-slate-800/80 w-full">
        <div id="architecture" className="text-center max-w-2xl mx-auto mb-12 scroll-mt-28">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-slate-100">Enterprise Core Capabilities</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">Built from the ground up to meet stringent corporate cybersecurity mandates.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className="sleek-card p-6 group hover:border-[#0A5BD3]/40 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 flex items-center justify-center text-[#0A5BD3] dark:text-blue-400 mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-2">{f.title}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">{f.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Landing Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-8 px-6 text-center text-xs text-slate-500 w-full">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span>© 2026 SecureVault Inc. All rights reserved.</span>
          <div className="flex gap-6">
            <Link to="/app/settings" className="hover:text-slate-800 dark:hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link to="/app/audit" className="hover:text-slate-800 dark:hover:text-slate-300 transition-colors">Security Compliance</Link>
            <Link to="/app/analytics" className="hover:text-slate-800 dark:hover:text-slate-300 transition-colors">API Documentation</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

