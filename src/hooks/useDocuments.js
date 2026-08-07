import { useSelector, useDispatch } from 'react-redux';
import {
  setDocuments,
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
import { useWebSocket } from '../contexts/WebSocketContext';
import { documentService } from '../services/api/documentService';

export function useDocuments() {
  const dispatch = useDispatch();
  const { documents, trash, accessRequests, favorites, selectedDocument, filters } = useSelector(
    (state) => state.documents
  );
  const { user } = useSelector((state) => state.auth);
  const { emitEvent } = useWebSocket();

  const fetchAndSetDocuments = async () => {
    try {
      const response = await documentService.fetchDocuments();
      if (response && response.success) {
        dispatch(setDocuments(response.data));
      }
    } catch (err) {
      console.error('Failed to fetch documents', err);
    }
  };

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
    const formData = new FormData();
    formData.append('file', file);
    formData.append('title', metadata.title || file.name);
    formData.append('category', metadata.category || 'General');
    formData.append('classification', metadata.classification || 'CONFIDENTIAL');

    const response = await documentService.uploadDocument(formData);

    if (!response?.success || !response?.data) {
      throw new Error(response?.message || 'Document upload failed');
    }

    const uploadedDoc = response.data;

    dispatch(addDocument(uploadedDoc));
    emitEvent('DOCUMENT_UPLOADED', {
      title: uploadedDoc.title,
      classification: uploadedDoc.classification,
      uploadedBy: user?.name,
    });

    return uploadedDoc;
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
    fetchAndSetDocuments,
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
