import React, { useState } from 'react';
import {
  X,
  FileText,
  Lock,
  Download,
  Key,
  ShieldCheck,
  History,
  Info,
  Clock,
  CheckCircle,
  Share2,
} from 'lucide-react';
import { formatBytes, formatDate } from '../../utils/formatters';
import { StatusBadge } from '../common/StatusBadge';
import { EncryptionBadge } from '../common/EncryptionBadge';
import toast from 'react-hot-toast';

export function DocumentPreviewModal({ doc, onClose, onShare }) {
  const [activeTab, setActiveTab] = useState('preview'); // 'preview' | 'metadata' | 'history'

  if (!doc) return null;

  const handleDownload = () => {
    toast.success(`Decrypting & downloading ${doc.title}...`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
          <div className="flex items-center gap-3 truncate">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 flex-shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div className="truncate">
              <h3 className="font-bold text-slate-100 text-base truncate">{doc.title}</h3>
              <p className="text-xs text-slate-400 flex items-center gap-2 mt-0.5 font-mono">
                <span>{formatBytes(doc.fileSize)}</span>
                <span>•</span>
                <span>Version {doc.version || '1.0.0'}</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => onShare && onShare(doc)}
              className="p-2 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 rounded-xl cursor-pointer transition-colors"
              title="Share Document"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={handleDownload}
              className="flex items-center gap-2 px-3 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 rounded-xl text-xs font-bold cursor-pointer transition-colors"
            >
              <Download className="w-4 h-4" /> Download
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-xl cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/60 px-6 gap-6 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('preview')}
            className={`py-3 border-b-2 transition-all cursor-pointer ${
              activeTab === 'preview'
                ? 'border-cyan-400 text-cyan-400 font-bold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Document Content View
          </button>
          <button
            onClick={() => setActiveTab('metadata')}
            className={`py-3 border-b-2 transition-all cursor-pointer ${
              activeTab === 'metadata'
                ? 'border-cyan-400 text-cyan-400 font-bold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Security & KMS Metadata
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`py-3 border-b-2 transition-all cursor-pointer ${
              activeTab === 'history'
                ? 'border-cyan-400 text-cyan-400 font-bold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Audit History & Versions
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 bg-slate-950/40">
          {activeTab === 'preview' && (
            <div className="space-y-4">
              {/* Encryption Banner */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <div>
                    <p className="text-xs font-semibold text-slate-200">Zero-Trust Verified</p>
                    <p className="text-[11px] text-slate-400 font-mono">
                      Checksum: {doc.checksumSHA256 || '4f8a29b...e71c9'}
                    </p>
                  </div>
                </div>
                <EncryptionBadge classification={doc.classification} algorithm={doc.encryptionAlgorithm} />
              </div>

              {/* Watermarked Document Preview Canvas */}
              <div className="relative p-8 rounded-2xl bg-slate-900 border border-slate-800 min-h-[300px] flex flex-col justify-between font-mono text-xs text-slate-300 leading-relaxed overflow-hidden">
                {/* Watermark Overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04] rotate-[-25deg] select-none text-4xl font-extrabold uppercase tracking-widest text-slate-100">
                  CONFIDENTIAL • {doc.ownerEmail || 'SECUREVAULT'} • {doc.classification}
                </div>

                <div className="space-y-3 z-10">
                  <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 text-[11px] text-cyan-400">
                    🔒 Decrypted in client-side enclave for viewing. Raw payload on server remains AES-256-GCM encrypted.
                  </div>
                  <h4 className="text-sm font-bold text-slate-100">{doc.title}</h4>
                  <p className="text-slate-400 whitespace-pre-wrap">
                    {doc.description ||
                      'This document contains protected enterprise intelligence. Reproduction or unauthorized distribution is strictly governed under SOC 2 Type II compliance rules.'}
                  </p>
                </div>

                <div className="pt-8 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 font-sans z-10">
                  <span>Owner: {doc.owner}</span>
                  <span>Uploaded: {formatDate(doc.uploadedAt)}</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'metadata' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <span className="text-slate-400 font-sans font-bold uppercase tracking-wider text-[10px]">
                  KMS Key Attributes
                </span>
                <div>
                  <span className="text-slate-500 block">KMS Key ID:</span>
                  <span className="text-cyan-400">{doc.kmsKeyId || 'kms-key-8912-329a'}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">Cipher Engine:</span>
                  <span className="text-slate-200">{doc.encryptionAlgorithm || 'AES-256-GCM'}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">SHA-256 Integrity Fingerprint:</span>
                  <span className="text-slate-300 break-all">{doc.checksumSHA256 || 'N/A'}</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <span className="text-slate-400 font-sans font-bold uppercase tracking-wider text-[10px]">
                  Access & Governance
                </span>
                <div>
                  <span className="text-slate-500 block font-sans">Document Owner:</span>
                  <span className="text-slate-200 font-sans font-semibold">{doc.owner}</span>
                </div>
                <div>
                  <span className="text-slate-500 block font-sans">Access Policy:</span>
                  <span className="text-amber-400 font-sans">{doc.accessLevel || 'RESTRICTED'}</span>
                </div>
                <div>
                  <span className="text-slate-500 block font-sans font-medium">Tags:</span>
                  <div className="flex flex-wrap gap-1 mt-1 font-sans">
                    {doc.tags?.map((t, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px]">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-200">v1.0.0 Uploaded & Encrypted</p>
                    <p className="text-slate-400 text-[11px]">{formatDate(doc.uploadedAt)} by {doc.owner}</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono text-[10px]">
                  CURRENT_LIVE
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
