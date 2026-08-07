import React, { useState, useEffect } from 'react';
import {
  FileText,
  Search,
  Filter,
  Grid,
  List,
  Plus,
  Lock,
  Download,
  Eye,
  Share2,
  Trash2,
  Star,
  CheckSquare,
  Square,
  UploadCloud,
} from 'lucide-react';
import { useDocuments } from '../../hooks/useDocuments';
import { useAuth } from '../../hooks/useAuth';
import { formatBytes, formatDate } from '../../utils/formatters';
import { EncryptionBadge } from '../../components/common/EncryptionBadge';
import { StatusBadge } from '../../components/common/StatusBadge';
import { DocumentPreviewModal } from '../../components/modals/DocumentPreviewModal';
import { ShareDocumentModal } from '../../components/modals/ShareDocumentModal';
import { RequestAccessModal } from '../../components/modals/RequestAccessModal';
import { EmptyState } from '../../components/common/EmptyState';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

export function AllDocumentsPage({ scope }) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    documents,
    allDocuments,
    favorites,
    filters,
    updateFilters,
    deleteDoc,
    toggleFav,
    requestAccessToDoc,
    fetchAndSetDocuments,
  } = useDocuments();

  useEffect(() => {
    fetchAndSetDocuments();
  }, []);

  const displayDocs = scope === 'my'
    ? documents.filter((d) => d.ownerEmail === user?.email)
    : scope === 'shared'
    ? documents.filter((d) => d.ownerEmail !== user?.email)
    : documents;

  const [viewMode, setViewMode] = useState('table'); // 'table' | 'grid'
  const [selectedIds, setSelectedIds] = useState([]);
  const [previewDoc, setPreviewDoc] = useState(null);
  const [shareDoc, setShareDoc] = useState(null);
  const [requestDoc, setRequestDoc] = useState(null);

  const handleSelectAll = () => {
    if (selectedIds.length === displayDocs.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(displayDocs.map((d) => d.id));
    }
  };

  const handleToggleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((i) => i !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleBulkDelete = () => {
    selectedIds.forEach((id) => deleteDoc(id));
    toast.success(`Moved ${selectedIds.length} document(s) to Recycle Bin.`);
    setSelectedIds([]);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Top Title Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">Enterprise Vault Archives</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">Zero-knowledge AES-256-GCM client-side encrypted documents</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/app/documents/upload')}
            className="sleek-btn-primary"
          >
            <UploadCloud className="w-4 h-4" /> Upload Document
          </button>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="sleek-card p-4 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search by title, tag, or checksum..."
              value={filters.search}
              onChange={(e) => updateFilters({ search: e.target.value })}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-[#0A5BD3]"
            />
          </div>

          {/* Filter Dropdowns */}
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={filters.classification}
              onChange={(e) => updateFilters({ classification: e.target.value })}
              className="px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-700 dark:text-slate-300 focus:outline-none focus:border-[#0A5BD3] cursor-pointer"
            >
              <option value="ALL">All Classifications</option>
              <option value="TOP_SECRET">Top Secret</option>
              <option value="CONFIDENTIAL">Confidential</option>
              <option value="RESTRICTED">Restricted</option>
              <option value="PUBLIC">Public</option>
            </select>

            <select
              value={filters.format}
              onChange={(e) => updateFilters({ format: e.target.value })}
              className="px-3 py-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-700 dark:text-slate-300 focus:outline-none focus:border-[#0A5BD3] cursor-pointer"
            >
              <option value="ALL">All Formats</option>
              <option value="pdf">PDF Documents</option>
              <option value="word">Word / Docs</option>
              <option value="sheet">Spreadsheets / CSV</option>
              <option value="image">Images</option>
            </select>

            <div className="flex items-center bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-1 gap-1">
              <button
                onClick={() => setViewMode('table')}
                className={`p-1.5 rounded-lg cursor-pointer ${
                  viewMode === 'table' ? 'bg-white dark:bg-slate-800 text-[#0A5BD3] dark:text-blue-400 shadow-2xs' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg cursor-pointer ${
                  viewMode === 'grid' ? 'bg-white dark:bg-slate-800 text-[#0A5BD3] dark:text-blue-400 shadow-2xs' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300'
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bulk Action Toolbar */}
        {selectedIds.length > 0 && (
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-[#0A5BD3] dark:text-blue-400">
            <span className="font-medium">{selectedIds.length} document(s) selected</span>
            <div className="flex items-center gap-2">
              <button
                onClick={handleBulkDelete}
                className="px-3 py-1 bg-rose-50 hover:bg-rose-100 text-rose-700 dark:bg-rose-500/10 dark:hover:bg-rose-500/20 dark:text-rose-400 rounded-lg border border-rose-200 dark:border-rose-500/30 cursor-pointer font-semibold flex items-center gap-1.5"
              >
                <Trash2 className="w-3.5 h-3.5" /> Move to Bin
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Main View Display */}
      {displayDocs.length === 0 ? (
        <EmptyState
          title="No Encrypted Documents Match Filters"
          description="Try adjusting your classification filters or upload a new document to your vault."
          onAction={() => navigate('/app/documents/upload')}
        />
      ) : viewMode === 'table' ? (
        /* Table View */
        <div className="sleek-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#FCFDFF] dark:bg-slate-950/80 text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="p-4 w-10">
                    <button onClick={handleSelectAll} className="cursor-pointer text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                      {selectedIds.length === displayDocs.length ? (
                        <CheckSquare className="w-4 h-4 text-[#0A5BD3] dark:text-blue-400" />
                      ) : (
                        <Square className="w-4 h-4" />
                      )}
                    </button>
                  </th>
                  <th className="p-4">Document Title</th>
                  <th className="p-4">Classification</th>
                  <th className="p-4">Owner</th>
                  <th className="p-4">Size</th>
                  <th className="p-4">Uploaded</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-sans">
                {displayDocs.map((doc) => {
                  const isSelected = selectedIds.includes(doc.id);
                  const isFav = favorites.includes(doc.id);

                  return (
                    <tr
                      key={doc.id}
                      className={`hover:bg-slate-50/80 dark:hover:bg-slate-800/50 transition-colors ${
                        isSelected ? 'bg-blue-50/40 dark:bg-blue-500/5' : ''
                      }`}
                    >
                      <td className="p-4">
                        <button
                          onClick={() => handleToggleSelect(doc.id)}
                          className="cursor-pointer text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                        >
                          {isSelected ? (
                            <CheckSquare className="w-4 h-4 text-[#0A5BD3] dark:text-blue-400" />
                          ) : (
                            <Square className="w-4 h-4" />
                          )}
                        </button>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => toggleFav(doc.id)}
                            className={`cursor-pointer ${isFav ? 'text-amber-500' : 'text-slate-300 dark:text-slate-600 hover:text-slate-400'}`}
                          >
                            <Star className="w-4 h-4 fill-current" />
                          </button>
                          <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 flex items-center justify-center text-[#0A5BD3] dark:text-blue-400 flex-shrink-0">
                            <FileText className="w-4 h-4" />
                          </div>
                          <div>
                            <p className="font-bold text-slate-900 dark:text-slate-200">{doc.title}</p>
                            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">SHA256: {(doc.checksumSha256 || doc.checksumSHA256)?.substring(0, 16)}...</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <EncryptionBadge classification={doc.classification} />
                      </td>
                      <td className="p-4 text-slate-700 dark:text-slate-300 font-medium">{doc.ownerName || doc.owner}</td>
                      <td className="p-4 text-slate-500 dark:text-slate-400 font-mono">{formatBytes(doc.fileSizeBytes || doc.fileSize)}</td>
                      <td className="p-4 text-slate-500 dark:text-slate-400">{formatDate(doc.createdAt || doc.uploadedAt)}</td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setPreviewDoc(doc)}
                            className="p-1.5 text-slate-400 hover:text-[#0A5BD3] dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
                            title="Preview Document"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => setShareDoc(doc)}
                            className="p-1.5 text-slate-400 hover:text-[#0A5BD3] dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
                            title="Share"
                          >
                            <Share2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              deleteDoc(doc.id);
                              toast.success('Moved to Recycle Bin');
                            }}
                            className="p-1.5 text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Grid View */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayDocs.map((doc) => (
            <div
              key={doc.id}
              className="sleek-card p-5 space-y-4 hover:border-blue-300 dark:hover:border-blue-500/30 transition-all group relative"
            >
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-500/10 border border-blue-100 dark:border-blue-500/20 flex items-center justify-center text-[#0A5BD3] dark:text-blue-400">
                  <FileText className="w-5 h-5" />
                </div>
                <EncryptionBadge classification={doc.classification} />
              </div>

              <div>
                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-sm truncate">{doc.title}</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{doc.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                <span>{formatBytes(doc.fileSizeBytes || doc.fileSize)}</span>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setPreviewDoc(doc)}
                    className="p-1 text-slate-400 hover:text-[#0A5BD3] dark:hover:text-blue-400 cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setShareDoc(doc)}
                    className="p-1 text-slate-400 hover:text-[#0A5BD3] dark:hover:text-blue-400 cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modals */}
      <DocumentPreviewModal doc={previewDoc} onClose={() => setPreviewDoc(null)} onShare={(d) => setShareDoc(d)} />
      <ShareDocumentModal doc={shareDoc} onClose={() => setShareDoc(null)} />
      <RequestAccessModal doc={requestDoc} onClose={() => setRequestDoc(null)} onRequestSubmitted={requestAccessToDoc} />
    </div>
  );
}
