import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import Button from '../../components/common/Button';
import BackendNoticeBanner from '../../components/common/BackendNoticeBanner';
import { useToast } from '../../context/ToastContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './ResetPassword.css';

export default function ResetPassword() {
  useDocumentTitle('Reset Password', 'Set a new password for your URLGuard account.');
  const [searchParams] = useSearchParams();
  const [token, setToken] = useState(searchParams.get('token') || '');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const { showToast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!token.trim()) {
      showToast('A valid reset token is required.', 'warning');
      return;
    }
    if (password.length < 8 || password !== confirm) {
      showToast('Passwords must match and be at least 8 characters.', 'warning');
      return;
    }
    showToast('Password reset verification connects in Phase 3 (POST /api/auth/reset-password).', 'info');
  };

  return (
    <div className="ug-container ug-reset-page">
      <div className="ug-reset-wrap">
        <div className="ug-card ug-reset-card">
          <div className="text-center mb-5">
            <div className="ug-reset-icon mx-auto mb-3">
              <ShieldCheck className="w-5 h-5 text-[#00D4FF]" />
            </div>
            <h1 className="text-2xl font-bold">Set New Password</h1>
            <p className="text-sm text-slate-400 mt-1">
              Complete your password reset using the verification token.
            </p>
          </div>

          <div className="mb-5">
            <BackendNoticeBanner
              title="Reset Verification Connects in Phase 3"
              phaseHint="Endpoint: POST /api/auth/reset-password"
            />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="reset-token" className="ug-label">
                Reset Token
              </label>
              <input
                id="reset-token"
                type="text"
                className="ug-input font-mono"
                value={token}
                onChange={(e) => setToken(e.target.value)}
                placeholder="Paste reset token"
              />
            </div>

            <div>
              <label htmlFor="reset-pass" className="ug-label">
                New Password
              </label>
              <input
                id="reset-pass"
                type="password"
                className="ug-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 8 characters"
              />
            </div>

            <div>
              <label htmlFor="reset-confirm" className="ug-label">
                Confirm New Password
              </label>
              <input
                id="reset-confirm"
                type="password"
                className="ug-input"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Re-enter new password"
              />
            </div>

            <Button type="submit" variant="primary" className="w-full">
              Update Password
            </Button>
          </form>

          <p className="text-center text-xs text-slate-400 mt-6">
            <Link to="/login" className="text-[#00D4FF] hover:underline">
              Return to Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
