import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BookOpen, Search, ArrowLeft, ExternalLink, ShieldCheck } from 'lucide-react';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './Awareness.css';

const ARTICLES = [
  {
    slug: 'phishing-awareness',
    title: 'Phishing Awareness: How Deceptive Links Mimic Trusted Sites',
    category: 'Phishing',
    summary:
      'Learn how attackers craft lookalike domains, urgent lures, and fake login forms—and how to verify URLs safely.',
    points: [
      'Inspect the registered domain right before the first single slash (/), not subdomain words before it.',
      'Be cautious of urgent account-suspension messages demanding immediate sign-in.',
      'Navigate to banking or government sites using saved bookmarks rather than SMS or email links.',
    ],
    source: 'CERT-In & National Cyber Crime Reporting Portal Security Advisories',
  },
  {
    slug: 'safe-online-banking',
    title: 'Safe Online Banking Practices',
    category: 'Banking & UPI',
    summary:
      'Practical safeguards for net-banking sessions, cards, and official bank alerts.',
    points: [
      'Verify the bank’s official domain and avoid accessing internet banking over untrusted public Wi-Fi.',
      'Never share OTPs, ATM PINs, CVVs, or net-banking passwords with callers claiming to be bank staff.',
      'Enable instant SMS and email transaction alerts with low daily transfer thresholds.',
    ],
    source: 'Reserve Bank of India (RBI) Consumer Awareness Guidance',
  },
  {
    slug: 'upi-fraud-prevention',
    title: 'UPI Fraud Prevention: Collect Requests & QR Code Scams',
    category: 'Banking & UPI',
    summary:
      'Understand why entering a UPI PIN sends money rather than receiving it.',
    points: [
      'You never need to enter your UPI PIN or scan a QR code to receive money.',
      'Always read the payer/payee prompt carefully before approving a collect request.',
      'For unauthorized UPI debits in India, call 1930 immediately and report to your UPI app/bank.',
    ],
    source: 'NPCI & I4C Cyber Dost Advisories',
  },
  {
    slug: 'password-security',
    title: 'Password Security & Passphrase Hygiene',
    category: 'Account Security',
    summary:
      'Why unique long passphrases stop credential-stuffing attacks across websites.',
    points: [
      'Never reuse the same password between email, banking, and social accounts.',
      'Prefer unique 12+ character passphrases managed in a reputable password manager.',
      'Change passwords immediately if a service reports a breach or unauthorized login.',
    ],
    source: 'NIST SP 800-63B Digital Identity Guidelines',
  },
  {
    slug: 'two-factor-authentication',
    title: 'Two-Factor Authentication (2FA)',
    category: 'Account Security',
    summary:
      'Add a second verification factor beyond passwords to protect critical accounts.',
    points: [
      'Prefer authenticator apps or hardware security keys over SMS OTP where supported.',
      'Store backup recovery codes offline in a secure location.',
      'Never read aloud or forward 2FA codes to anyone.',
    ],
    source: 'CERT-In Best Practices',
  },
  {
    slug: 'social-engineering',
    title: 'Recognising Social Engineering & Impersonation',
    category: 'Scam Prevention',
    summary:
      'Spot psychological pressure tactics used in fake support, courier, or "digital arrest" calls.',
    points: [
      'Government, police, and court agencies do not conduct arrests or demand bail transfers over video calls.',
      'Verify unexpected caller claims independently through official published helpline numbers.',
      'Pause when pressured with secrecy or artificial countdowns.',
    ],
    source: 'Ministry of Home Affairs (I4C) Public Advisories',
  },
  {
    slug: 'fake-job-scams',
    title: 'Fake Job & Part-Time Task Scams',
    category: 'Scam Prevention',
    summary:
      'Avoid fraudulent recruitment portals and prepaid review/task deposit schemes.',
    points: [
      'Legitimate employers do not ask candidates to pay refundable deposits or "task activation fees".',
      'Check recruiter domains against the company’s official careers page.',
    ],
    source: 'I4C Cybercrime Awareness Bulletins',
  },
  {
    slug: 'investment-scams',
    title: 'Investment & Fraudulent Trading App Scams',
    category: 'Scam Prevention',
    summary:
      'Identify unregulated trading groups promising guaranteed daily returns.',
    points: [
      'Verify broker/advisor registration directly on SEBI’s official website before investing.',
      'Be wary of unverified APK downloads shared via messaging groups.',
    ],
    source: 'SEBI & RBI Investor Caution Notices',
  },
  {
    slug: 'account-recovery',
    title: 'Account Recovery Checklist',
    category: 'Incident Response',
    summary:
      'Step-by-step recovery actions if your email or social media account is compromised.',
    points: [
      'Use the platform’s official recovery page immediately and revoke unknown active sessions.',
      'Check email forwarding rules and connected third-party apps.',
      'Alert trusted contacts so attackers cannot impersonate you to borrow money.',
    ],
    source: 'CERT-In Incident Response Guidance',
  },
  {
    slug: 'social-media-security',
    title: 'Social Media Security & Privacy Settings',
    category: 'Account Security',
    summary:
      'Lock down public profile data and prevent account hijacking or impersonation.',
    points: [
      'Enable app-based 2FA and login alerts on all social platforms.',
      'Avoid clicking unverified copyright-strike or verification-badge DMs.',
    ],
    source: 'CERT-In Social Media Safety Guidelines',
  },
  {
    slug: 'online-shopping-safety',
    title: 'Online Shopping Safety',
    category: 'Scam Prevention',
    summary:
      'Verify unfamiliar e-commerce storefronts before paying online.',
    points: [
      'Cross-check seller contact info, return policies, and domain age for steeply discounted offers.',
      'Avoid direct bank transfers to personal UPI IDs for unknown merchant websites.',
    ],
    source: 'National Consumer Helpline & I4C Advisories',
  },
  {
    slug: 'after-cyberattack',
    title: 'What to Do Immediately After a Cyberattack',
    category: 'Incident Response',
    summary:
      'Calm, practical first steps to limit damage and preserve digital evidence.',
    points: [
      'Disconnect compromised devices if ransomware or active remote control is suspected.',
      'Preserve screenshots, URLs, bank statements, and SMS headers without editing originals.',
      'Report financial loss immediately via 1930 and file formally on cybercrime.gov.in.',
    ],
    source: 'I4C / CERT-In Citizen Guidance',
  },
  {
    slug: 'how-to-report-cybercrime',
    title: 'How to Report Cybercrime in India',
    category: 'Incident Response',
    summary:
      'Understand when to dial 1930 and how to prepare evidence for cybercrime.gov.in.',
    points: [
      'For financial cyber fraud, call 1930 first during the golden hour so banks can attempt a lien.',
      'Organise dates, UTR numbers, suspect handles, and SHA-256 evidence hashes before filing.',
      'Submit directly on https://cybercrime.gov.in/ and save your official acknowledgement number.',
    ],
    source: 'National Cyber Crime Reporting Portal (https://cybercrime.gov.in/)',
  },
];

