import './EvidenceGauge.css';

export default function EvidenceGauge({ score = 0 }) {
  const clamped = Math.max(0, Math.min(100, Number(score) || 0));
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  const qualityLabel =
    clamped >= 75
      ? 'High Evidence Coverage'
      : clamped >= 45
      ? 'Partial Evidence Coverage'
      : 'Limited Evidence Coverage';

  const color = clamped >= 75 ? '#00D4FF' : clamped >= 45 ? '#6366F1' : '#F59E0B';

  return (
    <div className="ug-ev-gauge-card">
      <div className="ug-ev-svg-wrap">
        <svg viewBox="0 0 136 136" className="w-36 h-36 -rotate-90" aria-hidden="true">
          <circle
            cx="68"
            cy="68"
            r={radius}
            fill="none"
            stroke="#243247"
            strokeWidth="10"
          />
          <circle
            cx="68"
            cy="68"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 500ms ease' }}
          />
        </svg>
        <div className="ug-ev-center">
          <span className="ug-ev-value font-mono" style={{ color }}>
            {clamped}%
          </span>
          <span className="ug-ev-unit">Evidence</span>
        </div>
      </div>

      <p className="text-xs uppercase tracking-wider font-mono text-slate-400 mt-2">
        Evidence Quality Score
      </p>
      <span className="ug-ev-pill">{qualityLabel}</span>
    </div>
  );
}
