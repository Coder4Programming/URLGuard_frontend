import { useState } from 'react';
import { Sparkles, AlertCircle } from 'lucide-react';
import Button from '../common/Button';
import { useToast } from '../../context/ToastContext';
import './ComplaintGenerator.css';

export default function ComplaintGenerator({
  formData,
  draft,
  onDraftChange,
}) {
  const [language, setLanguage] = useState('English');
  const [aiConsent, setAiConsent] = useState(false);
  const { showToast } = useToast();

  const buildStructuredTemplateDraft = () => {
    const categoryLabel = formData.category?.label || '[Incident Category Not Selected]';
    const complainantName = formData.complainant.fullName || '[Complainant Full Name]';
    const phone = formData.complainant.phone || '[Contact Number]';
    const email = formData.complainant.email || '[Email Address]';
    const location =
      [formData.complainant.city, formData.complainant.district, formData.complainant.state]
        .filter(Boolean)
        .join(', ') || '[District, State]';

    const incDate = formData.incident.incidentDate || '[Incident Date]';
    const incTime = formData.incident.incidentTime || '[Time Not Specified]';
    const platform = formData.incident.platform || '[Platform / Channel Not Specified]';
    const description =
      formData.incident.description || '[Detailed incident description pending user input]';

    const txSummary = formData.incident.hasFinancialLoss
      ? [
          `Bank / Payment Service: ${formData.transaction.bankOrService || '[Not Provided]'}`,
          `Payment Method: ${formData.transaction.paymentMethod || '[Not Provided]'}`,
          `Transaction Date: ${formData.transaction.transactionDate || '[Not Provided]'}`,
          `Amount: ₹${formData.transaction.amount || '[Amount]'}`,
          `UTR / Reference Number: ${formData.transaction.utrNumber || '[UTR Pending]'}`,
          `Total Reported Loss: ₹${formData.transaction.totalLoss || formData.transaction.amount || '[Amount]'}`,
        ].join('\n')
      : 'No financial loss reported by complainant.';

    const suspectSummary = [
      `Suspected Name/Alias: ${formData.suspect.suspectedName || 'Not provided'}`,
      `Suspected Phone: ${formData.suspect.phone || 'Not provided'}`,
      `Suspected Email: ${formData.suspect.email || 'Not provided'}`,
      `Suspicious URL: ${formData.suspect.websiteUrl || 'Not provided'}`,
      `Suspected UPI ID: ${formData.suspect.upiId || 'Not provided'}`,
      `Platform Username: ${formData.suspect.platformUsername || 'Not provided'}`,
    ].join('\n');

    const evidenceIndex =
      formData.evidence.length > 0
        ? formData.evidence
            .map(
              (ev, idx) =>
                `${idx + 1}. ${ev.fileName} (${ev.evidenceType}) — SHA-256: ${ev.sha256}`
            )
            .join('\n')
        : 'No digital evidence files indexed yet.';

    const missingItems = [];
    if (!formData.complainant.fullName) missingItems.push('Complainant Full Name');
    if (!formData.complainant.phone) missingItems.push('Complainant Contact Number');
    if (!formData.incident.incidentDate) missingItems.push('Incident Date');
    if (!formData.incident.description) missingItems.push('Incident Description');
    if (formData.incident.hasFinancialLoss && !formData.transaction.utrNumber) {
      missingItems.push('Transaction UTR / Reference Number');
    }

    const title = `User-Prepared Cybercrime Complaint Draft — ${categoryLabel}`;
    const subject = `Complaint regarding ${categoryLabel} occurred on ${incDate} via ${platform}`;
    const formalLetter = [
      `To,`,
      `The Nodal Cyber Crime Officer / Officer-in-Charge,`,
      `${location}`,
      ``,
      `Subject: ${subject}`,
      ``,
      `Respected Sir/Madam,`,
      ``,
      `I, ${complainantName} (Contact: ${phone}, Email: ${email}), residing in ${location}, wish to place on record the following factual details regarding a ${categoryLabel} incident that occurred on ${incDate} at ${incTime} via ${platform}.`,
      ``,
      `Incident Summary (${language} Input Preserved):`,
      `${description}`,
      ``,
      formData.incident.sequenceOfEvents
        ? `Chronological Sequence:\n${formData.incident.sequenceOfEvents}\n`
        : '',
      `Note: This document is a user-prepared draft generated for submission on https://cybercrime.gov.in/. Missing placeholders must be verified by the complainant before filing.`,
      ``,
      `Yours sincerely,`,
      `${complainantName}`,
    ]
      .filter((line) => line !== undefined)
      .join('\n');

    const bankLetter = formData.incident.hasFinancialLoss
      ? [
          `To,`,
          `The Branch Manager / Fraud Dispute Desk,`,
          `${formData.transaction.bankOrService || '[Bank Name]'}`,
          ``,
          `Subject: Urgent Request to Flag Unauthorized / Fraudulent Transaction (UTR: ${
            formData.transaction.utrNumber || '[UTR Number]'
          })`,
          ``,
          `Dear Sir/Madam,`,
          `I am reporting an unauthorized/fraudulent transaction of INR ${
            formData.transaction.amount || '[Amount]'
          } dated ${formData.transaction.transactionDate || incDate} via ${
            formData.transaction.paymentMethod || '[Method]'
          }. Please log a fraud dispute, mark a lien/freeze request where applicable, and provide a complaint reference number.`,
          ``,
          `Account Holder: ${complainantName} (${phone})`,
        ].join('\n')
      : 'Not applicable — no financial loss indicated.';

    onDraftChange({
      ...draft,
      inputLanguage: language,
      title,
      subject,
      formalLetter,
      portalSummary: `${categoryLabel} on ${incDate} via ${platform}. ${description}`,
      timeline: formData.incident.sequenceOfEvents || `${incDate} (${incTime}): ${description}`,
      txSummary,
      suspectSummary,
      evidenceIndex,
      bankLetter,
      missingChecklist:
        missingItems.length > 0
          ? missingItems.join(', ')
          : 'All core mandatory draft fields populated.',
      immediateActions: [
        formData.incident.hasFinancialLoss
          ? 'Call 1930 immediately and inform your bank fraud desk.'
          : 'Preserve original screenshots, headers, and URLs without alteration.',
        'Change passwords and enable 2FA on any affected accounts.',
        'Submit final report directly at https://cybercrime.gov.in/.',
      ].join('\n'),
    });

    showToast(
      'Structured complaint draft assembled from your entered facts (AI backend service connects in Phase 6).',
      'success'
    );
  };

  const handleField = (field) => (event) => {
    onDraftChange({ ...draft, [field]: event.target.value });
  };

  return (
    <div>
      <div className="mb-4">
        <h2 className="text-xl font-bold">Step 7: Complaint Writer &amp; Editable Draft</h2>
        <p className="text-sm text-slate-400 mt-1">
          Generates a strictly factual draft from your inputs using explicit placeholders for
          missing fields. Every section remains editable.
        </p>
      </div>

      <div className="ug-ai-controls ug-card">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <label htmlFor="draft-lang" className="text-xs font-medium text-slate-300">
              Input Language Support:
            </label>
            <select
              id="draft-lang"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="ug-input w-auto py-1.5 text-xs"
            >
              <option value="English">English</option>
              <option value="Hindi">Hindi</option>
              <option value="Hinglish">Hinglish</option>
            </select>
          </div>

          <Button
            type="button"
            variant="primary"
            size="sm"
            disabled={!aiConsent}
            onClick={buildStructuredTemplateDraft}
          >
            <Sparkles className="w-4 h-4" />
            Assemble Structured Draft
          </Button>
        </div>

        <label className="flex items-start gap-2.5 mt-3 pt-3 border-t border-[#243247] cursor-pointer">
          <input
            type="checkbox"
            checked={aiConsent}
            onChange={(e) => setAiConsent(e.target.checked)}
            className="mt-0.5 accent-[#00D4FF]"
          />
          <span className="text-xs text-slate-300">
            I confirm that all entered facts are truthful, and I consent to processing my
            complaint text to format a draft (Phase 1 uses local structured templating;
            Phase 6 connects external AI assistance only with explicit consent).
          </span>
        </label>
      </div>

      <div className="ug-draft-disclaimer">
        <AlertCircle className="w-4 h-4 text-[#00D4FF] shrink-0 mt-0.5" />
        <span className="text-xs text-slate-300">
          URLGuard never invents missing dates, amounts, legal sections, or official reference
          numbers. Inspect every placeholder before exporting.
        </span>
      </div>

      <div className="space-y-4 mt-4">
        <div>
          <label htmlFor="draft-title" className="ug-label">
            Complaint Title
          </label>
          <input
            id="draft-title"
            type="text"
            className="ug-input"
            value={draft.title}
            onChange={handleField('title')}
          />
        </div>

        <div>
          <label htmlFor="draft-subject" className="ug-label">
            Complaint Subject
          </label>
          <input
            id="draft-subject"
            type="text"
            className="ug-input"
            value={draft.subject}
            onChange={handleField('subject')}
          />
        </div>

        <div>
          <label htmlFor="draft-letter" className="ug-label">
            Formal Complaint Letter (User-Prepared Draft)
          </label>
          <textarea
            id="draft-letter"
            rows={9}
            className="ug-input font-mono text-xs leading-relaxed"
            value={draft.formalLetter}
            onChange={handleField('formalLetter')}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="draft-portal" className="ug-label">
              Copy-Ready Official Portal Description
            </label>
            <textarea
              id="draft-portal"
              rows={4}
              className="ug-input text-xs"
              value={draft.portalSummary}
              onChange={handleField('portalSummary')}
            />
          </div>

          <div>
            <label htmlFor="draft-bank" className="ug-label">
              Bank Complaint Letter (When Applicable)
            </label>
            <textarea
              id="draft-bank"
              rows={4}
              className="ug-input text-xs"
              value={draft.bankLetter}
              onChange={handleField('bankLetter')}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
