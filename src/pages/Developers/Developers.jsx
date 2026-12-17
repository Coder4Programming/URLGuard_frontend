import { useState } from 'react';
import { Code2, KeyRound, ShieldCheck } from 'lucide-react';
import BackendNoticeBanner from '../../components/common/BackendNoticeBanner';
import Button from '../../components/common/Button';
import { useToast } from '../../context/ToastContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './Developers.css';

export default function Developers() {
  useDocumentTitle('API Documentation', 'URLGuard Developer REST API reference and key management.');
  const [keyLabel, setKeyLabel] = useState('');
  const { showToast } = useToast();

  const handlePreviewKeyGen = (e) => {
    e.preventDefault();
    showToast('API key generation and hashed secret storage connect in Phase 7.', 'info');
  };

  return (
    <div className="ug-container ug-developers-page space-y-6">
      <header>
        <span className="ug-badge mb-3">
          <Code2 className="w-3.5 h-3.5" />
          Developer Platform
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold">URLGuard REST API Documentation</h1>
        <p className="text-slate-400 mt-2 max-w-2xl text-sm sm:text-base">
          Programmatically submit URLs for adaptive phishing evaluation, inspect evidence
          quality scores, and retrieve explainable reason codes.
        </p>
      </header>

      <BackendNoticeBanner
        title="API Key Provisioning & Live Endpoints Connect in Phase 2 & Phase 7"
        description="Response payloads shown below are clearly labeled illustrative examples matching the planned JSON contract."
        phaseHint="Key Endpoints: POST /api/keys, GET /api/keys, DELETE /api/keys/:id"
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2 space-y-5">
          <div className="ug-card p-6 space-y-3">
            <h2 className="text-xl font-bold">Authentication &amp; Rate Limits</h2>
            <p className="text-sm text-slate-300">
              Authenticate requests using an <code className="text-[#00D4FF]">x-api-key</code>{' '}
              header or Bearer JWT session. Secret API keys are hashed server-side and shown
              once at creation time.
            </p>
            <div className="ug-code-block">
              <code>Authorization: Bearer &lt;YOUR_JWT_OR_API_TOKEN&gt;</code>
            </div>
          </div>

          <div className="ug-card p-6 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="text-xl font-bold">POST /api/scans</h2>
              <span className="text-xs font-mono px-2.5 py-1 rounded bg-cyan-500/15 text-[#00D4FF]">
                Illustrative Example
              </span>
            </div>

            <div>
              <p className="text-xs font-mono uppercase text-slate-400 mb-1.5">
                Example Request Body
              </p>
              <pre className="ug-code-block">{`{
  "url": "https://example.com/login-verify",
  "mode": "adaptive"
}`}</pre>
            </div>

            <div>
              <p className="text-xs font-mono uppercase text-slate-400 mb-1.5">
                Example Response (Illustrative Schema Only — Not Live Telemetry)
              </p>
              <pre className="ug-code-block">{`{
  "success": true,
  "data": {
    "id": "example-scan-id",
    "normalizedDomain": "example.com",
    "riskScore": 42,
    "evidenceScore": 78,
    "riskCategory": "Medium Risk",
    "scanType": "adaptive",
    "reasons": [
      {
        "code": "SUSPICIOUS_DOMAIN",
        "detail": "Credential keyword observed in URL path."
      }
    ],
    "missingEvidence": []
  }
}`}</pre>
            </div>
          </div>

          <div className="ug-card p-6">
            <h2 className="text-xl font-bold mb-3">Standard Error Codes</h2>
            <ul className="space-y-2 text-sm text-slate-300 font-mono">
              <li>400 BAD_REQUEST — Invalid URL format or blocked private/SSRF target</li>
              <li>401 UNAUTHORIZED — Missing or invalid API key / JWT</li>
              <li>429 RATE_LIMITED — Plan quota or burst threshold exceeded</li>
              <li>503 ML_UNAVAILABLE — Prediction engine unavailable</li>
            </ul>
          </div>
        </section>

        <aside className="space-y-5">
          <div className="ug-card p-5">
            <div className="flex items-center gap-2 mb-3">
              <KeyRound className="w-4 h-4 text-[#00D4FF]" />
              <h2 className="text-base font-semibold">API Key Manager</h2>
            </div>

            <form onSubmit={handlePreviewKeyGen} className="space-y-3">
              <div>
                <label htmlFor="api-key-label" className="ug-label">
                  Key Label
                </label>
                <input
                  id="api-key-label"
                  type="text"
                  className="ug-input"
                  value={keyLabel}
                  onChange={(e) => setKeyLabel(e.target.value)}
                  placeholder="e.g. SOC Integration Key"
                />
              </div>
              <Button type="submit" variant="primary" size="sm" className="w-full">
                Generate Key (Phase 7)
              </Button>
            </form>

            <div className="mt-4 pt-4 border-t border-[#243247] text-xs text-slate-400">
              <p className="flex items-center gap-1.5 text-slate-300 font-medium mb-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Active Keys &amp; Revocation
              </p>
              <p>No active keys provisioned in Phase 1. Usage statistics &amp; revocation appear here after Phase 7 setup.</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
