import './StatCard.css';

export default function StatCard({ label, value, helper, icon: Icon, accent = 'cyan' }) {
  return (
    <div className="ug-card ug-stat-card">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-400 font-medium">
            {label}
          </p>
          <p className="text-2xl sm:text-3xl font-bold font-mono text-slate-50 mt-1.5">
            {value}
          </p>
        </div>
        {Icon && (
          <div className={`ug-stat-icon ug-stat-icon--${accent}`}>
            <Icon className="w-5 h-5" aria-hidden="true" />
          </div>
        )}
      </div>
      {helper && <p className="text-xs text-slate-400 mt-3">{helper}</p>}
    </div>
  );
}
