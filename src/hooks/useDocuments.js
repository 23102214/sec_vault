import { useSelector, useDispatch } from 'react-redux';
import {
  addDocument,
  deleteDocument,
  toggleFavorite,
  setFilters,
  setSelectedDocument,
  addAccessRequest,
  approveAccessRequest,
  rejectAccessRequest,
  restoreFromTrash,
  permanentDelete,
} from '../redux/slices/documentSlice';
import { calculateFileSHA256, generateEncryptionKeyMetadata } from '../utils/cryptoUtils';
import { useWebSocket } from '../contexts/WebSocketContext';

export function useDocuments() {
  const dispatch = useDispatch();
  const { documents, trash, accessRequests, favorites, selectedDocument, filters } = useSelector(
    (state) => state.documents
  );
  const { user } = useSelector((state) => state.auth);
  const { emitEvent } = useWebSocket();

  // Filter & Search Logic
  const filteredDocuments = documents.filter((doc) => {
    // Search match
    if (filters.search) {
      const q = filters.search.toLowerCase();
      const matchTitle = doc.title?.toLowerCase().includes(q);
      const matchTag = doc.tags?.some((t) => t.toLowerCase().includes(q));
      const matchOwner = doc.owner?.toLowerCase().includes(q);
      if (!matchTitle && !matchTag && !matchOwner) return false;
    }
    // Classification match
    if (filters.classification !== 'ALL' && doc.classification !== filters.classification) {
      return false;
    }
    // Format match
    if (filters.format !== 'ALL') {
      if (!doc.fileType?.toLowerCase().includes(filters.format.toLowerCase())) return false;
    }
    return true;
  });

  const uploadNewDocument = async (file, metadata = {}) => {
    const checksum = await calculateFileSHA256(file);
    const kmsKey = generateEncryptionKeyMetadata();

    const newDoc = {
      id: 'doc-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
      title: metadata.title || file.name,
      fileName: file.name,
      fileSize: file.size,
      fileType: file.type || 'application/octet-stream',
      classification: metadata.classification || 'CONFIDENTIAL',
      owner: user?.name || 'Current User',
      ownerEmail: user?.email || 'user@securevault.io',
      uploadedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      encryptionAlgorithm: kmsKey.algorithm,
      checksumSHA256: checksum,
      kmsKeyId: kmsKey.keyId,
      accessLevel: metadata.accessLevel || 'RESTRICTED',
      tags: metadata.tags || ['Enterprise', 'Encrypted'],
      description: metadata.description || 'Uploaded via SecureVault Zero-Trust Gateway.',
      version: '1.0.0',
      sharedWith: metadata.sharedWith || [],
      downloadsCount: 0,
    };

    dispatch(addDocument(newDoc));
    emitEvent('DOCUMENT_UPLOADED', { title: newDoc.title, classification: newDoc.classification, uploadedBy: user?.name });
    return newDoc;
  };

  return {
    documents: filteredDocuments,
    allDocuments: documents,
    trash,
    accessRequests,
    favorites,
    selectedDocument,
    filters,
    uploadNewDocument,
    deleteDoc: (id) => dispatch(deleteDocument(id)),
    permanentDeleteDoc: (id) => dispatch(permanentDelete(id)),
    restoreDoc: (id) => dispatch(restoreFromTrash(id)),
    toggleFav: (id) => dispatch(toggleFavorite(id)),
    updateFilters: (newFilters) => dispatch(setFilters(newFilters)),
    selectDoc: (doc) => dispatch(setSelectedDocument(doc)),
    requestAccessToDoc: (docId, title, reason) =>
      dispatch(addAccessRequest({ documentId: docId, documentTitle: title, requestedBy: user?.name, userEmail: user?.email, reason })),
    approveRequest: (reqId) => dispatch(approveAccessRequest(reqId)),
    rejectRequest: (reqId) => dispatch(rejectAccessRequest(reqId)),
  };
}