const CATEGORIES = ['All', 'Phishing', 'Banking & UPI', 'Account Security', 'Scam Prevention', 'Incident Response'];

export default function Awareness() {
  const { slug } = useParams();
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const activeArticle = slug ? ARTICLES.find((a) => a.slug === slug) : null;

  useDocumentTitle(
    activeArticle ? activeArticle.title : 'Cybersecurity Awareness',
    'Beginner-friendly guides on phishing, UPI safety, password hygiene, and cybercrime reporting.'
  );

  const filtered = useMemo(() => {
    return ARTICLES.filter((article) => {
      const matchesCat =
        selectedCategory === 'All' || article.category === selectedCategory;
      const q = search.trim().toLowerCase();
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.summary.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [search, selectedCategory]);

  if (activeArticle) {
    return (
      <div className="ug-container ug-awareness-page">
        <Link
          to="/awareness"
          className="inline-flex items-center gap-2 text-sm text-[#00D4FF] mb-6 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          All Awareness Guides
        </Link>

        <article className="ug-card p-6 sm:p-8 max-w-3xl">
          <span className="ug-badge mb-3">{activeArticle.category}</span>
          <h1 className="text-2xl sm:text-3xl font-bold mb-3">{activeArticle.title}</h1>
          <p className="text-slate-300 mb-6">{activeArticle.summary}</p>

          <h2 className="text-lg font-semibold mb-3">Key Protective Steps</h2>
          <ul className="space-y-3 mb-6">
            {activeArticle.points.map((pt) => (
              <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-200">
                <ShieldCheck className="w-4 h-4 text-[#22C55E] shrink-0 mt-1" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-[#243247] text-xs text-slate-400 flex flex-wrap items-center justify-between gap-3">
            <span>Reference: {activeArticle.source}</span>
            <a
              href="https://cybercrime.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#00D4FF] hover:underline"
            >
              cybercrime.gov.in
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="ug-container ug-awareness-page space-y-6">
      <header>
        <span className="ug-badge mb-3">
          <BookOpen className="w-3.5 h-3.5" />
          Citizen Cyber Education
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold">Cybersecurity Awareness</h1>
        <p className="text-slate-400 mt-2 max-w-2xl text-sm sm:text-base">
          Beginner-friendly guides covering phishing links, UPI safety, account recovery,
          and official reporting steps.
        </p>
      </header>

      <div className="ug-card p-4 flex flex-wrap gap-3 items-center justify-between">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search awareness guides..."
            className="ug-input pl-9"
            aria-label="Search awareness guides"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`ug-cat-pill ${
                selectedCategory === cat ? 'ug-cat-pill--active' : ''
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="ug-awareness-grid">
        {filtered.map((article) => (
          <Link
            key={article.slug}
            to={`/awareness/${article.slug}`}
            className="ug-card ug-card-interactive p-5 flex flex-col"
          >
            <span className="text-[11px] font-mono uppercase text-[#00D4FF] mb-2">
              {article.category}
            </span>
            <h2 className="text-lg font-semibold text-slate-100 mb-2">
              {article.title}
            </h2>
            <p className="text-sm text-slate-400 flex-1">{article.summary}</p>
            <span className="text-xs font-semibold text-[#00D4FF] mt-4">
              Read Guide →
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
