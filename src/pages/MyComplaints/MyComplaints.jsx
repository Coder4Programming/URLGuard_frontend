import { FilePlus2, FolderLock } from 'lucide-react';
import BackendNoticeBanner from '../../components/common/BackendNoticeBanner';
import Button from '../../components/common/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './MyComplaints.css';

const STATUS_FILTERS = [
  'All',
  'Draft',
  'Ready for Review',
  'Ready for Submission',
  'User-Reported Submission',
];

export default function MyComplaints() {
  useDocumentTitle('My Complaints', 'Manage your private cybercrime complaint drafts.');

  const complaints = []; // Loads from GET /api/complaints in Phase 6

  return (
    <div className="ug-my-complaints-page space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">My Complaints</h1>
          <p className="text-sm text-slate-400 mt-1">
            Private workspace for saved complaint drafts, readiness scores, and
            user-recorded official acknowledgement numbers.
          </p>
        </div>

        <Button to="/report-cybercrime" variant="primary" size="sm">
          <FilePlus2 className="w-4 h-4" />
          New Complaint Draft
        </Button>
      </div>

      <BackendNoticeBanner
        title="Private Complaint Persistence Connects in Phase 6"
        description="Complaint drafts are owner-restricted. URLGuard never fabricates official police tracking statuses."
        phaseHint="Endpoints: GET /api/complaints, PATCH /api/complaints/:id, DELETE /api/complaints/:id"
      />

      <div className="flex flex-wrap gap-2">
        {STATUS_FILTERS.map((status) => (
          <span key={status} className="ug-status-chip">
            {status}
          </span>
        ))}
      </div>

      {complaints.length === 0 && (
        <div className="ug-card p-10 text-center">
          <FolderLock className="w-10 h-10 text-[#00D4FF] mx-auto mb-3" />
          <h2 className="text-lg font-semibold">No Saved Complaint Drafts Yet</h2>
          <p className="text-sm text-slate-400 max-w-md mx-auto mt-2 mb-5">
            Start preparing a structured complaint draft with local SHA-256 evidence
            indexing using the Cybercrime Reporting Assistant.
          </p>
          <Button to="/report-cybercrime" variant="primary">
            Open Reporting Assistant
          </Button>
        </div>
      )}
    </div>
  );
}
