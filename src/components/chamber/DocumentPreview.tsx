import React from 'react';
import { FileText, Image as ImageIcon } from 'lucide-react';
import { ChamberDocument } from '../../types';

interface DocumentPreviewProps {
  document: ChamberDocument;
}

export const DocumentPreview: React.FC<DocumentPreviewProps> = ({ document }) => {
  const { fileDataUrl, fileName, fileType, signatureDataUrl } = document;

  if (!fileDataUrl) {
    return (
      <div className="flex h-96 flex-col items-center justify-center rounded-xl bg-slate-50 border border-slate-200 text-slate-500">
        <FileText size={48} className="mb-3 text-slate-400" />
        <p className="text-sm font-medium">{fileName}</p>
        <p className="text-xs mt-1">Upload a file to preview it here</p>
      </div>
    );
  }

  const isPdf = fileType.includes('pdf') || fileName.toLowerCase().endsWith('.pdf');
  const isImage = fileType.startsWith('image/');

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50 min-h-[24rem]">
        {isPdf ? (
          <iframe
            title={fileName}
            src={fileDataUrl}
            className="h-[28rem] w-full"
          />
        ) : isImage ? (
          <div className="flex items-center justify-center p-4 min-h-[24rem]">
            <img src={fileDataUrl} alt={fileName} className="max-h-[26rem] max-w-full object-contain" />
          </div>
        ) : (
          <div className="flex h-96 flex-col items-center justify-center text-slate-500">
            <FileText size={40} />
            <p className="mt-2 text-sm">Preview not available for this file type</p>
            <a
              href={fileDataUrl}
              download={fileName}
              className="mt-2 text-sm text-primary-600 hover:underline"
            >
              Download {fileName}
            </a>
          </div>
        )}
      </div>

      {signatureDataUrl && (
        <div className="rounded-lg border border-success-200 bg-success-50 p-4">
          <div className="flex items-center gap-2 mb-2">
            <ImageIcon size={16} className="text-success-700" />
            <span className="text-sm font-semibold text-success-800">Applied signature</span>
          </div>
          <img src={signatureDataUrl} alt="Signature" className="h-16 object-contain bg-white rounded border border-success-200 px-2" />
        </div>
      )}
    </div>
  );
};
