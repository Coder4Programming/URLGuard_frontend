import { useParams } from 'react-router-dom';
import { ArrowLeft, FileText } from 'lucide-react';
import BackendNoticeBanner from '../../components/common/BackendNoticeBanner';
import Button from '../../components/common/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './ComplaintDetails.css';

export default function ComplaintDetails() {
  const { id } = useParams();
  useDocumentTitle(`Complaint ${id}`, 'Inspect and export your saved complaint draft.');

  return (
    <div className="ug-complaint-details-page space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button to="/my-complaints" variant="secondary" size="sm">
            <ArrowLeft className="w-4 h-4" />
            My Complaints
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Complaint Draft Details</h1>
            <p className="text-xs font-mono text-slate-400">Draft ID: {id}</p>
          </div>
        </div>
      </div>

      <BackendNoticeBanner
        title="Complaint Detail & Export Route Ready"
        description="View full complaint sections, update user-recorded official acknowledgement numbers, and download PDF/DOCX packages once Phase 6 is active."
        phaseHint="Endpoints: GET /api/complaints/:id, /pdf, /docx"
      />

      <div className="ug-card p-8 text-center">
        <FileText className="w-10 h-10 text-[#00D4FF] mx-auto mb-3" />
        <h2 className="text-lg font-semibold">Draft &ldquo;{id}&rdquo; Not Found in Phase 1</h2>
        <p className="text-sm text-slate-400 max-w-md mx-auto mt-2">
          Create and download local text drafts immediately in the Cybercrime Reporting
          Assistant, or connect Phase 6 backend storage for persistent drafts.
        </p>
      </div>
    </div>
  );
}
