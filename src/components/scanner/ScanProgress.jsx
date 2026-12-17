import { Loader2, XCircle } from 'lucide-react';
import Button from '../common/Button';
import './ScanProgress.css';

export default function ScanProgress({ scanMode, onCancel }) {
  return (
    <div className="ug-card ug-scan-progress" role="status" aria-live="polite">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Loader2 className="w-5 h-5 text-[#00D4FF] animate-spin shrink-0" />
          <div>
            <p className="text-sm font-semibold text-slate-100">
              Executing {scanMode === 'adaptive' ? 'Adaptive' : 'Stage 1'} Scan via Backend &amp; ML Engine
            </p>
            <p className="text-xs text-slate-400">
              Awaiting live response from Express API → Python FastAPI ML engine. Your browser never visits the target URL.
            </p>
          </div>
        </div>

        {onCancel && (
          <Button type="button" variant="danger" size="sm" onClick={onCancel}>
            <XCircle className="w-4 h-4" />
            Cancel Scan
          </Button>
        )}
      </div>
    </div>
  );
}
