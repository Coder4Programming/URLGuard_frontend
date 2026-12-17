import { Link } from 'react-router-dom';
import {
  ScanSearch,
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  FileWarning,
  History,
  KeyRound,
  Radar,
} from 'lucide-react';
import StatCard from '../../components/dashboard/StatCard';
import RiskChart from '../../components/dashboard/RiskChart';
import ActivityChart from '../../components/dashboard/ActivityChart';
import BackendNoticeBanner from '../../components/common/BackendNoticeBanner';
import Button from '../../components/common/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './Dashboard.css';

export default function Dashboard() {
  useDocumentTitle('Dashboard', 'URLGuard user security workspace overview.');

  // Real database statistics connect in Phase 2/3 (/api/dashboard/stats)
  const stats = {
    totalScans: 0,
    highRisk: 0,
    mediumRisk: 0,
    lowRisk: 0,
    evidenceAverage: null,
  };

  return (
    <div className="ug-dashboard-page space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Security Overview</h1>
          <p className="text-sm text-slate-400 mt-1">
            Personal scan metrics, evidence coverage, and saved complaint drafts.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Button to="/scanner" variant="primary" size="sm">
            <ScanSearch className="w-4 h-4" />
            New URL Scan
          </Button>
          <Button to="/report-cybercrime" variant="secondary" size="sm">
            <FileWarning className="w-4 h-4 text-amber-400" />
            New Complaint Draft
          </Button>
        </div>
      </div>

      <BackendNoticeBanner
        title="Database Metrics Pending Backend Integration"
        description="All dashboard counters and charts originate strictly from MongoDB records without fabricated sample metrics."
        phaseHint="Endpoints: GET /api/dashboard/stats & GET /api/dashboard/activity (Phase 2)"
      />

      <div className="ug-stat-grid">
        <StatCard
          label="Total Scans"
          value={stats.totalScans}
          helper="Persisted user scan records"
          icon={ScanSearch}
          accent="cyan"
        />
        <StatCard
          label="High-Risk Scans"
          value={stats.highRisk}
          helper="Risk score ≥ 65"
          icon={ShieldAlert}
          accent="high"
        />
        <StatCard
          label="Medium-Risk Scans"
          value={stats.mediumRisk}
          helper="Risk score 35–64"
          icon={AlertTriangle}
          accent="medium"
        />
        <StatCard
          label="Low-Risk Scans"
          value={stats.lowRisk}
          helper="Never a guarantee of safety"
          icon={ShieldCheck}
          accent="low"
        />
      </div>

      <section className="ug-card p-5" aria-label="Quick Actions">
        <h2 className="text-base font-semibold mb-3">Quick Actions</h2>
        <div className="ug-quick-actions-grid">
          <Link to="/scanner" className="ug-quick-action-tile">
            <ScanSearch className="w-5 h-5 text-[#00D4FF]" />
            <div>
              <p className="text-sm font-semibold text-slate-100">Inspect URL</p>
              <p className="text-xs text-slate-400">Run Stage 1 or Adaptive scan</p>
            </div>
          </Link>
          <Link to="/history" className="ug-quick-action-tile">
            <History className="w-5 h-5 text-[#6366F1]" />
            <div>
              <p className="text-sm font-semibold text-slate-100">Scan History</p>
              <p className="text-xs text-slate-400">Search &amp; filter saved reports</p>
            </div>
          </Link>
          <Link to="/report-cybercrime" className="ug-quick-action-tile">
            <FileWarning className="w-5 h-5 text-amber-400" />
            <div>
              <p className="text-sm font-semibold text-slate-100">Prepare Complaint</p>
              <p className="text-xs text-slate-400">Guided draft &amp; SHA-256 hash</p>
            </div>
          </Link>
          <Link to="/threat-intelligence" className="ug-quick-action-tile">
            <Radar className="w-5 h-5 text-emerald-400" />
            <div>
              <p className="text-sm font-semibold text-slate-100">Threat Intel</p>
              <p className="text-xs text-slate-400">Verified threat observations</p>
            </div>
          </Link>
          <Link to="/developers" className="ug-quick-action-tile">
            <KeyRound className="w-5 h-5 text-[#00D4FF]" />
            <div>
              <p className="text-sm font-semibold text-slate-100">API Access</p>
              <p className="text-xs text-slate-400">REST docs &amp; key management</p>
            </div>
          </Link>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RiskChart data={[]} />
        <ActivityChart data={[]} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="ug-card p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold">Recent Scan Activity</h2>
            <Button to="/history" variant="ghost" size="sm">
              <History className="w-4 h-4" />
              View All
            </Button>
          </div>
          <div className="ug-empty-panel">
            <p className="text-sm text-slate-300 font-medium">No persisted scan history yet</p>
            <p className="text-xs text-slate-400 mt-1">
              Use the URL Scanner to preview lexical analysis now, or connect Phase 2
              storage to save reports automatically.
            </p>
          </div>
        </section>

        <section className="ug-card p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-semibold">
              Evidence Quality &amp; Saved Complaint Drafts
            </h2>
            <Button to="/my-complaints" variant="ghost" size="sm">
              My Complaints
            </Button>
          </div>
          <div className="ug-empty-panel">
            <p className="text-sm text-slate-300 font-medium">
              Average Evidence Coverage: {stats.evidenceAverage ?? 'N/A (No scans saved)'}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              Saved complaint drafts and readiness statuses appear here once Phase 6
              complaint persistence is connected.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
