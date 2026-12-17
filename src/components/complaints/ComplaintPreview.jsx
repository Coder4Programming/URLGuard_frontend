import { Download, ExternalLink, PhoneCall, Copy, Printer, ShieldAlert, CheckSquare } from 'lucide-react';
import Button from '../common/Button';
import { useToast } from '../../context/ToastContext';
import './ComplaintPreview.css';

export default function ComplaintPreview({ formData, draft }) {
  const { showToast } = useToast();

  const handleCopyPortalSummary = async () => {
    try {
      await navigator.clipboard.writeText(draft.portalSummary || formData.incident.description);
      showToast('Copy-ready incident description copied to clipboard.', 'success');
    } catch {
      showToast('Could not access clipboard.', 'warning');
    }
  };

  const handleDownloadTextDraft = () => {
    const content = [
      '============================================================',
      'URLGUARD USER-PREPARED CYBERCRIME COMPLAINT DRAFT',
      'NOT AN OFFICIAL FIR OR POLICE ACKNOWLEDGEMENT',
      '============================================================',
      '',
      `Title: ${draft.title || 'Cybercrime Complaint Draft'}`,
      `Category: ${formData.category?.label || 'Not selected'}`,
      `Official Portal Section: ${formData.category?.portalSection || 'N/A'}`,
      '',
      '--- FORMAL COMPLAINT LETTER ---',
      draft.formalLetter || '(Not generated yet — assemble draft in Step 7)',
      '',
      '--- FINANCIAL SUMMARY ---',
      draft.txSummary || 'N/A',
      '',
      '--- SUSPECT / USER-REPORTED DETAILS ---',
      draft.suspectSummary || 'N/A',
      '',
      '--- EVIDENCE SHA-256 INDEX ---',
      draft.evidenceIndex || 'None indexed',
      '',
      '--- BANK COMPLAINT LETTER ---',
      draft.bankLetter || 'N/A',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'urlguard-complaint-draft.txt';
    link.click();
    URL.revokeObjectURL(url);
    showToast('Downloaded user-prepared text draft.', 'success');
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-bold">
          Steps 9–11: Review, Export Draft &amp; Official Portal Submission
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Verify factual accuracy below, download your user-prepared complaint draft, and
          submit directly on the official Government of India portal.
        </p>
      </div>

      <div className="ug-preview-banner">
        <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-slate-200">
          <strong>Draft Disclaimer:</strong> All downloaded files are{' '}
          <strong>user-prepared complaint drafts</strong>, NOT an official FIR or police
          acknowledgement. URLGuard does not automate government CAPTCHAs, collect portal
          OTPs, or submit complaints on your behalf.
        </p>
      </div>

      <div className="ug-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#243247] pb-3">
          <div>
            <span className="text-xs font-mono uppercase text-[#00D4FF]">
              User-Prepared Complaint Draft
            </span>
            <h3 className="text-lg font-bold text-slate-100 mt-0.5">
              {draft.title || 'Untitled Complaint Draft'}
            </h3>
          </div>
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#050914] border border-[#243247] text-slate-300">
            Category: {formData.category?.label || 'Unassigned'}
          </span>
        </div>

        <pre className="ug-preview-pre">
          {draft.formalLetter ||
            'Return to Step 7 and click "Assemble Structured Draft" to generate your editable complaint letter.'}
        </pre>

        <div className="flex flex-wrap gap-2.5 pt-2 ug-no-print">
          <Button type="button" variant="primary" size="sm" onClick={handleDownloadTextDraft}>
            <Download className="w-4 h-4" />
            Download Draft (.TXT)
          </Button>
          <Button type="button" variant="secondary" size="sm" onClick={() => window.print()}>
            <Printer className="w-4 h-4" />
            Print / Save PDF Draft
          </Button>
          <Button type="button" variant="secondary" size="sm" onClick={handleCopyPortalSummary}>
            <Copy className="w-4 h-4" />
            Copy Portal Description
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() =>
              showToast('Server-generated PDF & Editable DOCX exports connect in Phase 6.', 'info')
            }
          >
            <Download className="w-4 h-4" />
            DOCX Package (Phase 6)
          </Button>
        </div>

        <div className="pt-4 border-t border-[#243247]">
          <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
            <CheckSquare className="w-3.5 h-3.5 text-[#00D4FF]" />
            Supporting Document Checklist for Official Submission
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-300">
            <li>• Government photo ID (upload directly on cybercrime.gov.in)</li>
            <li>• Bank statement / passbook page showing disputed debit</li>
            <li>• Original screenshots of SMS, emails, chats, or payment receipts</li>
            <li>• Suspicious URL(s) and SHA-256 evidence index (above)</li>
          </ul>
        </div>
      </div>

      <div className="ug-official-submit ug-card">
        <h3 className="text-base font-bold text-slate-100 mb-2">
          Step 11: Official Government Submission Channels (India)
        </h3>
        <p className="text-xs sm:text-sm text-slate-300 mb-4">
          Open the official National Cyber Crime Reporting Portal in a new tab to upload your
          identity verification, evidence files, and receive your official acknowledgement
          number.
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href="https://cybercrime.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#00D4FF] text-[#050914] font-semibold text-sm hover:bg-cyan-300 transition-colors"
          >
            Submit on cybercrime.gov.in
            <ExternalLink className="w-4 h-4" />
          </a>

          <a
            href="tel:1930"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-amber-500/20 border border-amber-500/45 text-amber-200 font-mono font-semibold text-sm hover:bg-amber-500/30 transition-colors"
          >
            <PhoneCall className="w-4 h-4" />
            Financial Fraud Helpline: 1930
          </a>
        </div>
      </div>
    </div>
  );
}
