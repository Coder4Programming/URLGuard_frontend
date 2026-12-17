import { ShieldCheck } from 'lucide-react';
import Button from '../../components/common/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './About.css';

export default function About() {
  useDocumentTitle('About Us', 'About URLGuard — Detect. Protect. Report.');

  return (
    <div className="ug-container ug-about-page space-y-8">
      <header className="max-w-3xl">
        <span className="ug-badge mb-3">
          <ShieldCheck className="w-3.5 h-3.5" />
          About URLGuard
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold">
          Evidence-Aware Phishing Intelligence &amp; Citizen Cybercrime Readiness
        </h1>
        <p className="text-slate-300 mt-3 text-base leading-relaxed">
          URLGuard bridges academic phishing-detection research with practical citizen
          cybersecurity tooling—built around three clear pillars: Detect, Protect, and
          Report.
        </p>
      </header>

      <div className="ug-about-grid">
        <section className="ug-card p-6">
          <h2 className="text-lg font-bold mb-2 text-[#00D4FF]">Detect</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Evaluate suspicious URLs safely with two-stage adaptive analysis, independent
            evidence quality scoring, and explicit reason codes—without misleading users
            when evidence is incomplete.
          </p>
        </section>

        <section className="ug-card p-6">
          <h2 className="text-lg font-bold mb-2 text-[#6366F1]">Protect</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Empower citizens and teams with verified threat intelligence views, website
            change tracking, and beginner-friendly cybersecurity awareness guides.
          </p>
        </section>

        <section className="ug-card p-6">
          <h2 className="text-lg font-bold mb-2 text-[#22C55E]">Report</h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Provide a free, independent complaint preparation assistant with local SHA-256
            evidence hashing and verified links to India&apos;s official reporting portal
            (cybercrime.gov.in) and helpline 1930.
          </p>
        </section>
      </div>

      <div className="ug-card p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold">Academic Foundation</h2>
          <p className="text-sm text-slate-400 mt-1">
            Based on ICIDACT 2026 Paper DACT-250 (Lakshmi Narain College of Technology
            &amp; Science).
          </p>
        </div>
        <Button to="/research" variant="secondary">
          Read Research Overview
        </Button>
      </div>
    </div>
  );
}
