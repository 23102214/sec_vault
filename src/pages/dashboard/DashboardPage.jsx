import React, { useState } from 'react';
import {
  FileText,
  HardDrive,
  Users,
  Clock,
  ShieldCheck,
  AlertTriangle,
  UploadCloud,
  CheckCircle,
  XCircle,
  Eye,
  Lock,
  Share2,
  ArrowUpRight,
  TrendingUp,
  Download,
  Plus,
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useDocuments } from '../../hooks/useDocuments';
import { useSelector, useDispatch } from 'react-redux';
import { formatBytes, formatDate } from '../../utils/formatters';
import { StatusBadge } from '../../components/common/StatusBadge';
import { EncryptionBadge } from '../../components/common/EncryptionBadge';
import { DocumentPreviewModal } from '../../components/modals/DocumentPreviewModal';
import { ShareDocumentModal } from '../../components/modals/ShareDocumentModal';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export function DashboardPage() {
  const { user, role } = useAuth();
  const navigate = useNavigate();
  const { documents, allDocuments, accessRequests, uploadNewDocument, approveRequest, rejectRequest } = useDocuments();
  const auditLogs = useSelector((state) => state.audit.logs);

  const [previewDoc, setPreviewDoc] = useState(null);
  const [shareDoc, setShareDoc] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  // Total Storage computation from uploaded documents
  const totalStorageBytes = allDocuments.reduce((acc, curr) => acc + (curr.fileSize || 0), 0);
  const storageCapacityBytes = 100 * 1024 * 1024 * 1024; // 100 GB Vault quota
  const storagePercentage = Math.min(100, Math.round((totalStorageBytes / storageCapacityBytes) * 100));

  const pendingRequests = accessRequests.filter((r) => r.status === 'PENDING');

  // Quick drag & drop upload handler on dashboard
  const handleDrop = async (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      toast.loading(`Encrypting ${files.length} file(s) with AES-256...`, { id: 'dash-upload' });
      for (const f of files) {
        await uploadNewDocument(f, { classification: 'CONFIDENTIAL' });
      }
      toast.success('File(s) encrypted and added to vault!', { id: 'dash-upload' });
    }
  };

  return (
    <div className="space-y-8 font-sans">
      {/* Welcome Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 text-white border border-slate-800 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-1 relative z-10">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono font-semibold uppercase text-blue-400">Zero-Trust Environment</span>
            <span className="px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 text-[10px] font-bold">
              ROLE: {role}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Welcome back, {user?.name || 'Security Operator'}
          </h1>
          <p className="text-xs text-slate-300">
            Vault status: Cryptographically secure. All KMS hardware keys synced.
          </p>
        </div>

        <div className="flex items-center gap-3 relative z-10">
          <button
            onClick={() => navigate('/app/documents/upload')}
            className="sleek-btn-primary"
          >
            <UploadCloud className="w-4 h-4" /> Upload Document
          </button>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="sleek-card p-5 space-y-3">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Vault Documents</span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-[#0A5BD3] dark:text-blue-400 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-slate-100">{allDocuments.length}</span>
            <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" /> Live State
            </span>
          </div>
          <p className="text-[11px] text-slate-500">AES-256-GCM Encrypted Payloads</p>
        </div>

        {/* Metric 2 */}
        <div className="sleek-card p-5 space-y-3">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Storage Usage</span>
            <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-[#0A5BD3] dark:text-blue-400 flex items-center justify-center">
              <HardDrive className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline justify-between mb-1">
              <span className="text-2xl font-extrabold text-slate-900 dark:text-slate-100">{formatBytes(totalStorageBytes)}</span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">100 GB Quota</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-[#0A5BD3] dark:bg-blue-500 h-full transition-all duration-500"
                style={{ width: `${Math.max(4, storagePercentage)}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="sleek-card p-5 space-y-3">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">Pending Approvals</span>
            <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-slate-900 dark:text-slate-100">{pendingRequests.length}</span>
            <span className="text-xs text-amber-600 dark:text-amber-400 font-medium">RBAC Queue</span>
          </div>
          <p className="text-[11px] text-slate-500">Requires Manager/Admin clearance</p>
        </div>

        {/* Metric 4 */}
        <div className="sleek-card p-5 space-y-3">
          <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
            <span className="text-xs font-semibold uppercase tracking-wider">System Threat Level</span>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 uppercase">LOW / SECURE</span>
          </div>
          <p className="text-[11px] text-slate-500 font-mono">0 Anomalies Detected</p>
        </div>
      </div>

      {/* Main Grid: Quick Uploader + Document Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Recent Documents / Vault View */}
        <div className="lg:col-span-2 space-y-6">
          <div className="sleek-card p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base">Recent Vault Archives</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Direct zero-knowledge document access</p>
              </div>
              <button
                onClick={() => navigate('/app/documents')}
                className="text-xs text-[#0A5BD3] dark:text-blue-400 hover:underline font-semibold flex items-center gap-1 cursor-pointer"
              >
                View All Vault ({allDocuments.length}) <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {allDocuments.length === 0 ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`p-10 border-2 border-dashed rounded-2xl text-center space-y-3 transition-all ${
                  isDragging
                    ? 'border-[#0A5BD3] bg-blue-50/50 dark:bg-blue-500/10'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-[#0A5BD3] dark:text-blue-400 flex items-center justify-center mx-auto">
                  <UploadCloud className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-semibold text-slate-800 dark:text-slate-200">Vault is Empty</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                  Drag and drop your confidential enterprise documents here to encrypt and store them with AES-256-GCM.
                </p>
                <button
                  onClick={() => navigate('/app/documents/upload')}
                  className="sleek-btn-secondary"
                >
                  Browse Files
                </button>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800/60">
                {allDocuments.slice(0, 5).map((doc) => (
                  <div
                    key={doc.id}
                    className="py-3 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/40 px-3 rounded-xl transition-colors group"
                  >
                    <div className="flex items-center gap-3 truncate">
                      <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 flex items-center justify-center text-[#0A5BD3] dark:text-blue-400 flex-shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="truncate">
                        <p className="text-xs font-semibold text-slate-900 dark:text-slate-200 truncate">{doc.title}</p>
                        <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                          <span>{formatBytes(doc.fileSize)}</span>
                          <span>•</span>
                          <span>{formatDate(doc.uploadedAt)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 flex-shrink-0">
                      <EncryptionBadge classification={doc.classification} />
                      <button
                        onClick={() => setPreviewDoc(doc)}
                        className="p-1.5 text-slate-400 hover:text-[#0A5BD3] dark:hover:text-blue-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                        title="Preview Encrypted Document"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setShareDoc(doc)}
                        className="p-1.5 text-slate-400 hover:text-[#0A5BD3] dark:hover:text-blue-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                        title="Share Access Link"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right 1 Col: Quick Drag Drop & Access Request Queue */}
        <div className="space-y-6">
          {/* Fast Drag Drop Widget */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`sleek-card p-6 text-center space-y-3 transition-all ${
              isDragging ? 'border-[#0A5BD3] bg-blue-50/50 dark:bg-blue-500/10 scale-[1.02]' : 'hover:border-blue-300 dark:hover:border-blue-500/30'
            }`}
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-[#0A5BD3] dark:text-blue-400 flex items-center justify-center mx-auto">
              <UploadCloud className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">Quick Encrypted Upload</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Drag files here for instant client-side SHA-256 fingerprinting.</p>
            </div>
            <button
              onClick={() => navigate('/app/documents/upload')}
              className="w-full sleek-btn-secondary"
            >
              Select Files to Encrypt
            </button>
          </div>

          {/* Access Requests Queue for Managers/Admins */}
          {(role === 'ADMIN' || role === 'MANAGER') && (
            <div className="sleek-card p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm">Access Request Queue</h4>
                <span className="px-2 py-0.5 text-[10px] font-bold bg-amber-50 text-amber-700 dark:bg-amber-500/20 dark:text-amber-400 rounded-full border border-amber-200 dark:border-amber-500/30">
                  {pendingRequests.length} pending
                </span>
              </div>

              {pendingRequests.length === 0 ? (
                <div className="text-center py-6 text-xs text-slate-500">No pending access requests</div>
              ) : (
                <div className="space-y-3">
                  {pendingRequests.map((req) => (
                    <div key={req.id} className="p-3 bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">{req.requestedBy}</span>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500">{formatDate(req.requestedAt)}</span>
                      </div>
                      <p className="text-slate-600 dark:text-slate-400 text-[11px] font-medium">Document: {req.documentTitle}</p>
                      <p className="text-slate-500 text-[10px] italic">"{req.reason}"</p>
                      <div className="flex justify-end gap-2 pt-1">
                        <button
                          onClick={() => {
                            rejectRequest(req.id);
                            toast.error('Access Request Rejected');
                          }}
                          className="px-2.5 py-1 bg-slate-200 hover:bg-rose-100 dark:bg-slate-800 dark:hover:bg-rose-500/20 text-slate-700 hover:text-rose-600 dark:text-slate-300 dark:hover:text-rose-400 rounded-lg text-[11px] cursor-pointer font-medium"
                        >
                          Reject
                        </button>
                        <button
                          onClick={() => {
                            approveRequest(req.id);
                            toast.success('Access Request Approved');
                          }}
                          className="px-2.5 py-1 bg-[#0A5BD3] hover:bg-[#084BB2] text-white font-bold rounded-lg text-[11px] cursor-pointer shadow-xs"
                        >
                          Grant Access
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <DocumentPreviewModal doc={previewDoc} onClose={() => setPreviewDoc(null)} onShare={(d) => setShareDoc(d)} />
      <ShareDocumentModal doc={shareDoc} onClose={() => setShareDoc(null)} />
    </div>
  );
}
