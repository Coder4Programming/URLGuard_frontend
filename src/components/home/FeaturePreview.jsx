import { Link } from 'react-router-dom';
import {
  Cpu,
  Radar,
  Scale,
  MessageSquareText,
  GitCompare,
  EyeOff,
  Network,
  FileCheck2,
  ArrowUpRight,
} from 'lucide-react';
import './FeaturePreview.css';

const FEATURES = [
  {
    icon: Cpu,
    title: 'AI-Powered Detection',
    description:
      'Stage 1 URL-lexical machine learning evaluates structural patterns and brand impersonation cues without visiting unsafe pages.',
    to: '/scanner',
    pillar: 'Detect',
  },
  {
    icon: Radar,
    title: 'Adaptive Scanning',
    description:
      'Escalates to isolated DNS, TLS, redirect, and HTML evidence collection only when Stage 1 uncertainty warrants deeper checks.',
    to: '/research',
    pillar: 'Detect',
  },
  {
    icon: Scale,
    title: 'Evidence Scoring',
    description:
      'Independent evidence quality score built from availability, reliability, freshness, importance, and coverage—never conflating missing data with safety.',
    to: '/scanner',
    pillar: 'Detect',
  },
  {
    icon: MessageSquareText,
    title: 'Explainable AI',
    description:
      'Maps risk indicators to explicit reason codes such as BRAND_IMPERSONATION or INSUFFICIENT_EVIDENCE for transparent review.',
    to: '/scanner',
    pillar: 'Detect',
  },
  {
    icon: GitCompare,
    title: 'Website Change Tracking',
    description:
      'Stores historical snapshots of certificates, redirects, and form structures to separate routine site updates from suspicious shifts.',
    to: '/threat-intelligence',
    pillar: 'Protect',
  },
  {
    icon: EyeOff,
    title: 'Hidden Behaviour Detection',
    description:
      'Compares controlled, sandboxed page observations to surface unexpected redirects or credential-harvesting behaviour responsibly.',
    to: '/research',
    pillar: 'Protect',
  },
  {
    icon: Network,
    title: 'Phishing Network Tracking',
    description:
      'Correlates corroborated historical threat indicators without falsely accusing legitimate sites solely for sharing hosting infrastructure.',
    to: '/threat-intelligence',
    pillar: 'Protect',
  },
  {
    icon: FileCheck2,
    title: 'Cybercrime Reporting Assistant',
    description:
      'Guided multi-step complaint preparation, client-side SHA-256 evidence hashing, and structured draft exports for official portal submission.',
    to: '/report-cybercrime',
    pillar: 'Report',
  },
];

export default function FeaturePreview() {
  return (
    <section id="features-preview" className="ug-section">
      <div className="ug-container">
        <div className="ug-section-header">
          <span className="ug-badge mb-3">Platform Capabilities</span>
          <h2 className="text-3xl sm:text-4xl font-bold">
            Built Around Three Core Pillars: Detect. Protect. Report.
          </h2>
          <p className="text-slate-400 max-w-2xl mt-3">
            Explore dedicated modules spanning evidence-aware URL inspection, threat
            intelligence, security education, and cybercrime documentation.
          </p>
        </div>

        <div className="ug-feature-grid">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <Link
                key={feature.title}
                to={feature.to}
                className="ug-card ug-card-interactive ug-feature-card group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="ug-feature-icon">
                    <Icon className="w-5 h-5 text-[#00D4FF]" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-[#243247] text-slate-300">
                    {feature.pillar}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-slate-100 mb-2 group-hover:text-[#00D4FF] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed flex-1">
                  {feature.description}
                </p>

                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#00D4FF] mt-4">
                  Open Module
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
