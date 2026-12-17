import {
  Landmark,
  Smartphone,
  CreditCard,
  Fish,
  KeyRound,
  Share2,
  UserX,
  MessageSquareWarning,
  ShieldAlert,
  ShoppingBag,
  Briefcase,
  TrendingUp,
  BadgeIndianRupee,
  Lock,
  Skull,
  Globe,
  UserCheck,
  HelpCircle,
} from 'lucide-react';
import './CategorySelector.css';

export const CRIME_CATEGORIES = [
  {
    id: 'financial_fraud',
    label: 'Financial Fraud',
    portalSection: 'Financial Frauds (Helpline 1930)',
    isFinancial: true,
    icon: Landmark,
    description: 'Unauthorized digital monetary theft or deceptive fund transfers.',
  },
  {
    id: 'upi_fraud',
    label: 'UPI Fraud',
    portalSection: 'Financial Frauds (UPI / E-Wallet)',
    isFinancial: true,
    icon: Smartphone,
    description: 'Fraudulent UPI collect requests, QR scams, or wallet debits.',
  },
  {
    id: 'banking_fraud',
    label: 'Banking Fraud',
    portalSection: 'Financial Frauds (Internet Banking / Card)',
    isFinancial: true,
    icon: CreditCard,
    description: 'Net-banking compromise, card skimming, or unauthorized debits.',
  },
  {
    id: 'phishing_attack',
    label: 'Phishing Attacks',
    portalSection: 'Other Cybercrimes / Financial Frauds',
    isFinancial: false,
    icon: Fish,
    description: 'Deceptive emails, SMS, or links mimicking trusted institutions.',
  },
  {
    id: 'account_hacking',
    label: 'Account Hacking',
    portalSection: 'Other Cybercrimes (Hacking)',
    isFinancial: false,
    icon: KeyRound,
    description: 'Unauthorized access to email, cloud, or personal digital accounts.',
  },
  {
    id: 'social_media_hacking',
    label: 'Social Media Hacking',
    portalSection: 'Other Cybercrimes (Unauthorized Access)',
    isFinancial: false,
    icon: Share2,
    description: 'Hijacked Instagram, WhatsApp, Facebook, X, or LinkedIn profiles.',
  },
  {
    id: 'identity_theft',
    label: 'Identity Theft',
    portalSection: 'Other Cybercrimes (Identity Theft)',
    isFinancial: false,
    icon: UserX,
    description: 'Misuse of Aadhaar, PAN, documents, or personal identity details.',
  },
  {
    id: 'cyber_harassment',
    label: 'Cyber Harassment',
    portalSection: 'Other Cybercrimes / Women & Children',
    isFinancial: false,
    icon: MessageSquareWarning,
    description: 'Persistent online intimidation, threats, or targeted abuse.',
  },
  {
    id: 'cyberbullying',
    label: 'Cyberbullying',
    portalSection: 'Crimes Against Women & Children / Other',
    isFinancial: false,
    icon: ShieldAlert,
    description: 'Repeated digital humiliation, defamation, or online stalking.',
  },
  {
    id: 'online_shopping_fraud',
    label: 'Online Shopping Fraud',
    portalSection: 'Financial Frauds (Fake E-Commerce)',
    isFinancial: true,
    icon: ShoppingBag,
    description: 'Fake seller portals or non-delivery after digital payment.',
  },
  {
    id: 'fake_job_scam',
    label: 'Fake Job Scams',
    portalSection: 'Financial Frauds (Job / Task Scams)',
    isFinancial: true,
    icon: Briefcase,
    description: 'Fraudulent recruitment offers demanding registration or task deposits.',
  },
  {
    id: 'investment_scam',
    label: 'Investment Scams',
    portalSection: 'Financial Frauds (Investment / Trading)',
    isFinancial: true,
    icon: TrendingUp,
    description: 'Fraudulent trading apps, crypto schemes, or guaranteed-return groups.',
  },
  {
    id: 'loan_app_fraud',
    label: 'Loan Application Fraud',
    portalSection: 'Financial Frauds (Loan App Frauds)',
    isFinancial: true,
    icon: BadgeIndianRupee,
    description: 'Predatory instant loan apps causing extortion or unauthorized charges.',
  },
  {
    id: 'online_blackmail',
    label: 'Online Blackmail',
    portalSection: 'Other Cybercrimes / Women & Children',
    isFinancial: false,
    icon: Lock,
    description: 'Extortion attempts threatening exposure or reputational harm.',
  },
  {
    id: 'ransomware',
    label: 'Ransomware',
    portalSection: 'Other Cybercrimes (Malware / Ransomware)',
    isFinancial: false,
    icon: Skull,
    description: 'Malicious encryption of devices or files demanding ransom.',
  },
  {
    id: 'fake_website',
    label: 'Fake Websites',
    portalSection: 'Other Cybercrimes / Financial Frauds',
    isFinancial: false,
    icon: Globe,
    description: 'Imposter websites spoofing official brands, portals, or services.',
  },
  {
    id: 'social_media_impersonation',
    label: 'Social Media Impersonation',
    portalSection: 'Other Cybercrimes (Impersonation)',
    isFinancial: false,
    icon: UserCheck,
    description: 'Fake accounts pretending to be you or someone you know.',
  },
  {
    id: 'other_cybercrime',
    label: 'Other Cybercrime',
    portalSection: 'Other Cybercrimes',
    isFinancial: false,
    icon: HelpCircle,
    description: 'Any other online security incident requiring documentation.',
  },
];

export default function CategorySelector({ selectedCategory, onSelect }) {
  return (
    <div>
      <div className="mb-4">
        <h2 className="text-xl font-bold">Step 1: Select Incident Category</h2>
        <p className="text-sm text-slate-400 mt-1">
          Choose the category that best describes what happened. Official portal section
          mappings for <code className="text-[#00D4FF]">cybercrime.gov.in</code> are shown on
          each card.
        </p>
      </div>

      <div className="ug-category-grid">
        {CRIME_CATEGORIES.map((cat) => {
          const Icon = cat.icon;
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelect(cat)}
              className={`ug-category-card ${isSelected ? 'ug-category-card--selected' : ''}`}
              aria-pressed={isSelected}
            >
              <div className="flex items-start justify-between gap-2 mb-2.5">
                <div className="ug-category-icon">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </div>
                {cat.isFinancial && (
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                    1930 Priority
                  </span>
                )}
              </div>
              <h3 className="text-sm font-semibold text-slate-100 text-left">{cat.label}</h3>
              <p className="text-xs text-slate-400 text-left mt-1 leading-relaxed">
                {cat.description}
              </p>
              <span className="text-[11px] font-mono text-cyan-300/80 text-left mt-2.5 block">
                Portal: {cat.portalSection}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
