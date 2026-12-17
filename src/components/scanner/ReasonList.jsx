import { AlertTriangle, Info, ShieldAlert } from 'lucide-react';
import './ReasonList.css';

export default function ReasonList({ reasons = [] }) {
  if (!reasons.length) {
    return (
      <p className="text-sm text-slate-400">
        No specific indicator flags were triggered during this check.
      </p>
    );
  }

  return (
    <ul className="ug-reason-list">
      {reasons.map((reason, idx) => {
        const Icon =
          reason.severity === 'high'
            ? ShieldAlert
            : reason.severity === 'medium'
            ? AlertTriangle
            : Info;

        return (
          <li key={`${reason.code}-${idx}`} className={`ug-reason-item ug-reason-item--${reason.severity || 'info'}`}>
            <Icon className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-black/30 border border-white/10">
                  {reason.code}
                </span>
                <span className="text-sm font-semibold text-slate-100">{reason.title}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {reason.detail}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
