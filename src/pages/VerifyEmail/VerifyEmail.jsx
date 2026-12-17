import { Link, useSearchParams } from 'react-router-dom';
import { MailCheck } from 'lucide-react';
import Button from '../../components/common/Button';
import BackendNoticeBanner from '../../components/common/BackendNoticeBanner';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './VerifyEmail.css';

export default function VerifyEmail() {
  useDocumentTitle('Email Verification', 'Verify your URLGuard email address.');
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  return (
    <div className="ug-container ug-verify-page">
      <div className="ug-verify-wrap">
        <div className="ug-card p-8 text-center space-y-5">
          <div className="ug-verify-icon mx-auto">
            <MailCheck className="w-6 h-6 text-[#00D4FF]" />
          </div>
          <h1 className="text-2xl font-bold">Email Verification</h1>
          <p className="text-sm text-slate-300">
            {token
              ? `Verification token detected (${token.slice(0, 8)}...). Server-side verification activates in Phase 3.`
              : 'Check your inbox for the verification link sent after registration.'}
          </p>

          <BackendNoticeBanner
            title="Email Token Verification Connects in Phase 3"
            phaseHint="Backend auth verification handler"
          />

          <div className="flex justify-center gap-3 pt-2">
            <Button to="/login" variant="primary">
              Go to Sign In
            </Button>
            <Link to="/" className="ug-btn ug-btn--secondary ug-btn--md">
              Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
