import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Copy,
  Download,
  Printer,
  RotateCcw,
  Flag,
  FileSearch,
  AlertTriangle,
  CheckCircle2,
  Globe,
  Lock,
  GitBranch,
  Database,
} from 'lucide-react';
import RiskGauge from './RiskGauge';
import EvidenceGauge from './EvidenceGauge';
import ReasonList from './ReasonList';
import Button from '../common/Button';
import Modal from '../common/Modal';
import { useToast } from '../../context/ToastContext';
import { formatDateTime, formatDuration } from '../../utils/formatDate';
import './ScanResult.css';

export default function ScanResult({ result, onScanAgain }) {
  const [showEvidenceDetails, setShowEvidenceDetails] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [consentChecked, setConsentChecked] = useState(false);
  const { showToast } = useToast();
  const navigate = useNavigate();

  if (!result) return null;

  const handleCopySummary = async () => {
    const summary = [
      `URLGuard Scan Summary`,
      `URL: ${result.submittedUrl}`,
      `Normalised Domain: ${result.normalizedDomain}`,
      `Risk Score: ${result.riskScore}/100 (${result.riskCategory})`,
      `Evidence Quality Score: ${result.evidenceScore}%`,
      `Scan Type: ${result.scanType}`,
      `Timestamp: ${formatDateTime(result.timestamp)}`,
      `Note: ${result.evidenceLimitations}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      showToast('Scan summary copied to clipboard.', 'success');
    } catch {
      showToast('Unable to copy summary automatically.', 'warning');
    }
  };

  const handleDownloadJsonReport = () => {
    const blob = new Blob([JSON.stringify(result, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `urlguard-scan-${result.normalizedDomain}.json`;
    link.click();
    URL.revokeObjectURL(url);
    showToast('Downloaded JSON scan summary (PDF export connects in Phase 2).', 'info');
  };

  const handleTransferToComplaint = (mode) => {
    if (!consentChecked) {
      showToast('Please confirm consent before transferring scan details.', 'warning');
      return;
    }
    setReportModalOpen(false);
    navigate('/report-cybercrime', {
      state: {
        prefillScan: {
          url: result.submittedUrl,
          domain: result.normalizedDomain,
          scanDate: result.timestamp,
          riskScore: result.riskScore,
          evidenceScore: result.evidenceScore,
          reasons: result.reasons.map((r) => `${r.code}: ${r.title}`),
          reportMode: mode,
        },
      },
    });
  };

  return (
    <section className="ug-card ug-scan-result" aria-label="Scan Assessment Results">
      <div className="ug-result-disclaimer" role="note">
        <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-slate-200">
          <strong>Safety Notice:</strong> A low-risk result is not a guarantee that a
          website is safe or legitimate. Unavailable evidence lowers the Evidence Quality
          Score and is never treated as benign.
        </p>
      </div>

      <div className="ug-result-header">
        <div className="min-w-0 flex-1">
          <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
            Submitted Target
          </span>
          <h2 className="text-lg sm:text-xl font-bold font-mono text-slate-100 break-all mt-1">
            {result.submittedUrl}
          </h2>
          <div className="ug-result-meta">
            <span>
              Domain: <strong className="text-slate-200 font-mono">{result.normalizedDomain}</strong>
            </span>
            <span>
              Scan Type: <strong className="text-[#00D4FF]">{result.scanType}</strong>
            </span>
            <span>
              Duration: <strong className="font-mono">{formatDuration(result.durationMs)}</strong>
            </span>
            <span>
              Timestamp: <strong>{formatDateTime(result.timestamp)}</strong>
            </span>
          </div>
        </div>

        <div className="ug-result-actions ug-no-print">
          <Button type="button" variant="secondary" size="sm" onClick={handleDownloadJsonReport}>
            <Download className="w-4 h-4" />
            Download JSON
          </Button>
          <Button type="button" variant="secondary" size="sm" onClick={() => window.print()}>
            <Printer className="w-4 h-4" />
            Print / PDF
          </Button>
          <Button type="button" variant="secondary" size="sm" onClick={handleCopySummary}>
            <Copy className="w-4 h-4" />
            Copy Summary
          </Button>
          <Button type="button" variant="secondary" size="sm" onClick={onScanAgain}>
            <RotateCcw className="w-4 h-4" />
            Scan Again
          </Button>
          <Button
            type="button"
            variant="danger"
            size="sm"
            onClick={() => {
              setConsentChecked(false);
              setReportModalOpen(true);
            }}
          >
            <Flag className="w-4 h-4" />
            Report This URL
          </Button>
        </div>
      </div>

      <div className="ug-gauge-grid">
        <RiskGauge score={result.riskScore} classification={result.riskCategory} />
        <EvidenceGauge score={result.evidenceScore} />

        <div className="ug-limitations-box">
          <h3 className="text-sm font-semibold text-slate-100 mb-2">
            Evidence Limitations &amp; Dimensions
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-3">
            {result.evidenceLimitations}
          </p>
          <div className="ug-ev-dims mb-3">
            {[
              { label: 'Availability', pct: result.evidenceDimensions?.availability ?? 0 },
              { label: 'Reliability', pct: result.evidenceDimensions?.reliability ?? 0 },
              { label: 'Freshness', pct: result.evidenceDimensions?.freshness ?? 0 },
              { label: 'Coverage', pct: result.evidenceDimensions?.coverage ?? result.evidenceScore },
            ].map((dim) => (
              <div key={dim.label} className="text-[11px] font-mono">
                <div className="flex justify-between text-slate-400 mb-0.5">
                  <span>{dim.label}</span>
                  <span>{dim.pct}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-[#050914] border border-[#243247] overflow-hidden">
                  <div
                    className="h-full bg-[#00D4FF]"
                    style={{ width: `${dim.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs font-mono text-amber-300">
            Safety Note: Low risk does not certify legitimacy. Insufficient evidence triggers
            a cautious notice rather than a forced verdict.
          </p>
        </div>
      </div>

      <div className="ug-result-sections">
        <div className="ug-subpanel">
          <h3 className="text-base font-semibold mb-3">Detection Reasons &amp; Codes</h3>
          <ReasonList reasons={result.reasons} />
        </div>

        <div className="ug-subpanel">
          <h3 className="text-base font-semibold mb-3">Observed Lexical Indicators</h3>
          <div className="ug-indicator-grid">
            <div className="ug-indicator-kv">
              <span>URL Length</span>
              <strong className="font-mono">{result.indicators?.urlLength ?? '—'}</strong>
            </div>
            <div className="ug-indicator-kv">
              <span>Domain Length</span>
              <strong className="font-mono">{result.indicators?.domainLength ?? '—'}</strong>
            </div>
            <div className="ug-indicator-kv">
              <span>Subdomains</span>
              <strong className="font-mono">{result.indicators?.subdomainCount ?? '—'}</strong>
            </div>
            <div className="ug-indicator-kv">
              <span>HTTPS Scheme</span>
              <strong className="font-mono">
                {result.indicators?.usesHttps ? 'Yes' : 'No'}
              </strong>
            </div>
            <div className="ug-indicator-kv">
              <span>Literal IP Host</span>
              <strong className="font-mono">
                {result.indicators?.usesIpAddress ? 'Yes' : 'No'}
              </strong>
            </div>
            <div className="ug-indicator-kv">
              <span>URL Encoding</span>
              <strong className="font-mono">
                {result.indicators?.hasEncodedChars ? 'Detected' : 'None'}
              </strong>
            </div>
          </div>

          <h4 className="text-sm font-semibold mt-5 mb-2 text-slate-200">
            Missing Evidence Sources
          </h4>
          <ul className="space-y-1.5 text-xs text-slate-400">
            {(result.missingEvidence || []).map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#243247]">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => setShowEvidenceDetails((prev) => !prev)}
        >
          <FileSearch className="w-4 h-4 text-[#00D4FF]" />
          {showEvidenceDetails ? 'Hide Detailed Evidence Panels' : 'View Detailed Evidence'}
        </Button>

        <span className="text-xs text-slate-400">
          Recommended actions are listed below.
        </span>
      </div>

      {showEvidenceDetails && (
        <div className="ug-evidence-panels">
          <div className="ug-ev-panel">
            <div className="flex items-center gap-2 text-sm font-semibold mb-1.5">
              <Globe className="w-4 h-4 text-[#00D4FF]" />
              DNS Information
            </div>
            {result.dnsInfo?.available ? (
              <div className="text-xs font-mono text-slate-300 space-y-1">
                <p>A: {(result.dnsInfo.a_records || []).join(', ') || 'None'}</p>
                <p>MX: {(result.dnsInfo.mx_records || []).join(', ') || 'None'}</p>
                <p>NS: {(result.dnsInfo.ns_records || []).join(', ') || 'None'}</p>
              </div>
            ) : (
              <p className="text-xs text-slate-400">
                {result.dnsInfo?.error || 'DNS records not collected for this scan mode.'}
              </p>
            )}
          </div>
          <div className="ug-ev-panel">
            <div className="flex items-center gap-2 text-sm font-semibold mb-1.5">
              <Lock className="w-4 h-4 text-[#00D4FF]" />
              TLS Certificate Details
            </div>
            {result.tlsInfo?.available ? (
              <div className="text-xs font-mono text-slate-300 space-y-1">
                <p>Chain Valid: {result.tlsInfo.valid_chain ? 'Yes' : 'No'}</p>
                <p>Issuer: {result.tlsInfo.issuer || 'Unknown'}</p>
                <p>Days Remaining: {result.tlsInfo.days_remaining ?? 'Unknown'}</p>
                <p>Protocol: {result.tlsInfo.protocol || 'Unknown'}</p>
              </div>
            ) : (
              <p className="text-xs text-slate-400">
                {result.tlsInfo?.error || 'TLS details not collected for this scan mode.'}
              </p>
            )}
          </div>
          <div className="ug-ev-panel">
            <div className="flex items-center gap-2 text-sm font-semibold mb-1.5">
              <GitBranch className="w-4 h-4 text-[#00D4FF]" />
              Redirect Behaviour
            </div>
            {result.redirectInfo ? (
              <div className="text-xs font-mono text-slate-300 space-y-1">
                <p>Status: {result.redirectInfo.statusCode}</p>
                <p>Hops: {result.redirectInfo.redirectCount}</p>
                <p>Cross-Domain: {result.redirectInfo.crossDomainRedirect ? 'Yes' : 'No'}</p>
                <p>Final Domain: {result.redirectInfo.finalDomain}</p>
              </div>
            ) : (
              <p className="text-xs text-slate-400">
                Redirect trace not collected for this scan mode.
              </p>
            )}
          </div>
          <div className="ug-ev-panel">
            <div className="flex items-center gap-2 text-sm font-semibold mb-1.5">
              <Database className="w-4 h-4 text-[#00D4FF]" />
              Static HTML Inspection
            </div>
            {result.htmlInfo?.available ? (
              <div className="text-xs font-mono text-slate-300 space-y-1">
                <p>Title: {result.htmlInfo.title || 'None'}</p>
                <p>Forms: {result.htmlInfo.form_count} (Password: {result.htmlInfo.has_password_field ? 'Yes' : 'No'})</p>
                <p>External Form Action: {result.htmlInfo.external_form_action ? 'Yes' : 'No'}</p>
                <p>External Scripts: {result.htmlInfo.external_script_count}</p>
              </div>
            ) : (
              <p className="text-xs text-slate-400">
                Static HTML features not collected for this scan mode.
              </p>
            )}
          </div>
        </div>
      )}

      <div className="ug-recommendations">
        <h3 className="text-sm font-semibold text-slate-100 mb-2">
          Security Recommendations
        </h3>
        <ul className="space-y-1.5">
          {(result.recommendations || []).map((rec) => (
            <li key={rec} className="flex items-start gap-2 text-xs sm:text-sm text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{rec}</span>
            </li>
          ))}
        </ul>
      </div>

      <Modal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        title="Transfer Scan Details to Cybercrime Assistant"
        footer={
          <>
            <Button type="button" variant="ghost" onClick={() => setReportModalOpen(false)}>
              Cancel
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => handleTransferToComplaint('suspicious-url-only')}
            >
              Report Suspicious URL Only
            </Button>
            <Button
              type="button"
              variant="primary"
              onClick={() => handleTransferToComplaint('personal-incident')}
            >
              File Incident Complaint
            </Button>
          </>
        }
      >
        <div className="space-y-3 text-sm text-slate-300">
          <p>
            You are about to pre-fill the Cybercrime Reporting Assistant with this scan&apos;s
            URL (<span className="font-mono text-[#00D4FF] break-all">{result.submittedUrl}</span>),
            timestamp, risk score, evidence score, and detection reasons.
          </p>
          <div className="p-3 rounded-lg border border-amber-500/35 bg-amber-500/10 text-xs text-amber-200">
            <strong>Important Notice:</strong> An automated machine learning prediction or
            heuristic risk score alone does not establish that a crime has occurred. Describe
            only factual events you personally observed or experienced.
          </div>
          <label className="flex items-start gap-2.5 pt-2 cursor-pointer">
            <input
              type="checkbox"
              checked={consentChecked}
              onChange={(e) => setConsentChecked(e.target.checked)}
              className="mt-1 accent-[#00D4FF]"
            />
            <span className="text-xs text-slate-200">
              I consent to transferring these scan details into the complaint draft form and
              understand URLGuard is an independent assistance tool.
            </span>
          </label>
        </div>
      </Modal>
    </section>
  );
}
