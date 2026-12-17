import './RiskGauge.css';

export default function RiskGauge({ score = 0, classification = 'Insufficient Evidence' }) {
  const clamped = Math.max(0, Math.min(100, Number(score) || 0));
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clamped / 100) * circumference;

  const color =
    clamped >= 65
      ? '#EF4444'
      : clamped >= 35
      ? '#F59E0B'
      : '#22C55E';

  const badgeClass =
    clamped >= 65
      ? 'ug-risk-pill--high'
      : clamped >= 35
      ? 'ug-risk-pill--medium'
      : 'ug-risk-pill--low';

  return (
    <div className="ug-gauge-card">
      <div className="ug-gauge-svg-wrap">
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
        <div className="ug-gauge-center">
          <span className="ug-gauge-value font-mono" style={{ color }}>
            {clamped}
          </span>
          <span className="ug-gauge-unit">/ 100</span>
        </div>
      </div>

      <p className="text-xs uppercase tracking-wider font-mono text-slate-400 mt-2">
        Phishing Risk Score
      </p>
      <span className={`ug-risk-pill ${badgeClass}`}>{classification}</span>
    </div>
  );
}
