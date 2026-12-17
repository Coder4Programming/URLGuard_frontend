import { Link } from 'react-router-dom';
import { ExternalLink, PhoneCall, ShieldAlert } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="ug-footer">
      <div className="ug-container ug-footer-grid">
        <div className="ug-footer-brand">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-3">
            <img src="/logo.svg" alt="" className="w-8 h-8" />
            <span className="font-heading font-bold text-lg text-slate-50">
              URL<span className="text-[#00D4FF]">Guard</span>
            </span>
          </Link>
          <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
            Evidence-Aware Adaptive AI Framework for Phishing URL Detection, Threat
            Intelligence, and Cybercrime Complaint Preparation.
          </p>
          <p className="mt-3 text-xs font-mono text-cyan-300/90">
            Think Before You Click. · Detect. Protect. Report.
          </p>
        </div>

        <div>
          <h3 className="ug-footer-heading">Platform</h3>
          <ul className="ug-footer-list">
            <li><Link to="/scanner">URL Scanner</Link></li>
            <li><Link to="/threat-intelligence">Threat Intelligence</Link></li>
            <li><Link to="/report-cybercrime">Report Cybercrime</Link></li>
            <li><Link to="/awareness">Cybersecurity Awareness</Link></li>
            <li><Link to="/pricing">Pricing Plans</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="ug-footer-heading">Research &amp; Docs</h3>
          <ul className="ug-footer-list">
            <li><Link to="/research">Research Overview (ICIDACT 2026)</Link></li>
            <li><Link to="/developers">Developer API Docs</Link></li>
            <li><Link to="/about">About URLGuard</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="ug-footer-heading">Official Resources &amp; Legal</h3>
          <ul className="ug-footer-list">
            <li>
              <a
                href="https://cybercrime.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#00D4FF]"
              >
                National Cyber Crime Portal
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </li>
            <li className="inline-flex items-center gap-1.5 text-amber-300 text-sm">
              <PhoneCall className="w-3.5 h-3.5" />
              Financial Fraud Helpline (India): 1930
            </li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms of Service</Link></li>
          </ul>
        </div>
      </div>

      <div className="ug-footer-bottom">
        <div className="ug-container flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>© {year} URLGuard. Independent cybersecurity analysis &amp; complaint preparation platform.</p>
          <p className="inline-flex items-center gap-1.5 text-slate-400">
            <ShieldAlert className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            Not affiliated with any government or law enforcement agency.
          </p>
        </div>
      </div>
    </footer>
  );
}
