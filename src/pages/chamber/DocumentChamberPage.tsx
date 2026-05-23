import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, Trash2, Send, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { PageHeader } from '../../components/layout/PageHeader';
import { Card, CardBody, CardHeader } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Badge } from '../../components/ui/Badge';
import { DocumentPreview } from '../../components/chamber/DocumentPreview';
import { SignaturePad } from '../../components/chamber/SignaturePad';
import { ChamberDocumentStatus } from '../../types';
import {
  deleteChamberDocument,
  getChamberDocumentsForUser,
  readFileAsDataUrl,
  saveChamberDocumentSignature,
  statusBadgeVariant,
  statusLabel,
  updateChamberDocumentStatus,
  uploadChamberDocument,
} from '../../data/chamberDocuments';

export const DocumentChamberPage: React.FC = () => {
  const { user } = useAuth();
  const [, setRefresh] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [dealName, setDealName] = useState('');
  const [pendingFile, setPendingFile] = useState<File | null>(null);

  const onDrop = useCallback((accepted: File[]) => {
    if (accepted[0]) setPendingFile(accepted[0]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg'],
    },
    maxFiles: 1,
    maxSize: 2 * 1024 * 1024,
  });

  const refresh = () => setRefresh(v => v + 1);

  if (!user) return null;

  const documents = getChamberDocumentsForUser(user.id);
  const selected = documents.find(d => d.id === selectedId) ?? documents[0] ?? null;

  const handleUpload = async () => {
    if (!title.trim() || !dealName.trim() || !pendingFile) {
      toast.error('Title, deal name, and file are required');
      return;
    }
    try {
      const dataUrl = await readFileAsDataUrl(pendingFile);
      const result = uploadChamberDocument(user.id, title.trim(), dealName.trim(), pendingFile, dataUrl);
      if ('error' in result) {
        toast.error(result.error);
        return;
      }
      toast.success('Document uploaded to chamber');
      setSelectedId(result.id);
      setTitle('');
      setDealName('');
      setPendingFile(null);
      refresh();
    } catch {
      toast.error('Failed to read file');
    }
  };

  const setStatus = (id: string, status: ChamberDocumentStatus) => {
    updateChamberDocumentStatus(id, status);
    toast.success(`Status updated to ${statusLabel[status]}`);
    refresh();
  };

  const applySignature = (id: string, dataUrl: string) => {
    saveChamberDocumentSignature(id, dataUrl);
    toast.success('Document signed');
    refresh();
  };

  const removeDoc = (id: string) => {
    deleteChamberDocument(id);
    if (selectedId === id) setSelectedId(null);
    toast.success('Document removed');
    refresh();
  };

  return (
    <div className="page-content">
      <PageHeader
        title="Document Chamber"
        description="Upload deal contracts, preview documents, track review status, and apply e-signatures."
      />

      <div className="grid-sidebar-main">
        <div className="sidebar-col space-y-4">
          <Card>
            <CardHeader>
              <h2 className="text-heading-sm text-slate-900">Upload contract</h2>
            </CardHeader>
            <CardBody className="space-y-4">
              <Input label="Document title" value={title} onChange={e => setTitle(e.target.value)} fullWidth />
              <Input label="Deal / startup name" value={dealName} onChange={e => setDealName(e.target.value)} fullWidth />

              <div
                {...getRootProps()}
                className={`rounded-xl border-2 border-dashed p-6 text-center cursor-pointer transition-colors ${
                  isDragActive
                    ? 'border-primary-400 bg-primary-50'
                    : 'border-slate-300 hover:border-primary-300 hover:bg-slate-50'
                }`}
              >
                <input {...getInputProps()} />
                <Upload className="mx-auto text-slate-400 mb-2" size={28} />
                <p className="text-sm text-slate-600">
                  {pendingFile ? pendingFile.name : 'Drop PDF or image here (max 2 MB)'}
                </p>
              </div>

              <Button fullWidth leftIcon={<Upload size={18} />} onClick={handleUpload}>
                Add to chamber
              </Button>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h2 className="text-heading-sm text-slate-900">Your documents</h2>
            </CardHeader>
            <CardBody className="space-y-2 max-h-[28rem] overflow-y-auto">
              {documents.length === 0 ? (
                <p className="text-sm text-slate-500 py-4 text-center">No documents yet</p>
              ) : (
                documents.map(doc => (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => setSelectedId(doc.id)}
                    className={`w-full text-left rounded-lg border p-3 transition-colors ${
                      selected?.id === doc.id
                        ? 'border-primary-300 bg-primary-50'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <FileText size={16} className="shrink-0 text-primary-600" />
                        <span className="text-sm font-medium text-slate-900 truncate">{doc.title}</span>
                      </div>
                      <Badge variant={statusBadgeVariant[doc.status]} size="sm">
                        {statusLabel[doc.status]}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-500 mt-1 truncate">{doc.dealName}</p>
                  </button>
                ))
              )}
            </CardBody>
          </Card>
        </div>

        <div className="main-col space-y-6">
          {selected ? (
            <>
              <Card>
                <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <h2 className="text-heading-sm text-slate-900">{selected.title}</h2>
                    <p className="text-body-sm text-slate-500">{selected.dealName} · {selected.fileName}</p>
                  </div>
                  <Badge variant={statusBadgeVariant[selected.status]} size="md">
                    {statusLabel[selected.status]}
                  </Badge>
                </CardHeader>
                <CardBody className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {selected.status !== 'draft' && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setStatus(selected.id, 'draft')}
                      >
                        Mark Draft
                      </Button>
                    )}
                    {selected.status !== 'in_review' && (
                      <Button
                        variant="outline"
                        size="sm"
                        leftIcon={<Send size={16} />}
                        onClick={() => setStatus(selected.id, 'in_review')}
                      >
                        Send for review
                      </Button>
                    )}
                    {selected.status !== 'signed' && (
                      <Button
                        variant="secondary"
                        size="sm"
                        leftIcon={<CheckCircle size={16} />}
                        onClick={() => setStatus(selected.id, 'signed')}
                      >
                        Mark signed
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-error-600"
                      leftIcon={<Trash2 size={16} />}
                      onClick={() => removeDoc(selected.id)}
                    >
                      Delete
                    </Button>
                  </div>

                  <DocumentPreview document={selected} />
                </CardBody>
              </Card>

              <Card>
                <CardHeader>
                  <h2 className="text-heading-sm text-slate-900">E-signature</h2>
                </CardHeader>
                <CardBody>
                  <SignaturePad
                    disabled={selected.status === 'signed'}
                    onSave={dataUrl => applySignature(selected.id, dataUrl)}
                  />
                  {selected.status === 'signed' && (
                    <p className="mt-3 text-sm text-success-700">
                      This document has been signed and locked.
                    </p>
                  )}
                </CardBody>
              </Card>
            </>
          ) : (
            <Card>
              <CardBody className="py-16 text-center text-slate-500">
                <FileText size={48} className="mx-auto mb-4 text-slate-300" />
                <p>Select a document or upload a new contract to get started.</p>
              </CardBody>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};
