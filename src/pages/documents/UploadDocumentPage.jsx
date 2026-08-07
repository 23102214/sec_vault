import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, CheckCircle, ShieldCheck } from 'lucide-react';
import { useDocuments } from '../../hooks/useDocuments';
import { calculateFileSHA256 } from '../../utils/cryptoUtils';
import { formatBytes } from '../../utils/formatters';
import toast from 'react-hot-toast';

export function UploadDocumentPage() {
  const navigate = useNavigate();
  const { uploadNewDocument } = useDocuments();

  const [selectedFile, setSelectedFile] = useState(null);
  const [title, setTitle] = useState('');
  const [classification, setClassification] = useState('CONFIDENTIAL');
  const [accessLevel, setAccessLevel] = useState('RESTRICTED');
  const [description, setDescription] = useState('');
  const [tagsInput, setTagsInput] = useState('Audit, Enterprise');

  const [isEncrypting, setIsEncrypting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [sha256Hash, setSha256Hash] = useState('');
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = async (file) => {
    if (!file) return;
    setSelectedFile(file);
    if (!title) setTitle(file.name);

    // Compute client-side SHA-256 fingerprint immediately
    const hash = await calculateFileSHA256(file);
    setSha256Hash(hash);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!selectedFile) {
      toast.error('Please select a document file to encrypt.');
      return;
    }

    setIsEncrypting(true);
    setProgress(20);

    setTimeout(() => setProgress(60), 300);
    setTimeout(async () => {
      try {
        setProgress(100);

        const tags = tagsInput
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean);

        await uploadNewDocument(selectedFile, {
          title: title || selectedFile.name,
          classification,
          accessLevel,
          description,
          tags,
        });

        toast.success('Document encrypted and stored!');
        navigate('/app/documents');
      } catch (err) {
        const message =
          err?.response?.data?.message ||
          err?.response?.data?.error ||
          err?.message ||
          'Upload failed. Please check the backend logs.';
        toast.error(message);
      } finally {
        setIsEncrypting(false);
      }
    }, 700);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 font-sans">
      <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">Enterprise Document Upload Gateway</h1>
        <p className="text-xs text-slate-500 dark:text-slate-400">Zero-Knowledge client-side file encryption before cloud dispatch</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left 2 Cols: Form & Drag Drop */}
        <div className="md:col-span-2 space-y-6">
          {/* Drag & Drop Box */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`p-8 border-2 border-dashed rounded-2xl text-center space-y-4 transition-all ${
              isDragging
                ? 'border-[#0A5BD3] bg-blue-50/50 dark:bg-blue-500/10'
                : selectedFile
                ? 'border-emerald-500/40 bg-emerald-50/50 dark:bg-emerald-500/5'
                : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
            }`}
          >
            {selectedFile ? (
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 text-emerald-600 dark:text-emerald-400 mx-auto flex items-center justify-center">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">{selectedFile.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">{formatBytes(selectedFile.size)}</p>
                </div>
                {sha256Hash && (
                  <div className="p-3 bg-slate-50 dark:bg-slate-950/80 rounded-xl border border-slate-200 dark:border-slate-800 text-[11px] font-mono text-[#0A5BD3] dark:text-blue-400 break-all text-left">
                    <span className="text-slate-400 dark:text-slate-500 block">SHA-256 Fingerprint:</span>
                    {sha256Hash}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSelectedFile(null);
                    setSha256Hash('');
                  }}
                  className="text-xs text-rose-600 dark:text-rose-400 hover:underline cursor-pointer font-medium"
                >
                  Remove & Choose Another
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 text-[#0A5BD3] dark:text-blue-400 mx-auto flex items-center justify-center">
                  <UploadCloud className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">Drag & Drop Document Here</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Supports PDF, DOCX, XLSX, PNG, CSV, JSON (Up to 100MB)</p>
                </div>
                <div>
                  <label className="sleek-btn-secondary inline-flex items-center gap-2 cursor-pointer">
                    Browse Files
                    <input
                      type="file"
                      className="hidden"
                      onChange={(e) => e.target.files && handleFileChange(e.target.files[0])}
                    />
                  </label>
                </div>
              </div>
            )}
          </div>

          {/* Form Controls */}
          <form onSubmit={handleUpload} className="sleek-card p-6 space-y-4 text-xs">
            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1.5">Document Title</label>
              <input
                type="text"
                placeholder="e.g. Q3 Financial Audit Summary"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#0A5BD3]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1.5">Security Classification</label>
                <select
                  value={classification}
                  onChange={(e) => setClassification(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#0A5BD3] cursor-pointer"
                >
                  <option value="TOP_SECRET">Top Secret (AES-256 Dual Key)</option>
                  <option value="CONFIDENTIAL">Confidential (Executive)</option>
                  <option value="RESTRICTED">Restricted (Department)</option>
                  <option value="PUBLIC">Public / Internal</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1.5">Default Access Scope</label>
                <select
                  value={accessLevel}
                  onChange={(e) => setAccessLevel(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#0A5BD3] cursor-pointer"
                >
                  <option value="RESTRICTED">Owner & Explicit Approvals Only</option>
                  <option value="DEPARTMENT">Department Wide</option>
                  <option value="ALL_EMPLOYEES">All Authenticated Users</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1.5">Tags (Comma Separated)</label>
              <input
                type="text"
                placeholder="Finance, Audit, 2026, Compliance"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#0A5BD3]"
              />
            </div>

            <div>
              <label className="block text-slate-700 dark:text-slate-300 font-semibold mb-1.5">Description / Vault Notes</label>
              <textarea
                rows={3}
                placeholder="Optional description or security compliance references..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#0A5BD3]"
              />
            </div>

            {/* Progress Bar */}
            {isEncrypting && (
              <div className="space-y-1.5 pt-2">
                <div className="flex justify-between text-[11px] font-mono text-[#0A5BD3] dark:text-blue-400">
                  <span>Encrypting stream via AES-256-GCM...</span>
                  <span>{progress}%</span>
                </div>
                <div className="w-full bg-slate-100 dark:bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-200 dark:border-slate-800">
                  <div
                    className="bg-[#0A5BD3] dark:bg-blue-500 h-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={isEncrypting || !selectedFile}
              className="w-full sleek-btn-primary justify-center text-sm disabled:opacity-50"
            >
              {isEncrypting ? 'Encrypting & Storing...' : 'Encrypt & Save to Vault'}
            </button>
          </form>
        </div>

        {/* Right 1 Col: Security Specification Panel */}
        <div className="space-y-4">
          <div className="sleek-card p-5 space-y-4 text-xs">
            <div className="flex items-center gap-2 text-[#0A5BD3] dark:text-blue-400 font-bold text-sm">
              <ShieldCheck className="w-5 h-5" />
              <span>Zero-Trust Encryption</span>
            </div>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
              Files uploaded to SecureVault are encrypted using AES-256-GCM before transmitting over TLS 1.3 connections.
            </p>

            <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800/80 font-mono text-[11px]">
              <div className="flex justify-between">
                <span className="text-slate-400 dark:text-slate-500">Algorithm:</span>
                <span className="text-slate-800 dark:text-slate-200">AES-256-GCM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 dark:text-slate-500">Key Derivation:</span>
                <span className="text-slate-800 dark:text-slate-200">PBKDF2 / HSM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 dark:text-slate-500">Integrity:</span>
                <span className="text-emerald-600 dark:text-emerald-400">SHA-256 Hash</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
