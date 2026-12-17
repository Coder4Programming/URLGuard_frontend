import { CheckCircle2, AlertCircle, Info } from 'lucide-react';
import './ReadinessScore.css';

export function computeReadiness(formData) {
  const checks = [
    {
      label: 'Incident Category selected',
      done: Boolean(formData.category?.id),
      required: true,
    },
    {
      label: 'Complainant Full Name',
      done: Boolean(formData.complainant.fullName?.trim()),
      required: true,
    },
    {
      label: 'Complainant Contact Number',
      done: Boolean(formData.complainant.phone?.trim()),
      required: true,
    },
    {
      label: 'Complainant Email & State/District',
      done: Boolean(
        formData.complainant.email?.trim() &&
          formData.complainant.state?.trim() &&
          formData.complainant.district?.trim()
      ),
      required: true,
    },
    {
      label: 'Incident Date & Platform',
      done: Boolean(formData.incident.incidentDate && formData.incident.platform?.trim()),
      required: true,
    },
    {
      label: 'Detailed Incident Description',
      done: Boolean(formData.incident.description?.trim()),
      required: true,
    },
    ...(formData.incident.hasFinancialLoss
      ? [
          {
            label: 'Financial Bank/Service & Amount',
            done: Boolean(
              formData.transaction.bankOrService?.trim() && formData.transaction.amount
            ),
            required: true,
          },
          {
            label: 'Transaction Reference / UTR Number',
            done: Boolean(formData.transaction.utrNumber?.trim()),
            required: true,
          },
        ]
      : []),
    {
      label: 'Suspect / URL / Handle details (Optional)',
      done: Boolean(
        formData.suspect.websiteUrl?.trim() ||
          formData.suspect.phone?.trim() ||
          formData.suspect.upiId?.trim() ||
          formData.suspect.platformUsername?.trim()
      ),
      required: false,
    },
    {
      label: 'Supporting Evidence SHA-256 Index',
      done: (formData.evidence?.length || 0) > 0,
      required: false,
    },
  ];

  const completed = checks.filter((c) => c.done).length;
  const percentage = Math.round((completed / checks.length) * 100);

  return { checks, completed, total: checks.length, percentage };
}

export default function ReadinessScore({ formData }) {
  const { checks, completed, total, percentage } = computeReadiness(formData);

  return (
    <div>
      <div className="mb-4">
        <h2 className="text-xl font-bold">Step 8: Complaint Readiness Checker</h2>
        <p className="text-sm text-slate-400 mt-1">
          Transparent documentation completeness indicator based on applicable form fields.
        </p>
      </div>

      <div className="ug-readiness-summary ug-card">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono uppercase text-slate-400">
              Documentation Completeness
            </span>
            <p className="text-3xl font-bold font-mono text-[#00D4FF] mt-1">
              {percentage}%{' '}
              <span className="text-sm font-normal text-slate-400">
                ({completed} of {total} items)
              </span>
            </p>
          </div>

          <div className="w-full sm:w-64 h-3 rounded-full bg-[#050914] border border-[#243247] overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#00D4FF] to-[#6366F1] transition-all duration-300"
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>

        <div className="mt-4 p-3 rounded-lg border border-amber-500/30 bg-amber-500/10 flex items-start gap-2.5 text-xs text-amber-200">
          <Info className="w-4 h-4 shrink-0 mt-0.5" />
          <span>
            <strong>Important:</strong> This percentage measures form completeness only. It
            does NOT represent legal validity, complaint strength, or likelihood of law
            enforcement action.
          </span>
        </div>
      </div>

      <ul className="ug-readiness-list mt-4">
        {checks.map((item) => (
          <li key={item.label} className="ug-readiness-item">
            {item.done ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle
                className={`w-4 h-4 shrink-0 ${
                  item.required ? 'text-amber-400' : 'text-slate-500'
                }`}
              />
            )}
            <span className="text-sm text-slate-200 flex-1">{item.label}</span>
            <span className="text-[11px] font-mono text-slate-400">
              {item.done ? 'Completed' : item.required ? 'Missing Mandatory' : 'Optional'}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
