import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  Shield,
  LayoutDashboard,
  FileText,
  UploadCloud,
  FolderLock,
  Users,
  ShieldAlert,
  Activity,
  Bell,
  Settings,
  UserCheck,
  Lock,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Trash2,
  Share2,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useSelector } from 'react-redux';
import { ROLES } from '../../constants/roles';

export function Sidebar({ collapsed, setCollapsed }) {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();
  const unreadCount = useSelector((state) => state.notification.notifications.filter((n) => !n.read).length);

  // Role-aware navigation definitions
  const navSections = [
    {
      title: 'Core Vault',
      roles: [ROLES.ADMIN, ROLES.MANAGER, ROLES.EMPLOYEE],
      items: [
        { label: 'Dashboard', icon: LayoutDashboard, path: '/app/dashboard' },
        { label: 'All Documents', icon: FileText, path: '/app/documents' },
        { label: 'My Vault', icon: FolderLock, path: '/app/documents/my' },
        { label: 'Shared with Me', icon: Share2, path: '/app/documents/shared' },
        { label: 'Upload Document', icon: UploadCloud, path: '/app/documents/upload' },
      ],
    },
    {
      title: 'Access & Governance',
      roles: [ROLES.ADMIN, ROLES.MANAGER],
      items: [
        { label: 'User Management', icon: Users, path: '/app/users', roles: [ROLES.ADMIN] },
        { label: 'Role Matrix & KMS', icon: UserCheck, path: '/app/roles', roles: [ROLES.ADMIN] },
        { label: 'Zero-Trust Audit Logs', icon: ShieldAlert, path: '/app/audit', roles: [ROLES.ADMIN, ROLES.MANAGER] },
        { label: 'Analytics & Threat Map', icon: Activity, path: '/app/analytics', roles: [ROLES.ADMIN, ROLES.MANAGER] },
      ],
    },
    {
      title: 'Preferences',
      roles: [ROLES.ADMIN, ROLES.MANAGER, ROLES.EMPLOYEE],
      items: [
        { label: 'Notifications', icon: Bell, path: '/app/notifications', badge: unreadCount },
        { label: 'Recycle Bin', icon: Trash2, path: '/app/documents/trash' },
        { label: 'Security Settings', icon: Settings, path: '/app/settings' },
      ],
    },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside
      className={`fixed left-0 top-0 bottom-0 z-40 bg-slate-900 border-r border-slate-800 text-slate-300 transition-all duration-300 flex flex-col justify-between ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Top Header Logo */}
      <div>
        <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-[#0A5BD3] flex items-center justify-center text-white shadow-md shadow-blue-500/20 flex-shrink-0">
              <Shield className="w-5 h-5" />
            </div>
            {!collapsed && (
              <div className="flex flex-col">
                <span className="font-bold text-white text-base tracking-tight leading-none">
                  Secure<span className="text-[#3B82F6]">Vault</span>
                </span>
                <span className="text-[10px] font-mono text-blue-400 uppercase tracking-wider mt-0.5">
                  FIPS 140-3 HSM
                </span>
              </div>
            )}
          </div>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 cursor-pointer hidden md:flex"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Active Enterprise Role Indicator (Static - No role switching after login) */}
        {!collapsed && (
          <div className="p-3 border-b border-slate-800/80 bg-slate-950/40">
            <div className="w-full flex items-center justify-between p-2 rounded-xl bg-slate-800/80 border border-slate-700/60 text-xs font-medium">
              <div className="flex items-center gap-2">
                <div
                  className={`w-2 h-2 rounded-full ${
                    role === 'ADMIN'
                      ? 'bg-rose-500 shadow-rose-500/50 shadow-sm'
                      : role === 'MANAGER'
                      ? 'bg-amber-500 shadow-amber-500/50 shadow-sm'
                      : 'bg-emerald-500 shadow-emerald-500/50 shadow-sm'
                  }`}
                ></div>
                <span className="text-slate-200 font-semibold">Active Role: {role}</span>
              </div>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-700/50">
                VERIFIED
              </span>
            </div>
          </div>
        )}

        {/* Navigation Items */}
        <div className="py-4 px-3 space-y-6 max-h-[calc(100vh-220px)] overflow-y-auto">
          {navSections.map((section, idx) => {
            if (section.roles && !section.roles.includes(role)) return null;

            return (
              <div key={idx} className="space-y-1">
                {!collapsed && (
                  <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1 font-mono">
                    {section.title}
                  </div>
                )}
                {section.items.map((item) => {
                  if (item.roles && !item.roles.includes(role)) return null;
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all group ${
                          isActive
                            ? 'bg-[#0A5BD3] text-white font-semibold shadow-md shadow-blue-500/20'
                            : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                        }`
                      }
                      title={collapsed ? item.label : undefined}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4 flex-shrink-0 group-hover:text-white transition-colors" />
                        {!collapsed && <span>{item.label}</span>}
                      </div>
                      {!collapsed && item.badge > 0 && (
                        <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-white text-[#0A5BD3]">
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {/* User Profile Footer */}
      <div className="p-3 border-t border-slate-800 bg-slate-950/60">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center font-bold text-xs shadow-xs flex-shrink-0">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            {!collapsed && (
              <div className="flex flex-col truncate">
                <span className="text-xs font-semibold text-slate-200 truncate">{user?.name}</span>
                <span className="text-[10px] text-slate-400 truncate">{user?.email}</span>
              </div>
            )}
          </div>
          {!collapsed && (
            <button
              onClick={handleLogout}
              className="p-1.5 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors cursor-pointer"
              title="Logout session"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
