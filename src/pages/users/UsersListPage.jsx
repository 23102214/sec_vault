import React, { useState } from 'react';
import { Users, UserPlus, Search, Shield, Mail, CheckCircle, XCircle, Trash2, Edit, X } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { addUser, toggleUserStatus, deleteUser, setUserFilters } from '../../redux/slices/userSlice';
import { StatusBadge } from '../../components/common/StatusBadge';
import toast from 'react-hot-toast';

export function UsersListPage() {
  const dispatch = useDispatch();
  const { users, filters } = useSelector((state) => state.users);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('EMPLOYEE');
  const [department, setDepartment] = useState('Cybersecurity Operations');

  const filteredUsers = users.filter((u) => {
    if (filters.search) {
      const q = filters.search.toLowerCase();
      if (!u.name?.toLowerCase().includes(q) && !u.email?.toLowerCase().includes(q)) return false;
    }
    if (filters.role !== 'ALL' && u.role !== filters.role) return false;
    return true;
  });

  const handleAddUser = (e) => {
    e.preventDefault();
    const newUser = {
      id: 'usr-' + Date.now(),
      name,
      email,
      role,
      department,
      status: 'ACTIVE',
      avatar: `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random() * 100000)}?auto=format&fit=crop&q=80&w=250`,
      joinedAt: new Date().toISOString(),
    };
    dispatch(addUser(newUser));
    toast.success(`User ${name} added and invite token issued.`);
    setIsAddModalOpen(false);
    setName('');
    setEmail('');
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">Identity & Access Management (IAM)</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">Enterprise directory and role allocation control plane</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="sleek-btn-primary"
        >
          <UserPlus className="w-4 h-4" /> Provision New User
        </button>
      </div>

      {/* Toolbar */}
      <div className="sleek-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search by user name or email address..."
            value={filters.search}
            onChange={(e) => dispatch(setUserFilters({ search: e.target.value }))}
            className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-[#0A5BD3]"
          />
        </div>

        <select
          value={filters.role}
          onChange={(e) => dispatch(setUserFilters({ role: e.target.value }))}
          className="px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-700 dark:text-slate-300 focus:outline-none focus:border-[#0A5BD3] cursor-pointer"
        >
          <option value="ALL">All Roles</option>
          <option value="ADMIN">System Administrator</option>
          <option value="MANAGER">Security Manager</option>
          <option value="EMPLOYEE">Standard Employee</option>
        </select>
      </div>

      {/* User Table */}
      <div className="sleek-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#FCFDFF] dark:bg-slate-950/80 text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="p-4">User</th>
                <th className="p-4">Assigned Role</th>
                <th className="p-4">Department</th>
                <th className="p-4">Account Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-sans">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-slate-500">
                    No matching enterprise users found in directory.
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-blue-50 dark:bg-slate-800 border border-blue-100 dark:border-slate-700 flex items-center justify-center font-bold text-[#0A5BD3] dark:text-blue-400 flex-shrink-0">
                          {u.name?.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 dark:text-slate-200">{u.name}</p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4 font-mono font-semibold text-[#0A5BD3] dark:text-blue-400">{u.role}</td>
                    <td className="p-4 text-slate-700 dark:text-slate-300 font-medium">{u.department}</td>
                    <td className="p-4">
                      <StatusBadge status={u.status} />
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => {
                          dispatch(toggleUserStatus(u.id));
                          toast.success(`User status toggled for ${u.name}`);
                        }}
                        className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg cursor-pointer font-medium"
                      >
                        {u.status === 'ACTIVE' ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        onClick={() => {
                          dispatch(deleteUser(u.id));
                          toast.error(`Removed user ${u.name}`);
                        }}
                        className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 rounded-lg cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add User Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 dark:bg-slate-950/80 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">Provision New Enterprise User</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-100 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddUser} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Rachel Adams"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#0A5BD3]"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Corporate Email Address</label>
                <input
                  type="email"
                  placeholder="rachel.adams@securevault.io"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#0A5BD3]"
                />
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Role Allocation</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#0A5BD3] cursor-pointer"
                >
                  <option value="ADMIN">System Administrator</option>
                  <option value="MANAGER">Security Manager</option>
                  <option value="EMPLOYEE">Standard Employee</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1">Department</label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#0A5BD3]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="sleek-btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="sleek-btn-primary"
                >
                  Provision User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
