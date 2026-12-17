import { useState } from 'react';
import { ClipboardPaste, Search, X, Shield, SlidersHorizontal, AlertCircle } from 'lucide-react';
import Button from '../common/Button';
import { validateAndNormalizeUrl } from '../../utils/urlValidator';
import './ScanForm.css';

const SAMPLE_TEST_URLS = [
  { label: 'Clean Domain', url: 'https://docs.python.org/3/' },
  { label: 'Suspicious Domain', url: 'http://paypal-secure-login-verify-12345.tk/login' },
  { label: 'Literal IP URL', url: 'http://198.51.100.24/kyc-update' },
];

export default function ScanForm({
  initialUrl = '',
  scanMode,
  onScanModeChange,
  onSubmit,
  isScanning,
}) {
  const [urlInput, setUrlInput] = useState(initialUrl);
  const [validationError, setValidationError] = useState('');

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setUrlInput(text.trim());
        setValidationError('');
      }
    } catch {
      setValidationError('Clipboard access was denied. Please paste the URL manually.');
    }
  };

  const handleClear = () => {
    setUrlInput('');
    setValidationError('');
  };

  const handleFormSubmit = (event) => {
    event.preventDefault();
    const check = validateAndNormalizeUrl(urlInput);
    if (!check.valid) {
      setValidationError(check.error);
      return;
    }
    setValidationError('');
    onSubmit(check.normalizedUrl);
  };

  return (
    <form onSubmit={handleFormSubmit} className="ug-card ug-scan-form" noValidate>
      <div className="ug-scan-mode-row">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-400">
          <SlidersHorizontal className="w-4 h-4 text-[#00D4FF]" />
          <span>Scanning Mode</span>
        </div>

        <div className="ug-mode-toggle" role="radiogroup" aria-label="Scanning Mode">
          <button
            type="button"
            role="radio"
            aria-checked={scanMode === 'basic'}
            onClick={() => onScanModeChange('basic')}
            disabled={isScanning}
            className={`ug-mode-btn ${scanMode === 'basic' ? 'ug-mode-btn--active' : ''}`}
          >
            Basic (Stage 1 URL)
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={scanMode === 'adaptive'}
            onClick={() => onScanModeChange('adaptive')}
            disabled={isScanning}
            className={`ug-mode-btn ${scanMode === 'adaptive' ? 'ug-mode-btn--active' : ''}`}
          >
            Adaptive (Stage 1 + Deep Scan)
          </button>
        </div>
      </div>

      <label htmlFor="ug-url-input" className="sr-only">
        Suspicious URL to inspect
      </label>

      <div className="ug-scan-input-wrap">
        <Shield className="w-5 h-5 text-[#00D4FF] shrink-0" aria-hidden="true" />
        <input
          id="ug-url-input"
          type="url"
          value={urlInput}
          onChange={(e) => {
            setUrlInput(e.target.value);
            if (validationError) setValidationError('');
          }}
          placeholder="Paste or type a URL to inspect (e.g. https://example.com/verify-account)"
          className="ug-scan-input"
          autoComplete="off"
          spellCheck="false"
          disabled={isScanning}
        />

        {urlInput && !isScanning && (
          <button
            type="button"
            onClick={handleClear}
            className="ug-scan-icon-btn"
            aria-label="Clear URL input"
            title="Clear input"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={handlePaste}
          disabled={isScanning}
          className="ug-scan-paste-btn"
          title="Paste URL from clipboard"
        >
          <ClipboardPaste className="w-4 h-4" />
          <span className="hidden sm:inline">Paste</span>
        </button>
      </div>

      {validationError && (
        <div className="ug-scan-error" role="alert">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{validationError}</span>
        </div>
      )}

      <div className="ug-sample-row">
        <span className="text-[11px] font-mono uppercase tracking-wider text-slate-400">
          Test Examples:
        </span>
        {SAMPLE_TEST_URLS.map((sample) => (
          <button
            key={sample.url}
            type="button"
            disabled={isScanning}
            onClick={() => {
              setUrlInput(sample.url);
              setValidationError('');
            }}
            className="ug-sample-chip"
          >
            {sample.label}
          </button>
        ))}
      </div>

      <div className="ug-scan-form-footer">
        <p className="text-xs text-slate-400">
          URLGuard never visits submitted URLs from your browser.{' '}
          {scanMode === 'adaptive'
            ? 'Adaptive mode escalates to deep evidence checks only within uncertainty thresholds.'
            : 'Basic mode evaluates Stage 1 URL-lexical features only.'}
        </p>

        <Button type="submit" variant="primary" size="lg" disabled={isScanning}>
          <Search className="w-4 h-4" />
          {isScanning ? 'Analysing URL...' : 'Scan URL'}
        </Button>
      </div>
    </form>
  );
}
