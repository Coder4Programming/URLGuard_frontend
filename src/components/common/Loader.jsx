import './Loader.css';

export default function Loader({ fullScreen = false, label = 'Loading...' }) {
  return (
    <div
      className={fullScreen ? 'ug-loader-fullscreen' : 'ug-loader-inline'}
      role="status"
      aria-live="polite"
    >
      <div className="ug-loader-ring" aria-hidden="true" />
      {label && <span className="ug-loader-label">{label}</span>}
    </div>
  );
}
