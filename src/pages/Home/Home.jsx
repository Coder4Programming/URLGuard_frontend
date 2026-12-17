import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ShieldCheck, Radar, FileWarning } from 'lucide-react';
import Hero from '../../components/home/Hero';
import FeaturePreview from '../../components/home/FeaturePreview';
import HowItWorks from '../../components/home/HowItWorks';
import EmergencyBanner from '../../components/home/EmergencyBanner';
import Button from '../../components/common/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './Home.css';

const PILLARS = [
  {
    icon: ShieldCheck,
    name: 'Detect',
    subtitle: 'Intelligent Phishing Detection',
    description:
      'Two-stage adaptive URL inspection separating phishing risk probability from evidence quality coverage, backed by transparent reason codes.',
    to: '/scanner',
    cta: 'Launch URL Scanner',
    accent: 'cyan',
  },
  {
    icon: Radar,
    name: 'Protect',
    subtitle: 'Threat Intelligence & Security Awareness',
    description:
      'Monitor verified phishing infrastructure signals, historical domain changes, and beginner-friendly cyber hygiene guides.',
    to: '/threat-intelligence',
    cta: 'Explore Threat Hub',
    accent: 'indigo',
  },
  {
    icon: FileWarning,
    name: 'Report',
    subtitle: 'Cybercrime Complaint Preparation',
    description:
      'Free guided documentation, local SHA-256 evidence hashing, and direct access to Helpline 1930 and cybercrime.gov.in.',
    to: '/report-cybercrime',
    cta: 'Prepare Complaint',
    accent: 'emerald',
  },
];

export default function Home() {
  useDocumentTitle(
    'Think Before You Click',
    'URLGuard — Evidence-aware adaptive AI phishing URL detection, threat intelligence, and cybercrime reporting assistance.'
  );

  return (
    <div className="ug-home-page">
      <Hero />

      <section className="ug-pillars-section" aria-label="URLGuard Core Pillars">
        <div className="ug-container">
          <div className="ug-pillars-grid">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <Link
                  key={pillar.name}
                  to={pillar.to}
                  className={`ug-card ug-card-interactive ug-pillar-card ug-pillar-card--${pillar.accent}`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="ug-pillar-icon">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                        Pillar
                      </span>
                      <h2 className="text-xl font-bold text-slate-50 leading-tight">
                        {pillar.name}
                      </h2>
                    </div>
                  </div>
                  <p className="text-sm font-semibold text-slate-200 mb-1.5">
                    {pillar.subtitle}
                  </p>
                  <p className="text-sm text-slate-400 leading-relaxed flex-1">
                    {pillar.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00D4FF] mt-4">
                    {pillar.cta}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <FeaturePreview />
      <HowItWorks />

      <section className="ug-research-preview">
        <div className="ug-container">
          <div className="ug-card ug-research-box">
            <div className="max-w-2xl">
              <span className="ug-badge mb-3">
                <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                Research Foundation
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold">
                URLGuard: An Evidence-Aware Adaptive AI Framework for Phishing URL Detection
              </h2>
              <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
                Designed around two-stage adaptive scanning, independent evidence quality
                scoring, explainable reason codes, website change tracking, and responsible
                network correlation (Conference: ICIDACT 2026 · Paper ID: DACT-250 ·
                Lakshmi Narain College of Technology &amp; Science).
              </p>
              <p className="text-xs text-slate-400 mt-2">
                Note: The Cybercrime Reporting Assistant is an independent product extension
                rather than an original research contribution of the paper.
              </p>
            </div>

            <Button to="/research" variant="primary" size="lg">
              Explore Research Page
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      <EmergencyBanner />
    </div>
  );
}
