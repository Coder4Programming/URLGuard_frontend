import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  PhoneCall,
  ExternalLink,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  ShieldAlert,
  Info,
} from 'lucide-react';
import ComplaintStepper from '../../components/complaints/ComplaintStepper';
import CategorySelector, { CRIME_CATEGORIES } from '../../components/complaints/CategorySelector';
import ComplainantForm from '../../components/complaints/ComplainantForm';
import IncidentForm from '../../components/complaints/IncidentForm';
import TransactionForm from '../../components/complaints/TransactionForm';
import SuspectForm from '../../components/complaints/SuspectForm';
import EvidenceUploader from '../../components/complaints/EvidenceUploader';
import ComplaintGenerator from '../../components/complaints/ComplaintGenerator';
import ReadinessScore from '../../components/complaints/ReadinessScore';
import ComplaintPreview from '../../components/complaints/ComplaintPreview';
import BackendNoticeBanner from '../../components/common/BackendNoticeBanner';
import Button from '../../components/common/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { formatDateTime } from '../../utils/formatDate';
import './ReportCybercrime.css';

const WIZARD_STEPS = [
  { id: 'category', shortLabel: '1. Category' },
  { id: 'complainant', shortLabel: '2. Complainant' },
  { id: 'incident', shortLabel: '3. Incident' },
  { id: 'transaction', shortLabel: '4. Financial' },
  { id: 'suspect', shortLabel: '5. Suspect' },
  { id: 'evidence', shortLabel: '6. Evidence' },
  { id: 'writer', shortLabel: '7. Writer' },
  { id: 'readiness', shortLabel: '8. Readiness' },
  { id: 'preview', shortLabel: '9–11. Review & Submit' },
];

const DRAFT_STORAGE_KEY = 'urlguard_complaint_draft_v1';

const INITIAL_FORM_DATA = {
  category: null,
  complainant: {
    fullName: '',
    phone: '',
    email: '',
    state: '',
    district: '',
    city: '',
    address: '',
  },
  incident: {
    incidentDate: '',
    incidentTime: '',
    platform: '',
    location: '',
    description: '',
    sequenceOfEvents: '',
    isOngoing: false,
    hasFinancialLoss: false,
  },
  transaction: {
    bankOrService: '',
    paymentMethod: '',
    transactionDate: '',
    amount: '',
    utrNumber: '',
    totalLoss: '',
    recipientDetails: '',
  },
  suspect: {
    suspectedName: '',
    phone: '',
    email: '',
    websiteUrl: '',
    socialProfile: '',
    upiId: '',
    bankDetails: '',
    platformUsername: '',
  },
  evidence: [],
};

const INITIAL_DRAFT = {
  title: '',
  subject: '',
  formalLetter: '',
  portalSummary: '',
  bankLetter: '',
};

