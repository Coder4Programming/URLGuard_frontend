import { PhoneCall, ExternalLink, AlertTriangle } from 'lucide-react';
import Button from '../common/Button';
import './EmergencyBanner.css';

export default function EmergencyBanner() {
  return (
    <section className="ug-emergency-section">
      <div className="ug-container">
        <div className="ug-emergency-card">
          <div className="flex items-start gap-4">
            <div className="ug-emergency-icon">
              <AlertTriangle className="w-6 h-6 text-amber-400" aria-hidden="true" />
            </div>
            <div>
              <span className="text-xs font-mono uppercase tracking-wider text-amber-300 font-semibold">
                Immediate Cyber Fraud Response (India)
              </span>
              <h2 className="text-2xl font-bold mt-1 mb-2">
                Experienced Online Financial Fraud? Act Immediately.
              </h2>
              <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
                For financial cyber fraud in India, do not wait to finish a draft form. Call
                the official national cyber financial fraud helpline{' '}
                <strong className="text-white font-mono">1930</strong> immediately, notify
                your bank or payment provider, preserve transaction UTR references, and submit
                your formal report on the Government of India&apos;s National Cyber Crime
                Reporting Portal.
              </p>
              <p className="text-xs text-slate-400 mt-2">
                Never share passwords, OTPs, ATM PINs, or CVVs with anyone. URLGuard is an
                independent assistance tool, not an official government portal.
              </p>
            </div>
          </div>

          <div className="ug-emergency-actions">
            <a
              href="tel:1930"
              className="ug-emergency-helpline"
              aria-label="Call Indian Cyber Fraud Helpline 1930"
            >
              <PhoneCall className="w-4 h-4" />
              Helpline: 1930
            </a>

            <a
              href="https://cybercrime.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="ug-emergency-portal"
            >
              Open cybercrime.gov.in
              <ExternalLink className="w-4 h-4" />
            </a>

            <Button to="/report-cybercrime" variant="secondary" size="md">
              Prepare Complaint Draft
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
