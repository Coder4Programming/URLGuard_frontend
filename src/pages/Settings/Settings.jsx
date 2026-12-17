import { useState } from 'react';
import { Settings as SettingsIcon, Trash2, Save } from 'lucide-react';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import BackendNoticeBanner from '../../components/common/BackendNoticeBanner';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './Settings.css';

export default function Settings() {
  useDocumentTitle('Account Settings', 'Manage your URLGuard profile, preferences, and account deletion.');
  const { user, logout } = useAuth();
  const { showToast } = useToast();

  const [name, setName] = useState(user?.name || '');
  const [defaultScanMode, setDefaultScanMode] = useState('adaptive');
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    showToast('Settings saved locally (MongoDB persistence connects in Phase 3).', 'info');
  };

  const handleDeleteAccount = () => {
    setDeleteModalOpen(false);
    logout();
    showToast('Preview session cleared (account deletion endpoint: DELETE /api/users/account).', 'info');
  };

  return (
    <div className="ug-settings-page space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2.5">
          <SettingsIcon className="w-6 h-6 text-[#00D4FF]" />
          Account Settings
        </h1>
        <p className="text-sm text-slate-400 mt-1">
          Configure profile details, default scanner preferences, and data retention controls.
        </p>
      </div>

      <BackendNoticeBanner
        title="Settings Persistence Connects in Phase 3"
        phaseHint="Endpoints: GET /api/users/settings, PATCH /api/users/settings, DELETE /api/users/account"
      />

      <form onSubmit={handleSave} className="ug-card p-6 space-y-4">
        <h2 className="text-lg font-semibold">Profile &amp; Scanner Preferences</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="set-name" className="ug-label">
              Display Name
            </label>
            <input
              id="set-name"
              type="text"
              className="ug-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="set-email" className="ug-label">
              Email Address
            </label>
            <input
              id="set-email"
              type="email"
              className="ug-input opacity-70"
              value={user?.email || ''}
              disabled
            />
          </div>

          <div>
            <label htmlFor="set-scanMode" className="ug-label">
              Default Scan Mode
            </label>
            <select
              id="set-scanMode"
              className="ug-input"
              value={defaultScanMode}
              onChange={(e) => setDefaultScanMode(e.target.value)}
            >
              <option value="adaptive">Adaptive (Stage 1 + Deep Scan)</option>
              <option value="basic">Basic (Stage 1 URL Only)</option>
            </select>
          </div>
        </div>

        <Button type="submit" variant="primary" size="sm">
          <Save className="w-4 h-4" />
          Save Preferences
        </Button>
      </form>

      <section className="ug-card p-6 border-red-500/30">
        <h2 className="text-lg font-semibold text-red-300">Data Retention &amp; Account Deletion</h2>
        <p className="text-sm text-slate-400 mt-1 mb-4">
          Permanently remove your account, saved scan history, API keys, and complaint
          drafts from URLGuard storage.
        </p>
        <Button
          type="button"
          variant="danger"
          size="sm"
          onClick={() => setDeleteModalOpen(true)}
        >
          <Trash2 className="w-4 h-4" />
          Delete Account
        </Button>
      </section>

      <Modal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        title="Confirm Account Deletion"
        footer={
          <>
            <Button type="button" variant="ghost" onClick={() => setDeleteModalOpen(false)}>
              Cancel
            </Button>
            <Button type="button" variant="danger" onClick={handleDeleteAccount}>
              Confirm Delete
            </Button>
          </>
        }
      >
        <p className="text-sm text-slate-300">
          Are you sure you want to delete your account and associated drafts? This action
          cannot be undone once backend persistence is active.
        </p>
      </Modal>
    </div>
  );
}
