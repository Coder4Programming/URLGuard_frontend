import { Shield } from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './Privacy.css';

export default function Privacy() {
  useDocumentTitle('Privacy Policy', 'URLGuard privacy, data minimisation, and evidence handling notice.');

  return (
    <div className="ug-container ug-legal-page">
      <article className="ug-card p-6 sm:p-8 max-w-4xl mx-auto space-y-6">
        <header>
          <span className="ug-badge mb-3">
            <Shield className="w-3.5 h-3.5" />
            Privacy &amp; Data Protection
          </span>
          <h1 className="text-3xl font-bold">Privacy Policy</h1>
          <p className="text-xs font-mono text-slate-400 mt-1">
            URLGuard Security &amp; Data Minimisation Standards
          </p>
        </header>

        <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
          <h2 className="text-lg font-semibold text-slate-100">1. Data Minimisation</h2>
          <p>
            URLGuard collects only information strictly necessary to perform URL phishing
            inspections, manage authenticated accounts, and help users organise cybercrime
            complaint drafts. Avoid submitting sensitive secrets such as banking passwords,
            OTPs, ATM PINs, CVVs, or government ID numbers.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
          <h2 className="text-lg font-semibold text-slate-100">2. URL Scanning &amp; Redaction</h2>
          <p>
            Submitted URLs are never visited automatically in your browser. Backend adaptive
            scans strip or avoid storing sensitive URL query tokens and enforce strict SSRF
            blocking against private or loopback addresses.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
          <h2 className="text-lg font-semibold text-slate-100">3. Evidence &amp; AI Consent</h2>
          <p>
            Complaint drafts and evidence indexes are private to the owning account. Client-side
            SHA-256 hashing keeps files local in Phase 1, and explicit user consent is
            required before any complaint narrative is sent to an external AI assistant.
          </p>
        </section>
      </article>
    </div>
  );
}
