import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Lock, LogIn, ShieldCheck } from 'lucide-react';
import Button from '../../components/common/Button';
import BackendNoticeBanner from '../../components/common/BackendNoticeBanner';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './Login.css';

export default function Login() {
  useDocumentTitle('Sign In', 'Sign in to your URLGuard workspace.');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { signInPreview } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Please enter both your email address and password.');
      return;
    }
    setError('');
    await signInPreview({ email: email.trim(), role: 'user' });
    showToast(
      'Signed in using Phase 1 UI preview session (real JWT auth connects in Phase 3).',
      'info'
    );
    navigate(redirectTo, { replace: true });
  };

  const handlePreviewRole = async (role) => {
    await signInPreview({
      email: role === 'admin' ? 'admin-preview@urlguard.local' : 'analyst-preview@urlguard.local',
      name: role === 'admin' ? 'Admin Preview' : 'Analyst Preview',
      role,
    });
    showToast(`Entered Phase 1 ${role} UI preview session.`, 'info');
    navigate(role === 'admin' ? '/admin' : '/dashboard', { replace: true });
  };

  return (
    <div className="ug-container ug-auth-page">
      <div className="ug-auth-wrap">
        <div className="ug-card ug-auth-card">
          <div className="text-center mb-6">
            <div className="ug-auth-icon mx-auto mb-3">
              <Lock className="w-5 h-5 text-[#00D4FF]" />
            </div>
            <h1 className="text-2xl font-bold">Sign In to URLGuard</h1>
            <p className="text-sm text-slate-400 mt-1">
              Access your security dashboard, scan history, and saved complaint drafts.
            </p>
          </div>

          <div className="mb-5">
            <BackendNoticeBanner
              title="Phase 1 UI Preview Auth"
              description="JWT, bcrypt verification, HTTP-only cookies, and rate limiting connect in Phase 3."
              phaseHint="Endpoint: POST /api/auth/login"
            />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {error && (
              <div className="p-3 rounded-lg border border-red-500/40 bg-red-500/10 text-xs text-red-300" role="alert">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="login-email" className="ug-label">
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                className="ug-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="login-password" className="ug-label mb-0">
                  Password
                </label>
                <Link
                  to="/forgot-password"
                  className="text-xs text-[#00D4FF] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <input
                id="login-password"
                type="password"
                className="ug-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                autoComplete="current-password"
              />
            </div>

            <Button type="submit" variant="primary" className="w-full">
              <LogIn className="w-4 h-4" />
              Sign In (Preview Session)
            </Button>
          </form>

          <div className="ug-preview-divider">
            <span>Inspect Protected Layouts (Phase 1 Preview)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => handlePreviewRole('user')}
            >
              <ShieldCheck className="w-4 h-4 text-[#00D4FF]" />
              Preview User Dashboard
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => handlePreviewRole('admin')}
            >
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              Preview Admin Console
            </Button>
          </div>

          <p className="text-center text-xs text-slate-400 mt-6">
            New to URLGuard?{' '}
            <Link to="/register" className="text-[#00D4FF] font-semibold hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
