import { ChamberDocument, ChamberDocumentStatus } from '../types';

const STORAGE_KEY = 'business_nexus_chamber_documents';
const MAX_FILE_BYTES = 2 * 1024 * 1024;

const defaultDocuments: ChamberDocument[] = [
  {
    id: 'doc1',
    title: 'Series A Term Sheet',
    dealName: 'TechWave AI',
    ownerId: 'e1',
    status: 'in_review',
    fileName: 'term-sheet-techwave.pdf',
    fileType: 'application/pdf',
    fileDataUrl: '',
    createdAt: '2026-05-10T10:00:00Z',
    updatedAt: '2026-05-18T14:30:00Z',
  },
  {
    id: 'doc2',
    title: 'Investment Agreement',
    dealName: 'GreenLife Solutions',
    ownerId: 'i1',
    status: 'draft',
    fileName: 'investment-agreement-draft.pdf',
    fileType: 'application/pdf',
    fileDataUrl: '',
    createdAt: '2026-05-12T09:00:00Z',
    updatedAt: '2026-05-12T09:00:00Z',
  },
  {
    id: 'doc3',
    title: 'SAFE Contract',
    dealName: 'HealthPulse',
    ownerId: 'e3',
    status: 'signed',
    fileName: 'safe-healthpulse.pdf',
    fileType: 'application/pdf',
    fileDataUrl: '',
    signatureDataUrl: '',
    createdAt: '2026-05-01T08:00:00Z',
    updatedAt: '2026-05-05T16:00:00Z',
  },
];

export const chamberDocuments: ChamberDocument[] = [...defaultDocuments];

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chamberDocuments));
  } catch {
    // ignore quota errors
  }
}

function hydrate() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as ChamberDocument[];
    if (parsed.length) {
      chamberDocuments.splice(0, chamberDocuments.length, ...parsed);
    }
  } catch {
    // use defaults
  }
}

hydrate();

export const getChamberDocumentsForUser = (userId: string): ChamberDocument[] => {
  return chamberDocuments
    .filter(doc => doc.ownerId === userId)
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
};

export const getChamberDocumentById = (id: string): ChamberDocument | undefined => {
  return chamberDocuments.find(doc => doc.id === id);
};

export const uploadChamberDocument = (
  ownerId: string,
  title: string,
  dealName: string,
  file: File,
  fileDataUrl: string,
): ChamberDocument | { error: string } => {
  if (file.size > MAX_FILE_BYTES) {
    return { error: 'File must be under 2 MB for this demo.' };
  }

  const allowed = [
    'application/pdf',
    'image/png',
    'image/jpeg',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ];
  if (!allowed.includes(file.type) && !file.name.match(/\.(pdf|png|jpe?g|docx?)$/i)) {
    return { error: 'Supported formats: PDF, PNG, JPG, DOC, DOCX' };
  }

  const doc: ChamberDocument = {
    id: `doc${Date.now()}`,
    title,
    dealName,
    ownerId,
    status: 'draft',
    fileName: file.name,
    fileType: file.type || 'application/octet-stream',
    fileDataUrl,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  chamberDocuments.unshift(doc);
  persist();
  return doc;
};

export const updateChamberDocumentStatus = (
  id: string,
  status: ChamberDocumentStatus,
): ChamberDocument | null => {
  const index = chamberDocuments.findIndex(doc => doc.id === id);
  if (index === -1) return null;

  chamberDocuments[index] = {
    ...chamberDocuments[index],
    status,
    updatedAt: new Date().toISOString(),
  };
  persist();
  return chamberDocuments[index];
};

export const saveChamberDocumentSignature = (
  id: string,
  signatureDataUrl: string,
): ChamberDocument | null => {
  const index = chamberDocuments.findIndex(doc => doc.id === id);
  if (index === -1) return null;

  chamberDocuments[index] = {
    ...chamberDocuments[index],
    signatureDataUrl,
    status: 'signed',
    updatedAt: new Date().toISOString(),
  };
  persist();
  return chamberDocuments[index];
};

export const deleteChamberDocument = (id: string): boolean => {
  const index = chamberDocuments.findIndex(doc => doc.id === id);
  if (index === -1) return false;
  chamberDocuments.splice(index, 1);
  persist();
  return true;
};

export const readFileAsDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });

export const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export const statusLabel: Record<ChamberDocumentStatus, string> = {
  draft: 'Draft',
  in_review: 'In Review',
  signed: 'Signed',
};

export const statusBadgeVariant: Record<
  ChamberDocumentStatus,
  'gray' | 'warning' | 'success'
> = {
  draft: 'gray',
  in_review: 'warning',
  signed: 'success',
};
