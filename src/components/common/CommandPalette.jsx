import React, { useState } from 'react';
import { Search, FileText, Users, Shield, Lock, ArrowRight, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useAuth } from '../../hooks/useAuth';
import { ROLES } from '../../constants/roles';

export function CommandPalette({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { role } = useAuth();
  const documents = useSelector((state) => state.documents.documents);

  if (!isOpen) return null;

  const filteredDocs = documents.filter((d) =>
    d.title?.toLowerCase().includes(query.toLowerCase())
  );

  const quickLinks = [
    { label: 'Upload Document', icon: FileText, path: '/app/documents/upload', roles: [ROLES.ADMIN, ROLES.MANAGER, ROLES.EMPLOYEE] },
    { label: 'All Documents', icon: Lock, path: '/app/documents', roles: [ROLES.ADMIN, ROLES.MANAGER, ROLES.EMPLOYEE] },
    { label: 'Audit Logs', icon: Shield, path: '/app/audit', roles: [ROLES.ADMIN, ROLES.MANAGER] },
    { label: 'User Management', icon: Users, path: '/app/users', roles: [ROLES.ADMIN] },
  ].filter((item) => !item.roles || item.roles.includes(role));

  const handleSelect = (path) => {
    navigate(path);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 bg-slate-950/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl shadow-cyan-500/10 overflow-hidden">
        {/* Search Header */}
        <div className="flex items-center px-4 border-b border-slate-800 bg-slate-900/90">
          <Search className="w-5 h-5 text-slate-400 mr-3" />
          <input
            type="text"
            placeholder="Type a command or search documents (Cmd + K)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full py-4 bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none text-sm"
          />
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 max-h-96 overflow-y-auto space-y-4">
          {/* Quick Actions */}
          {!query && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2 px-2">
                Quick Commands
              </div>
              <div className="space-y-1">
                {quickLinks.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelect(item.path)}
                      className="w-full flex items-center justify-between p-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-cyan-400 transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4 text-slate-400 group-hover:text-cyan-400" />
                        <span>{item.label}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Document Search Results */}
          {query && (
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2 px-2">
                Documents ({filteredDocs.length})
              </div>
              {filteredDocs.length === 0 ? (
                <div className="p-4 text-center text-sm text-slate-500">
                  No matching documents found in vault.
                </div>
              ) : (
                <div className="space-y-1">
                  {filteredDocs.map((doc) => (
                    <button
                      key={doc.id}
                      onClick={() => handleSelect(`/app/documents`)}
                      className="w-full flex items-center justify-between p-2.5 rounded-xl text-sm text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer text-left"
                    >
                      <div className="flex items-center gap-3 truncate">
                        <FileText className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                        <span className="truncate">{doc.title}</span>
                      </div>
                      <span className="text-xs font-mono text-slate-500 px-2 py-0.5 rounded bg-slate-800 border border-slate-700">
                        {doc.classification}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-4 py-2 bg-slate-950 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
          <span>Navigate with arrow keys</span>
          <span>Press ESC to close</span>
        </div>
      </div>
    </div>
  );
}
