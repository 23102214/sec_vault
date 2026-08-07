import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  documents: [], // Zero dummy data; populated dynamically as user uploads documents
  trash: [],
  accessRequests: [],
  favorites: [],
  selectedDocument: null,
  filters: {
    search: '',
    classification: 'ALL',
    format: 'ALL',
    status: 'ALL',
    sortBy: 'newest',
  },
  uploadProgress: null,
  loading: false,
  error: null,
};

const documentSlice = createSlice({
  name: 'documents',
  initialState,
  reducers: {
    setDocuments: (state, action) => {
      state.documents = action.payload;
    },
    addDocument: (state, action) => {
      // Unshift new uploaded document to top
      state.documents.unshift(action.payload);
    },
    updateDocument: (state, action) => {
      const index = state.documents.findIndex((d) => d.id === action.payload.id);
      if (index !== -1) {
        state.documents[index] = { ...state.documents[index], ...action.payload };
      }
    },
    deleteDocument: (state, action) => {
      const docId = action.payload;
      const docIndex = state.documents.findIndex((d) => d.id === docId);
      if (docIndex !== -1) {
        const [removed] = state.documents.splice(docIndex, 1);
        removed.deletedAt = new Date().toISOString();
        state.trash.unshift(removed);
      }
    },
    permanentDelete: (state, action) => {
      state.trash = state.trash.filter((d) => d.id !== action.payload);
    },
    restoreFromTrash: (state, action) => {
      const docId = action.payload;
      const trashIndex = state.trash.findIndex((d) => d.id === docId);
      if (trashIndex !== -1) {
        const [restored] = state.trash.splice(trashIndex, 1);
        delete restored.deletedAt;
        state.documents.unshift(restored);
      }
    },
    toggleFavorite: (state, action) => {
      const docId = action.payload;
      if (state.favorites.includes(docId)) {
        state.favorites = state.favorites.filter((id) => id !== docId);
      } else {
        state.favorites.push(docId);
      }
    },
    addAccessRequest: (state, action) => {
      state.accessRequests.unshift({
        id: 'req-' + Date.now(),
        documentId: action.payload.documentId,
        documentTitle: action.payload.documentTitle,
        requestedBy: action.payload.requestedBy,
        userEmail: action.payload.userEmail,
        reason: action.payload.reason,
        status: 'PENDING',
        requestedAt: new Date().toISOString(),
      });
    },
    approveAccessRequest: (state, action) => {
      const req = state.accessRequests.find((r) => r.id === action.payload);
      if (req) {
        req.status = 'APPROVED';
        req.approvedAt = new Date().toISOString();
      }
    },
    rejectAccessRequest: (state, action) => {
      const req = state.accessRequests.find((r) => r.id === action.payload);
      if (req) {
        req.status = 'REJECTED';
        req.rejectedAt = new Date().toISOString();
      }
    },
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setSelectedDocument: (state, action) => {
      state.selectedDocument = action.payload;
    },
    setUploadProgress: (state, action) => {
      state.uploadProgress = action.payload;
    },
  },
});

export const {
  setDocuments,
  addDocument,
  updateDocument,
  deleteDocument,
  permanentDelete,
  restoreFromTrash,
  toggleFavorite,
  addAccessRequest,
  approveAccessRequest,
  rejectAccessRequest,
  setFilters,
  setSelectedDocument,
  setUploadProgress,
} = documentSlice.actions;

export default documentSlice.reducer;
