import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import Button from '../../components/common/Button';
import BackendNoticeBanner from '../../components/common/BackendNoticeBanner';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './Register.css';

export default function Register() {
  useDocumentTitle('Create Account', 'Register for a free URLGuard account.');
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptedPolicy: false,
  });
  const [error, setError] = useState('');
  const { signInPreview } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      setError('Full name and email address are required.');
      return;
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!form.acceptedPolicy) {
      setError('Please accept the Privacy Policy and Terms of Service.');
      return;
    }

    setError('');
    await signInPreview({ email: form.email.trim(), name: form.name.trim(), role: 'user' });
    showToast(
      'Preview workspace created locally (real bcrypt registration connects in Phase 3).',
      'info'
    );
    navigate('/dashboard');
  };

  return (
    <div className="ug-container ug-register-page">
      <div className="ug-register-wrap">
        <div className="ug-card ug-register-card">
          <div className="text-center mb-6">
            <div className="ug-register-icon mx-auto mb-3">
              <UserPlus className="w-5 h-5 text-[#00D4FF]" />
            </div>
            <h1 className="text-2xl font-bold">Create URLGuard Account</h1>
            <p className="text-sm text-slate-400 mt-1">
              Start free with phishing scans and cybercrime documentation support.
            </p>
          </div>

          <div className="mb-5">
            <BackendNoticeBanner
              title="Registration API Connects in Phase 3"
              description="Password hashing (bcrypt), email verification tokens, and MongoDB user records activate in Phase 3."
              phaseHint="Endpoint: POST /api/auth/register"
            />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {error && (
              <div className="p-3 rounded-lg border border-red-500/40 bg-red-500/10 text-xs text-red-300" role="alert">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="reg-name" className="ug-label">
                Full Name
              </label>
              <input
                id="reg-name"
                type="text"
                className="ug-input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
              />
            </div>

            <div>
              <label htmlFor="reg-email" className="ug-label">
                Email Address
              </label>
              <input
                id="reg-email"
                type="email"
                className="ug-input"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="reg-pass" className="ug-label">
                Password (min. 8 characters)
              </label>
              <input
                id="reg-pass"
                type="password"
                className="ug-input"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Create a strong password"
              />
            </div>

            <div>
              <label htmlFor="reg-confirm" className="ug-label">
                Confirm Password
              </label>
              <input
                id="reg-confirm"
                type="password"
                className="ug-input"
                value={form.confirmPassword}
                onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                placeholder="Re-enter password"
              />
            </div>

            <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-300">
              <input
                type="checkbox"
                checked={form.acceptedPolicy}
                onChange={(e) => setForm({ ...form, acceptedPolicy: e.target.checked })}
                className="mt-0.5 accent-[#00D4FF]"
              />
              <span>
                I agree to the{' '}
                <Link to="/terms" className="text-[#00D4FF] underline">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link to="/privacy" className="text-[#00D4FF] underline">
                  Privacy Policy
                </Link>
                .
              </span>
            </label>

            <Button type="submit" variant="primary" className="w-full">
              Create Free Account
            </Button>
          </form>

          <p className="text-center text-xs text-slate-400 mt-6">
            Already registered?{' '}
            <Link to="/login" className="text-[#00D4FF] font-semibold hover:underline">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
