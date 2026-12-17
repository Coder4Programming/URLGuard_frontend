import { FileText } from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './Terms.css';

export default function Terms() {
  useDocumentTitle('Terms of Service', 'URLGuard terms of use and official reporting disclaimers.');

  return (
    <div className="ug-container ug-terms-page">
      <article className="ug-card p-6 sm:p-8 max-w-4xl mx-auto space-y-6">
        <header>
          <span className="ug-badge mb-3">
            <FileText className="w-3.5 h-3.5" />
            Platform Terms
          </span>
          <h1 className="text-3xl font-bold">Terms of Service</h1>
        </header>

        <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
          <h2 className="text-lg font-semibold text-slate-100">1. Advisory Nature of Risk Scores</h2>
          <p>
            Phishing risk scores, evidence quality scores, and explainable reason codes are
            probabilistic security aids. A low-risk score never guarantees a website is
            legitimate, and an elevated risk score alone does not establish criminal intent.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
          <h2 className="text-lg font-semibold text-slate-100">2. Authorised Use Only</h2>
          <p>
            You may not use URLGuard as an unrestricted network proxy, internal network
            scanner, or automated denial-of-service tool. Private IP ranges and local
            services are blocked.
          </p>
        </section>

        <section className="space-y-2 text-sm text-slate-300 leading-relaxed">
          <h2 className="text-lg font-semibold text-slate-100">3. No Government Affiliation</h2>
          <p>
            URLGuard is an independent cybersecurity SaaS and documentation aid. Generated
            complaint packages are user-prepared drafts, not official FIRs or police
            acknowledgements. Final submissions must be completed directly on{' '}
            <a
              href="https://cybercrime.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00D4FF] underline"
            >
              https://cybercrime.gov.in/
            </a>
            .
          </p>
        </section>
      </article>
    </div>
  );
}
