import { useState } from 'react';
import { Upload, Trash2, ShieldAlert, Hash, ExternalLink } from 'lucide-react';
import {
  computeFileSha256,
  formatFileSize,
  validateEvidenceFile,
} from '../../utils/evidenceHash';
import { useToast } from '../../context/ToastContext';
import './EvidenceUploader.css';

const EVIDENCE_TYPES = [
  'Screenshot',
  'Transaction Receipt',
  'Bank Statement',
  'Chat Record',
  'Email Header / Copy',
  'Suspicious URL Log',
  'Other Supporting Document',
];

export default function EvidenceUploader({ items = [], onChange }) {
  const [selectedType, setSelectedType] = useState(EVIDENCE_TYPES[0]);
  const [hashing, setHashing] = useState(false);
  const { showToast } = useToast();

  const handleFileChange = async (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    setHashing(true);
    try {
      const added = [];
      for (const file of files) {
        const check = validateEvidenceFile(file);
        if (!check.valid) {
          showToast(`${file.name}: ${check.error}`, 'error');
          continue;
        }
        const sha256 = await computeFileSha256(file);
        added.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          fileName: file.name,
          fileSize: file.size,
          mimeType: file.type,
          evidenceType: selectedType,
          sha256,
          addedAt: new Date().toISOString(),
          storageMode: 'Local Browser Hash (Phase 1)',
        });
      }

      if (added.length > 0) {
        onChange([...items, ...added]);
        showToast(
          `Computed SHA-256 integrity hash locally for ${added.length} file(s).`,
          'success'
        );
      }
    } catch (err) {
      showToast(err.message || 'Unable to hash selected file.', 'error');
    } finally {
      setHashing(false);
      event.target.value = '';
    }
  };

  const handleRemove = (id) => {
    onChange(items.filter((item) => item.id !== id));
  };

  return (
    <div>
      <div className="mb-4">
        <h2 className="text-xl font-bold">Step 6: Local Evidence Preparation &amp; SHA-256 Index</h2>
        <p className="text-sm text-slate-400 mt-1">
          Files are hashed locally in your browser via Web Crypto API without modifying the
          original file. Keep original files intact for official submission.
        </p>
      </div>

      <div className="ug-evidence-safety" role="alert">
        <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-slate-200 space-y-1">
          <p>
            <strong>Prohibited Content Policy:</strong> Do NOT upload illegal material, CSAM,
            or non-consensual intimate/sexual imagery to URLGuard. Report such offenses
            directly on{' '}
            <a
              href="https://cybercrime.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00D4FF] underline inline-flex items-center gap-1"
            >
              cybercrime.gov.in
              <ExternalLink className="w-3 h-3" />
            </a>
            .
          </p>
        </div>
      </div>

      <div className="ug-evidence-controls">
        <div>
          <label htmlFor="ev-type" className="ug-label">
            Evidence Category
          </label>
          <select
            id="ev-type"
            className="ug-input"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            {EVIDENCE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <label className="ug-upload-dropzone">
          <Upload className="w-5 h-5 text-[#00D4FF]" />
          <div>
            <p className="text-sm font-medium text-slate-100">
              {hashing ? 'Computing SHA-256 digest...' : 'Select Evidence Files (Local Hash)'}
            </p>
            <p className="text-xs text-slate-400">
              PNG, JPG, WEBP, PDF, TXT, CSV up to 10 MB
            </p>
          </div>
          <input
            type="file"
            multiple
            accept=".png,.jpg,.jpeg,.webp,.pdf,.txt,.csv"
            onChange={handleFileChange}
            disabled={hashing}
            className="sr-only"
          />
        </label>
      </div>

      {items.length === 0 ? (
        <div className="ug-evidence-empty">
          No evidence items indexed yet. Add screenshots, transaction receipts, or chat
          exports to build your SHA-256 evidence index.
        </div>
      ) : (
        <ul className="ug-evidence-list">
          {items.map((item) => (
            <li key={item.id} className="ug-evidence-item">
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-slate-100 truncate">
                    {item.fileName}
                  </span>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-[#00D4FF] border border-cyan-500/30">
                    {item.evidenceType}
                  </span>
                  <span className="text-xs text-slate-400">{formatFileSize(item.fileSize)}</span>
                </div>
                <p className="text-xs font-mono text-slate-400 mt-1.5 break-all flex items-center gap-1.5">
                  <Hash className="w-3.5 h-3.5 text-[#6366F1] shrink-0" />
                  SHA-256: {item.sha256}
                </p>
              </div>

              <button
                type="button"
                onClick={() => handleRemove(item.id)}
                className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                aria-label={`Remove ${item.fileName}`}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
