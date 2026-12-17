import { BookOpen, Info, ArrowRight } from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './Research.css';

const RESEARCH_SECTIONS = [
  {
    title: 'Research Problem & Existing System Limitations',
    body: 'Conventional phishing detectors often rely either on rigid static blocklists (missing zero-day URLs) or uniform heavy crawling of every URL (increasing latency and SSRF exposure). Many models also treat missing DNS, TLS, or page data as benign rather than explicitly flagging evidence gaps.',
  },
  {
    title: 'Research Objectives',
    body: 'Design an adaptive, two-stage phishing detection architecture that runs low-latency Stage 1 URL-lexical classification first, escalates selectively to isolated deep evidence collection under configurable budgets, separates phishing risk from evidence quality, and outputs human-understandable reason codes.',
  },
  {
    title: 'Proposed Two-Stage Adaptive Architecture',
    body: 'Stage 1 computes URL syntax, hostname structure, encoding, and brand-impersonation features without fetching remote pages. When Stage 1 probability falls within an uncertainty band, Stage 2 triggers SSRF-hardened DNS, WHOIS/domain age, TLS certificate, redirect, and static HTML inspection.',
  },
  {
    title: 'Independent Evidence Quality Score',
    body: 'Alongside the phishing risk score, URLGuard computes a distinct Evidence Quality Score driven by availability, source reliability, freshness, feature importance, and coverage. Unavailable evidence lowers evidence coverage rather than inflating safety.',
  },
  {
    title: 'Explainable AI & Reason Codes',
    body: 'Each prediction pairs calibrated model signals with structured reason codes (e.g., SUSPICIOUS_DOMAIN, IP_ADDRESS_URL, BRAND_IMPERSONATION, SUSPICIOUS_REDIRECT, CERTIFICATE_ISSUE, SUSPICIOUS_FORM, EVIDENCE_CONFLICT, INSUFFICIENT_EVIDENCE) so analysts inspect the factual basis behind every assessment.',
  },
  {
    title: 'Website Change Tracking, Hidden Behaviour & Network Tracking',
    body: 'Historical observations compare certificate, redirect, and form changes over time while distinguishing routine site maintenance from suspicious shifts. Controlled isolated fetches detect cloaked/hidden behaviour differences responsibly, and network correlation avoids blaming domains solely for shared hosting IPs.',
  },
  {
    title: 'Evaluation Methodology, Limitations & Future Scope',
    body: 'Model training evaluates Logistic Regression, Random Forest, and Gradient Boosting on domain-aware/leakage-free splits with probability calibration, tracking accuracy, precision, recall, F1, FPR/FNR, scan latency, deep-scan frequency, and evidence coverage. Future work includes expanded multilingual brand lexicons and continuous longitudinal drift monitoring.',
  },
];

export default function Research() {
  useDocumentTitle(
    'Research',
    'URLGuard research methodology: Evidence-Aware Adaptive AI Framework for Phishing URL Detection (ICIDACT 2026, Paper ID DACT-250).'
  );

  return (
    <div className="ug-container ug-research-page space-y-6">
      <header className="ug-card p-6 sm:p-8 border-indigo-500/30">
        <span className="ug-badge mb-3">
          <BookOpen className="w-3.5 h-3.5" />
          Research Paper Overview
        </span>
        <h1 className="text-2xl sm:text-4xl font-bold leading-tight">
          URLGuard: An Evidence-Aware Adaptive AI Framework for Phishing URL Detection
        </h1>

        <div className="ug-paper-meta mt-5">
          <div>
            <span>Conference</span>
            <strong>ICIDACT 2026</strong>
          </div>
          <div>
            <span>Paper ID</span>
            <strong className="font-mono">DACT-250</strong>
          </div>
          <div>
            <span>Institution</span>
            <strong>Lakshmi Narain College of Technology &amp; Science</strong>
          </div>
          <div>
            <span>Authors &amp; Final Metrics</span>
            <strong>Pending Authoritative Manuscript Link</strong>
          </div>
        </div>
      </header>

      <div className="ug-research-notice" role="note">
        <Info className="w-5 h-5 text-[#00D4FF] shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-slate-300 space-y-1">
          <p>
            <strong>Research Integrity Note:</strong> Author names, formal publication status,
            and measured experimental tables are intentionally omitted until linked directly
            from the finalized manuscript and Phase 4/5 validation runs.
          </p>
          <p>
            <strong>Product Extension Distinction:</strong> The Cybercrime Reporting
            Assistant on URLGuard is an applied citizen-assistance product extension, not
            an original research contribution of Paper DACT-250.
          </p>
        </div>
      </div>

      <section className="ug-card p-6" aria-label="Two-Stage Adaptive Architecture Flow">
        <h2 className="text-lg font-bold mb-4">
          Adaptive Evidence-Aware Detection Pipeline
        </h2>
        <div className="ug-pipeline-flow">
          <div className="ug-pipeline-node">
            <span className="font-mono text-[11px] text-[#00D4FF]">STAGE 1</span>
            <strong className="text-sm text-slate-100">URL Lexical Analysis</strong>
            <span className="text-xs text-slate-400">Zero remote page fetches</span>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-500 hidden md:block shrink-0" />
          <div className="ug-pipeline-node">
            <span className="font-mono text-[11px] text-[#6366F1]">GATE</span>
            <strong className="text-sm text-slate-100">Uncertainty Threshold</strong>
            <span className="text-xs text-slate-400">Triggers deep scan only when needed</span>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-500 hidden md:block shrink-0" />
          <div className="ug-pipeline-node">
            <span className="font-mono text-[11px] text-amber-300">STAGE 2</span>
            <strong className="text-sm text-slate-100">Isolated Deep Evidence</strong>
            <span className="text-xs text-slate-400">SSRF-safe DNS, TLS, Redirects, HTML</span>
          </div>
          <ArrowRight className="w-4 h-4 text-slate-500 hidden md:block shrink-0" />
          <div className="ug-pipeline-node">
            <span className="font-mono text-[11px] text-[#22C55E]">OUTPUT</span>
            <strong className="text-sm text-slate-100">Risk + Evidence + XAI</strong>
            <span className="text-xs text-slate-400">Independent scores &amp; reason codes</span>
          </div>
        </div>
      </section>

      <div className="ug-research-grid">
        {RESEARCH_SECTIONS.map((sec) => (
          <section key={sec.title} className="ug-card p-6">
            <h2 className="text-lg font-bold text-slate-100 mb-2">{sec.title}</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{sec.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
