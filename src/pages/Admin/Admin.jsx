import {
  Users,
  Activity,
  Cpu,
  Radar,
  BookOpen,
  CreditCard,
  ShieldAlert,
  FileSearch,
} from 'lucide-react';
import BackendNoticeBanner from '../../components/common/BackendNoticeBanner';
import StatCard from '../../components/dashboard/StatCard';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './Admin.css';

const ADMIN_PANELS = [
  {
    icon: Users,
    title: 'User Management',
    detail: 'Manage user accounts, role assignments, and account suspension status (RBAC enforced).',
  },
  {
    icon: CreditCard,
    title: 'Subscription Management',
    detail: 'Configure Free, Pro, and Enterprise scan quotas and plan states.',
  },
  {
    icon: Radar,
    title: 'Threat Source Configuration',
    detail: 'Configure authorised threat intelligence feeds and sync intervals.',
  },
  {
    icon: BookOpen,
    title: 'Awareness Article Management',
    detail: 'Create, update, and verify educational security guides.',
  },
  {
    icon: Cpu,
    title: 'Model Version & System Health',
    detail: 'Inspect active ML model versions, FastAPI health status, and deep-scan budget caps.',
  },
  {
    icon: FileSearch,
    title: 'Security Audit Logs',
    detail: 'Review authentication, API key, and administrative audit events (private complaint content remains redacted).',
  },
];

export default function Admin() {
  useDocumentTitle('Admin Console', 'URLGuard role-restricted administration console.');

  return (
    <div className="ug-admin-page space-y-6">
      <div>
        <span className="ug-badge mb-2 text-amber-300 border-amber-500/40">
          Administrator RBAC Console
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold">Platform Administration</h1>
        <p className="text-sm text-slate-400 mt-1">
          Restricted operational telemetry, model governance, and audit logs. Private user
          complaint narratives and evidence files are not exposed here.
        </p>
      </div>

      <BackendNoticeBanner
        title="Admin Telemetry Connects in Phase 7"
        description="All user counts, scan usage, API metrics, and audit logs populate from role-protected backend endpoints."
        phaseHint="Enforced by adminMiddleware.js & AuditLog schema"
      />

      <div className="ug-admin-stats">
        <StatCard label="Registered Users" value={0} helper="MongoDB User count" icon={Users} />
        <StatCard label="Platform Scans" value={0} helper="Total executed scans" icon={Activity} />
        <StatCard label="API Requests" value={0} helper="Developer key usage" icon={Cpu} />
        <StatCard
          label="Audit Events"
          value={0}
          helper="Security AuditLog records"
          icon={ShieldAlert}
          accent="medium"
        />
      </div>

      <div className="ug-admin-grid">
        {ADMIN_PANELS.map((panel) => {
          const Icon = panel.icon;
          return (
            <section key={panel.title} className="ug-card p-5">
              <div className="flex items-center gap-2.5 mb-2">
                <Icon className="w-5 h-5 text-[#00D4FF]" />
                <h2 className="text-base font-semibold">{panel.title}</h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {panel.detail}
              </p>
              <div className="mt-4 p-3 rounded-lg border border-dashed border-[#243247] text-xs font-mono text-slate-400">
                Awaiting Phase 7 admin API binding
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
