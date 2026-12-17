import { Check, Shield } from 'lucide-react';
import Button from '../../components/common/Button';
import BackendNoticeBanner from '../../components/common/BackendNoticeBanner';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './Pricing.css';

const PLANS = [
  {
    name: 'Free',
    price: '₹0',
    period: 'forever',
    highlight: false,
    summary: 'Essential phishing checks and free cybercrime complaint preparation for citizens.',
    features: [
      'Limited daily URL scans',
      'Basic phishing detection',
      'Independent risk & evidence scores',
      'Explainable detection reason codes',
      'Full Cybercrime Reporting Assistant',
      'Essential emergency guidance (1930 / portal)',
    ],
    ctaLabel: 'Get Started Free',
    ctaTo: '/register',
  },
  {
    name: 'Pro',
    price: '₹299',
    period: 'per month (configurable)',
    highlight: true,
    summary: 'Designed for security analysts, researchers, and power users needing deeper visibility.',
    features: [
      'Higher daily scan limits',
      'Adaptive deep scanning mode',
      'Website change tracking snapshots',
      'Detailed downloadable security reports',
      'Developer API key access',
      'Extended scan history retention',
    ],
    ctaLabel: 'Select Pro (Phase 7 Billing)',
    ctaTo: '/register',
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'configurable limits',
    highlight: false,
    summary: 'Tailored deployment, team governance, and dedicated throughput for organisations.',
    features: [
      'Configurable scan & API quotas',
      'Team management & role controls',
      'Advanced threat feed integrations',
      'Organisation-level analytics',
      'Dedicated API access',
      'Custom deployment & SLA terms',
    ],
    ctaLabel: 'Contact for Enterprise',
    ctaTo: '/contact',
  },
];

export default function Pricing() {
  useDocumentTitle('Pricing', 'URLGuard transparent SaaS plans — Free citizen reporting and Pro/Enterprise security tiers.');

  return (
    <div className="ug-container ug-pricing-page space-y-8">
      <header className="text-center max-w-2xl mx-auto">
        <span className="ug-badge mb-3">
          <Shield className="w-3.5 h-3.5" />
          SaaS Plans
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold">Transparent Security Pricing</h1>
        <p className="text-slate-400 mt-2.5 text-sm sm:text-base">
          Essential cybercrime reporting assistance always remains free. Plan quotas and
          pricing tiers remain configurable for Phase 7 subscription rollout.
        </p>
      </header>

      <BackendNoticeBanner
        title="Subscription Billing Connects in Phase 7"
        description="Payment checkout is intentionally deferred until core backend, ML inference, and security testing are verified."
        phaseHint="Configurable plans via MongoDB Subscription model"
      />

      <div className="ug-pricing-grid">
        {PLANS.map((plan) => (
          <section
            key={plan.name}
            className={`ug-card ug-pricing-card ${
              plan.highlight ? 'ug-pricing-card--featured' : ''
            }`}
          >
            {plan.highlight && (
              <span className="ug-pricing-tag">Recommended</span>
            )}
            <h2 className="text-xl font-bold">{plan.name}</h2>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-3xl font-bold font-mono text-slate-50">
                {plan.price}
              </span>
              <span className="text-xs text-slate-400">{plan.period}</span>
            </div>
            <p className="text-sm text-slate-400 mt-3">{plan.summary}</p>

            <ul className="ug-pricing-features">
              {plan.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2 text-sm text-slate-200">
                  <Check className="w-4 h-4 text-[#00D4FF] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <Button
              to={plan.ctaTo}
              variant={plan.highlight ? 'primary' : 'secondary'}
              className="w-full mt-6"
            >
              {plan.ctaLabel}
            </Button>
          </section>
        ))}
      </div>

      <section className="ug-card overflow-hidden" aria-label="Plan Comparison Table">
        <div className="p-5 border-b border-[#243247]">
          <h2 className="text-lg font-bold">Plan Capability Matrix</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Essential cybercrime reporting and emergency guidance remain free across all tiers.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="ug-pricing-table">
            <thead>
              <tr>
                <th>Capability</th>
                <th>Free</th>
                <th>Pro</th>
                <th>Enterprise</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Basic Stage 1 Phishing Detection</td>
                <td>Included</td>
                <td>Included</td>
                <td>Included</td>
              </tr>
              <tr>
                <td>Adaptive Deep Scanning</td>
                <td>Limited Preview</td>
                <td>Higher Quotas</td>
                <td>Configurable</td>
              </tr>
              <tr>
                <td>Evidence Score &amp; Reason Codes</td>
                <td>Included</td>
                <td>Included</td>
                <td>Included</td>
              </tr>
              <tr>
                <td>Website Change Tracking</td>
                <td>—</td>
                <td>Included</td>
                <td>Org-Wide</td>
              </tr>
              <tr>
                <td>Developer REST API Access</td>
                <td>—</td>
                <td>Included</td>
                <td>Dedicated</td>
              </tr>
              <tr>
                <td>Cybercrime Complaint Assistant</td>
                <td>Always Free</td>
                <td>Always Free</td>
                <td>Always Free</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
