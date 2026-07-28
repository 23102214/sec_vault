import React, { useState } from 'react';
import { Shield, Lock, CheckCircle, XCircle, Save, Check } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { updateRolePermissions } from '../../redux/slices/roleSlice';
import { PERMISSIONS, ROLES } from '../../constants/roles';
import toast from 'react-hot-toast';

export function RoleManagementPage() {
  const dispatch = useDispatch();
  const roles = useSelector((state) => state.roles.roles);

  const [activeRole, setActiveRole] = useState(ROLES.ADMIN);
  const selectedRoleObj = roles.find((r) => r.id === activeRole) || roles[0];
  const [currentPermissions, setCurrentPermissions] = useState(selectedRoleObj.permissions);

  const handleRoleSelect = (rId) => {
    setActiveRole(rId);
    const targetObj = roles.find((r) => r.id === rId);
    if (targetObj) {
      setCurrentPermissions(targetObj.permissions);
    }
  };

  const handleTogglePermission = (permKey) => {
    if (currentPermissions.includes(permKey)) {
      setCurrentPermissions(currentPermissions.filter((p) => p !== permKey));
    } else {
      setCurrentPermissions([...currentPermissions, permKey]);
    }
  };

  const handleSaveMatrix = () => {
    dispatch(updateRolePermissions({ roleId: activeRole, permissions: currentPermissions }));
    toast.success(`Updated permission matrix for ${activeRole}`);
  };

  const permissionCategories = [
    {
      category: 'Document Operations',
      items: [
        { key: PERMISSIONS.VIEW_ALL_DOCUMENTS, label: 'View All Enterprise Documents' },
        { key: PERMISSIONS.VIEW_MY_DOCUMENTS, label: 'View Personal Vault Documents' },
        { key: PERMISSIONS.VIEW_SHARED_DOCUMENTS, label: 'View Shared Vault Documents' },
        { key: PERMISSIONS.UPLOAD_DOCUMENT, label: 'Upload & Encrypt Documents' },
        { key: PERMISSIONS.DELETE_DOCUMENT, label: 'Delete Vault Documents' },
        { key: PERMISSIONS.APPROVE_DOCUMENT_ACCESS, label: 'Approve Access Requests' },
      ],
    },
    {
      category: 'User Directory & Governance',
      items: [
        { key: PERMISSIONS.MANAGE_USERS, label: 'Manage IAM Directory' },
        { key: PERMISSIONS.INVITE_USER, label: 'Provision New Users' },
        { key: PERMISSIONS.DEACTIVATE_USER, label: 'Deactivate / Revoke User Access' },
      ],
    },
    {
      category: 'KMS & Security Operations',
      items: [
        { key: PERMISSIONS.VIEW_AUDIT_LOGS, label: 'Inspect Zero-Trust Audit Logs' },
        { key: PERMISSIONS.EXPORT_AUDIT_LOGS, label: 'Export Cryptographic Audit CSV' },
        { key: PERMISSIONS.MANAGE_SYSTEM_SETTINGS, label: 'Configure Hardware Security Modules (HSM)' },
      ],
    },
  ];

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">Granular Permission Matrix</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">Configure role-based access control (RBAC) authorization bounds</p>
        </div>
        <button
          onClick={handleSaveMatrix}
          className="sleek-btn-primary"
        >
          <Save className="w-4 h-4" /> Save Permission Policy
        </button>
      </div>

      {/* Role Selection Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {roles.map((r) => {
          const isActive = r.id === activeRole;
          return (
            <button
              key={r.id}
              onClick={() => handleRoleSelect(r.id)}
              className={`p-5 rounded-2xl border text-left transition-all cursor-pointer ${
                isActive
                  ? 'bg-white dark:bg-slate-900 border-[#0A5BD3] dark:border-blue-500 shadow-md ring-1 ring-[#0A5BD3]/20'
                  : 'bg-white dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-slate-900 dark:text-slate-100 text-sm">{r.name}</span>
                <span className="px-2 py-0.5 rounded bg-blue-50 dark:bg-slate-800 font-mono text-[10px] text-[#0A5BD3] dark:text-blue-400 font-semibold">
                  {r.id}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{r.description}</p>
              <div className="mt-3 text-[11px] font-mono text-slate-400 dark:text-slate-500">
                {r.permissions.length} active permissions
              </div>
            </button>
          );
        })}
      </div>

      {/* Matrix Controls Table */}
      <div className="sleek-card p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">Configuring Permissions for {selectedRoleObj.name}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Toggle capabilities enabled for this role profile</p>
          </div>
          <span className="text-xs font-mono text-[#0A5BD3] dark:text-blue-400 font-semibold">ROLE_ID: {activeRole}</span>
        </div>

        <div className="space-y-6">
          {permissionCategories.map((cat, idx) => (
            <div key={idx} className="space-y-3">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 font-semibold border-b border-slate-100 dark:border-slate-800/60 pb-1">
                {cat.category}
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {cat.items.map((item) => {
                  const isChecked = currentPermissions.includes(item.key);
                  return (
                    <div
                      key={item.key}
                      onClick={() => handleTogglePermission(item.key)}
                      className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                        isChecked
                          ? 'bg-blue-50/70 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/40 text-slate-900 dark:text-slate-100'
                          : 'bg-slate-50/50 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300'
                      }`}
                    >
                      <div className="space-y-0.5">
                        <span className="font-semibold text-xs block">{item.label}</span>
                        <span className="font-mono text-[10px] text-slate-400 dark:text-slate-500">{item.key}</span>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                          isChecked ? 'bg-[#0A5BD3] border-[#0A5BD3] text-white' : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900'
                        }`}
                      >
                        {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
