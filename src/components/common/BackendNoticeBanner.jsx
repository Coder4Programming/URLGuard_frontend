import { ServerCog } from 'lucide-react';
import './BackendNoticeBanner.css';

export default function BackendNoticeBanner({
  title = 'Phase 1 Frontend Architecture Preview',
  description,
  phaseHint = 'Backend API, MongoDB persistence, and Python ML inference connect in Phases 2–7.',
}) {
  return (
    <div className="ug-backend-notice" role="note">
      <ServerCog className="w-5 h-5 text-[#00D4FF] shrink-0 mt-0.5" aria-hidden="true" />
      <div className="text-sm">
        <p className="font-semibold text-slate-100">{title}</p>
        {description && <p className="text-slate-300 mt-0.5">{description}</p>}
        <p className="text-xs font-mono text-cyan-300/90 mt-1">{phaseHint}</p>
      </div>
    </div>
  );
}
