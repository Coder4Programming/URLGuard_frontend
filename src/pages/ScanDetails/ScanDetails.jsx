import { useParams } from 'react-router-dom';
import { ArrowLeft, FileBarChart2 } from 'lucide-react';
import BackendNoticeBanner from '../../components/common/BackendNoticeBanner';
import Button from '../../components/common/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './ScanDetails.css';

export default function ScanDetails() {
  const { id } = useParams();
  useDocumentTitle(`Scan Report ${id}`, 'Detailed URLGuard scan evidence report.');

  return (
    <div className="ug-scan-details-page space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Button to="/history" variant="secondary" size="sm">
            <ArrowLeft className="w-4 h-4" />
            Back to History
          </Button>
          <div>
            <h1 className="text-2xl font-bold">Detailed Scan Report</h1>
            <p className="text-xs font-mono text-slate-400">Record ID: {id}</p>
          </div>
        </div>

        <Button to="/scanner" variant="primary" size="sm">
          Run New Scan
        </Button>
      </div>

      <BackendNoticeBanner
        title="Persisted Scan Detail Route Ready"
        description={`Detailed DNS, TLS, redirect chain, explainable SHAP/reason vectors, and PDF export for scan "${id}" load once Phase 2 & Phase 5 are connected.`}
        phaseHint="Endpoint: GET /api/scans/:id & GET /api/scans/:id/report"
      />

      <div className="ug-card p-8 text-center">
        <FileBarChart2 className="w-10 h-10 text-[#00D4FF] mx-auto mb-3" />
        <h2 className="text-lg font-semibold">No Stored Scan Found for ID &ldquo;{id}&rdquo;</h2>
        <p className="text-sm text-slate-400 max-w-lg mx-auto mt-2">
          In Phase 1, live lexical previews are displayed directly on the URL Scanner page.
          Database-backed report links become active in Phase 2.
        </p>
      </div>
    </div>
  );
}
