export const CLASSIFICATIONS = {
  TOP_SECRET: {
    id: 'TOP_SECRET',
    label: 'Top Secret',
    color: 'bg-red-500/10 text-red-500 border-red-500/30',
    description: 'Requires multi-party authorization and dual-key AES-256-GCM encryption.',
  },
  CONFIDENTIAL: {
    id: 'CONFIDENTIAL',
    label: 'Confidential',
    color: 'bg-amber-500/10 text-amber-500 border-amber-500/30',
    description: 'Restricted internal operational and executive strategic data.',
  },
  RESTRICTED: {
    id: 'RESTRICTED',
    label: 'Restricted',
    color: 'bg-blue-500/10 text-blue-500 border-blue-500/30',
    description: 'Department level documents accessible by assigned team members.',
  },
  PUBLIC: {
    id: 'PUBLIC',
    label: 'Public / Internal',
    color: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30',
    description: 'General company communication and public compliance disclosures.',
  },
};

export const ENCRYPTION_ALGORITHMS = {
  AES_256_GCM: 'AES-256-GCM',
  CHACHA20_POLY1305: 'ChaCha20-Poly1305',
  RSA_4096: 'RSA-4096 Hybrid',
};

export const SUPPORTED_FILE_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  'text/plain',
  'text/csv',
  'image/png',
  'image/jpeg',
  'application/json',
];
