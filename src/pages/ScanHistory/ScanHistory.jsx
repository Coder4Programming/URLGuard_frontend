import { useState } from 'react';
import { Search, Calendar, Filter, ScanSearch } from 'lucide-react';
import BackendNoticeBanner from '../../components/common/BackendNoticeBanner';
import Button from '../../components/common/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './ScanHistory.css';

export default function ScanHistory() {
  useDocumentTitle('Scan History', 'Search and filter your saved URLGuard scan reports.');

  const [query, setQuery] = useState('');
  const [riskFilter, setRiskFilter] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [page, setPage] = useState(1);

  const scans = []; // Populated from GET /api/scans in Phase 2

  return (
    <div className="ug-history-page space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Scan History</h1>
          <p className="text-sm text-slate-400 mt-1">
            Private, owner-restricted archive of your submitted URL inspections.
          </p>
        </div>
        <Button to="/scanner" variant="primary" size="sm">
          <ScanSearch className="w-4 h-4" />
          Scan New URL
        </Button>
      </div>

      <BackendNoticeBanner
        title="Authenticated History Storage Pending Phase 2"
        description="Users can access only their own scan records via ownership-enforced API endpoints."
        phaseHint="Endpoints: GET /api/scans, GET /api/scans/:id/report, DELETE /api/scans/:id"
      />

      <div className="ug-card p-4 ug-history-filters">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by URL or domain..."
            className="ug-input pl-9"
            aria-label="Search scan history"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value)}
            className="ug-input w-auto"
            aria-label="Filter by risk category"
          >
            <option value="all">All Risk Categories</option>
            <option value="high">High Risk</option>
            <option value="medium">Medium Risk</option>
            <option value="low">Low Risk</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-slate-400" />
          <input
            type="date"
            value={dateFrom}
            onChange={(e) => setDateFrom(e.target.value)}
            className="ug-input w-auto"
            aria-label="Filter from date"
          />
        </div>
      </div>

      <div className="ug-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="ug-table">
            <thead>
              <tr>
                <th>URL &amp; Domain</th>
                <th>Risk Score</th>
                <th>Evidence Score</th>
                <th>Category</th>
                <th>Scan Date</th>
                <th>Duration</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {scans.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center py-12 text-slate-400">
                    No scan records stored in MongoDB yet. Once connected, your scans will
                    appear here with View, Download Report, and Delete controls.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="ug-table-pagination">
          <span className="text-xs text-slate-400 font-mono">Page {page} of 1</span>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </Button>
            <Button type="button" variant="secondary" size="sm" disabled>
              Next
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
