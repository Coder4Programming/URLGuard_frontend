const ALLOWED_EVIDENCE_TYPES = [
  'image/png',
  'image/jpeg',
  'image/webp',
  'application/pdf',
  'text/plain',
  'text/csv',
];

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB client limit

/**
 * Validates an uploaded evidence file before local hashing.
 */
export function validateEvidenceFile(file) {
  if (!file) {
    return { valid: false, error: 'No file selected.' };
  }

  if (!ALLOWED_EVIDENCE_TYPES.includes(file.type)) {
    return {
      valid: false,
      error: 'Unsupported file format. Allowed: PNG, JPG, WEBP, PDF, TXT, CSV.',
    };
  }

  if (file.size > MAX_FILE_SIZE_BYTES) {
    return {
      valid: false,
      error: 'File exceeds the 10 MB per-file limit.',
    };
  }

  return { valid: true };
}

/**
 * Computes a SHA-256 hex digest locally in the browser using Web Crypto API.
 */
export async function computeFileSha256(file) {
  if (typeof window === 'undefined' || !window.crypto?.subtle) {
    throw new Error('Web Crypto API is unavailable in this browser.');
  }
  const arrayBuffer = await file.arrayBuffer();
  const hashBuffer = await window.crypto.subtle.digest('SHA-256', arrayBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

/**
 * Formats byte sizes for human-readable evidence metadata.
 */
export function formatFileSize(bytes) {
  if (!bytes || bytes === 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / 1024 ** idx).toFixed(idx === 0 ? 0 : 1)} ${units[idx]}`;
}