export default function ReportCybercrime() {
  useDocumentTitle(
    'Report Cybercrime',
    'Free guided cybercrime complaint preparation assistant for Indian users with SHA-256 evidence indexing and official portal guidance.'
  );

  const location = useLocation();
  const prefillScan = location.state?.prefillScan || null;

  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState(() => {
    try {
      const saved = sessionStorage.getItem(DRAFT_STORAGE_KEY);
      return saved ? JSON.parse(saved).formData || INITIAL_FORM_DATA : INITIAL_FORM_DATA;
    } catch {
      return INITIAL_FORM_DATA;
    }
  });

  const [draft, setDraft] = useState(() => {
    try {
      const saved = sessionStorage.getItem(DRAFT_STORAGE_KEY);
      return saved ? JSON.parse(saved).draft || INITIAL_DRAFT : INITIAL_DRAFT;
    } catch {
      return INITIAL_DRAFT;
    }
  });

  useEffect(() => {
    try {
      sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify({ formData, draft }));
    } catch {
      // Ignore storage quota errors
    }
  }, [formData, draft]);

  const handleResetDraft = () => {
    sessionStorage.removeItem(DRAFT_STORAGE_KEY);
    setFormData(INITIAL_FORM_DATA);
    setDraft(INITIAL_DRAFT);
    setCurrentStep(0);
  };

  useEffect(() => {
    if (!prefillScan) return;
    const phishingCategory =
      CRIME_CATEGORIES.find((c) => c.id === 'phishing_attack') || CRIME_CATEGORIES[0];

    const scanContextText = [
      `Suspicious URL inspected via URLGuard: ${prefillScan.url}`,
      `Scan Date/Time: ${formatDateTime(prefillScan.scanDate)}`,
      `URLGuard Risk Score: ${prefillScan.riskScore}/100 | Evidence Score: ${prefillScan.evidenceScore}%`,
      `Observed Indicators: ${(prefillScan.reasons || []).join('; ')}`,
      prefillScan.reportMode === 'suspicious-url-only'
        ? 'Reporting Mode: Suspicious URL observation (no personal financial harm reported).'
        : 'User-entered incident facts: [Describe what happened to you below]',
    ].join('\n');

    setFormData((prev) => ({
      ...prev,
      category: prev.category || phishingCategory,
      incident: {
        ...prev.incident,
        platform: prev.incident.platform || 'Website / Phishing Link',
        description: prev.incident.description || scanContextText,
      },
      suspect: {
        ...prev.suspect,
        websiteUrl: prev.suspect.websiteUrl || prefillScan.url,
      },
    }));
  }, [prefillScan]);

  const handleCategorySelect = (cat) => {
    setFormData((prev) => ({
      ...prev,
      category: cat,
      incident: {
        ...prev.incident,
        hasFinancialLoss: prev.incident.hasFinancialLoss || cat.isFinancial,
      },
    }));
  };

  return (
    <div className="ug-container ug-report-page">
      <header className="mb-6">
        <span className="ug-badge mb-3">Free Cybercrime Documentation Aid</span>
        <h1 className="text-3xl sm:text-4xl font-bold">Cybercrime Reporting Assistant</h1>
        <p className="text-slate-400 mt-2 max-w-3xl text-sm sm:text-base">
          An independent, free preparation tool helping Indian citizens organise facts,
          SHA-256 evidence hashes, and structured complaint drafts before filing on the
          official National Cyber Crime Reporting Portal.
        </p>
      </header>

      {/* Immediate Emergency Guidance — Never delayed by wizard steps */}
      <section className="ug-emergency-strip mb-6" aria-label="Emergency Financial Fraud Guidance">
        <div className="flex items-start gap-3">
          <ShieldAlert className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-slate-200 space-y-1">
            <p className="font-semibold text-amber-200">
              Emergency Financial Fraud Guidance — Act Before Completing Forms
            </p>
            <p>
              Call Helpline <strong className="font-mono text-white">1930</strong> immediately,
              contact your bank to block/freeze funds, preserve transaction receipts &amp; UTRs,
              and NEVER share passwords, OTPs, PINs, or CVVs.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <a
            href="tel:1930"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-amber-400 text-[#050914] font-mono font-bold text-xs"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            Call 1930
          </a>
          <a
            href="https://cybercrime.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-cyan-400/50 text-[#00D4FF] font-semibold text-xs hover:bg-cyan-500/10"
          >
            cybercrime.gov.in
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {prefillScan && (
        <div className="ug-prefill-notice mb-6" role="note">
          <Info className="w-5 h-5 text-[#00D4FF] shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm text-slate-200">
            <strong>Scanner Details Transferred:</strong> URL{' '}
            <span className="font-mono text-[#00D4FF] break-all">{prefillScan.url}</span>{' '}
            has been pre-filled. An ML or lexical prediction alone does not establish that a
            crime occurred—please describe only factual events in Step 3.
          </div>
        </div>
      )}

      <div className="mb-6">
        <BackendNoticeBanner
          title="Local Draft Preparation Active (Phase 1)"
          description="Client-side SHA-256 hashing and structured complaint drafting work locally now. MongoDB draft saving, PDF/DOCX exports, and consent-gated AI text refinement connect in Phase 6."
          phaseHint="Endpoints: POST /api/complaints, /generate, /pdf, /docx (Phase 6)"
        />
      </div>

      <ComplaintStepper
        steps={WIZARD_STEPS}
        currentStep={currentStep}
        onStepSelect={setCurrentStep}
      />

      <div className="ug-card ug-wizard-panel mt-4">
        {currentStep === 0 && (
          <CategorySelector
            selectedCategory={formData.category?.id}
            onSelect={handleCategorySelect}
          />
        )}
        {currentStep === 1 && (
          <ComplainantForm
            data={formData.complainant}
            onChange={(complainant) => setFormData((p) => ({ ...p, complainant }))}
          />
        )}
        {currentStep === 2 && (
          <IncidentForm
            data={formData.incident}
            onChange={(incident) => setFormData((p) => ({ ...p, incident }))}
          />
        )}
        {currentStep === 3 && (
          <TransactionForm
            data={formData.transaction}
            hasFinancialLoss={formData.incident.hasFinancialLoss}
            onChange={(transaction) => setFormData((p) => ({ ...p, transaction }))}
          />
        )}
        {currentStep === 4 && (
          <SuspectForm
            data={formData.suspect}
            onChange={(suspect) => setFormData((p) => ({ ...p, suspect }))}
          />
        )}
        {currentStep === 5 && (
          <EvidenceUploader
            items={formData.evidence}
            onChange={(evidence) => setFormData((p) => ({ ...p, evidence }))}
          />
        )}
        {currentStep === 6 && (
          <ComplaintGenerator
            formData={formData}
            draft={draft}
            onDraftChange={setDraft}
          />
        )}
        {currentStep === 7 && <ReadinessScore formData={formData} />}
        {currentStep === 8 && <ComplaintPreview formData={formData} draft={draft} />}

        <div className="ug-wizard-nav ug-no-print">
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="secondary"
              disabled={currentStep === 0}
              onClick={() => setCurrentStep((s) => Math.max(0, s - 1))}
            >
              <ArrowLeft className="w-4 h-4" />
              Previous Step
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={handleResetDraft}>
              <RotateCcw className="w-4 h-4" />
              Reset Draft
            </Button>
          </div>

          <span className="text-xs font-mono text-slate-400">
            Step {currentStep + 1} of {WIZARD_STEPS.length}
          </span>

          <Button
            type="button"
            variant="primary"
            disabled={currentStep === WIZARD_STEPS.length - 1}
            onClick={() =>
              setCurrentStep((s) => Math.min(WIZARD_STEPS.length - 1, s + 1))
            }
          >
            Next Step
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
