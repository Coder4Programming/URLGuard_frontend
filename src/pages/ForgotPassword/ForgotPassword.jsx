import { useState } from 'react';
import { Link } from 'react-router-dom';
import { KeyRound } from 'lucide-react';
import Button from '../../components/common/Button';
import BackendNoticeBanner from '../../components/common/BackendNoticeBanner';
import { useToast } from '../../context/ToastContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './ForgotPassword.css';

export default function ForgotPassword() {
  useDocumentTitle('Forgot Password', 'Recover access to your URLGuard account.');
  const [email, setEmail] = useState('');
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      showToast('Please enter your registered email address.', 'warning');
      return;
    }
    showToast(
      'Password recovery email dispatch connects in Phase 3 (POST /api/auth/forgot-password).',
      'info'
    );
  };

  return (
    <div className="ug-container ug-forgot-page">
      <div className="ug-forgot-wrap">
        <div className="ug-card ug-forgot-card">
          <div className="text-center mb-5">
            <div className="ug-forgot-icon mx-auto mb-3">
              <KeyRound className="w-5 h-5 text-[#00D4FF]" />
            </div>
            <h1 className="text-2xl font-bold">Password Recovery</h1>
            <p className="text-sm text-slate-400 mt-1">
              Request a time-limited password reset link for your account.
            </p>
          </div>

          <div className="mb-5">
            <BackendNoticeBanner
              title="Recovery Token Service Connects in Phase 3"
              phaseHint="Endpoint: POST /api/auth/forgot-password"
            />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="forgot-email" className="ug-label">
                Registered Email Address
              </label>
              <input
                id="forgot-email"
                type="email"
                className="ug-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
              />
            </div>

            <Button type="submit" variant="primary" className="w-full">
              Send Recovery Link
            </Button>
          </form>

          <div className="flex items-center justify-between text-xs text-slate-400 mt-6">
            <Link to="/login" className="text-[#00D4FF] hover:underline">
              Back to Sign In
            </Link>
            <Link to="/reset-password" className="text-slate-300 hover:underline">
              Have a reset token?
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
