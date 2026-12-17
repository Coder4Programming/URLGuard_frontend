import { useEffect, useRef, useState } from 'react';
import { History, ShieldCheck, ServerCrash, CheckCircle2, AlertTriangle } from 'lucide-react';
import ScanForm from '../../components/scanner/ScanForm';
import ScanProgress from '../../components/scanner/ScanProgress';
import ScanResult from '../../components/scanner/ScanResult';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { scanService } from '../../services/scanService';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { formatDateTime } from '../../utils/formatDate';
import './Scanner.css';

export default function Scanner() {
  useDocumentTitle(
    'URL Scanner',
    'Inspect suspicious links safely with URLGuard adaptive machine learning and evidence-aware explanations.'
  );

  const [scanMode, setScanMode] = useState('adaptive');
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [sessionRecent, setSessionRecent] = useState([]);
  const [backendStatus, setBackendStatus] = useState(null);

  const abortControllerRef = useRef(null);
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();

  useEffect(() => {
    let mounted = true;
    scanService.checkBackendHealth().then((health) => {
      if (mounted) setBackendStatus(health);
    });
    return () => {
      mounted = false;
      abortControllerRef.current?.abort();
    };
  }, []);

  const handleCancelScan = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setIsScanning(false);
    showToast('Scan request cancelled.', 'info');
  };

  const handleScanSubmit = async (normalizedUrl) => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setErrorMessage('');
    setResult(null);
    setIsScanning(true);

    try {
      const scanData = await scanService.createScan(
        { url: normalizedUrl, mode: scanMode },
        controller.signal
      );
      setResult(scanData);
      if (isAuthenticated) {
        setSessionRecent((prev) => [scanData, ...prev.slice(0, 4)]);
      }
      showToast('URL scan completed and stored in MongoDB.', 'success');
    } catch (err) {
      if (err.name === 'CanceledError' || err.message?.toLowerCase().includes('cancel')) {
        return;
      }
      const msg =
        err.message ||
        'Unable to reach URLGuard backend or ML engine. Ensure Node.js (5000), FastAPI (8000), and MongoDB are running.';
      setErrorMessage(msg);
      showToast(msg, 'error');
    } finally {
      setIsScanning(false);
      abortControllerRef.current = null;
    }
  };

  return (
    <div className="ug-container ug-scanner-page">
      <div className="ug-scanner-header">
        <span className="ug-badge mb-3">
          <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
          Adaptive ML Inspection Engine
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold">URLGuard Phishing URL Scanner</h1>
        <p className="text-slate-400 mt-2 max-w-2xl text-sm sm:text-base">
          Inspect suspicious URLs without opening them in your browser. Live scans execute
          through the Express API and Python FastAPI ML engine with SSRF-safe DNS, TLS,
          and static HTML evidence collection.
        </p>

        <div className="mt-4 flex flex-wrap gap-3 text-xs font-mono">
          {backendStatus ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 text-emerald-300">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Backend Online · DB: {backendStatus.databaseConnected ? 'Connected' : 'Offline'} · Engine:{' '}
              {backendStatus.threatIntelApi || 'API + Network Inspection'}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-500/35 bg-amber-500/10 text-amber-300">
              <AlertTriangle className="w-3.5 h-3.5" />
              Backend API (port 5000) not detected — start Node.js backend to run live scans
            </span>
          )}
        </div>
      </div>

      <ScanForm
        scanMode={scanMode}
        onScanModeChange={setScanMode}
        onSubmit={handleScanSubmit}
        isScanning={isScanning}
      />

      {errorMessage && (
        <div
          className="ug-card p-4 mt-5 border-red-500/40 bg-red-500/10 text-red-200 text-sm flex items-start gap-3"
          role="alert"
        >
          <ServerCrash className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">Live Scan Unavailable</p>
            <p className="text-xs sm:text-sm text-red-200/90 mt-0.5">{errorMessage}</p>
          </div>
        </div>
      )}

      {isScanning && (
        <div className="mt-6">
          <ScanProgress scanMode={scanMode} onCancel={handleCancelScan} />
        </div>
      )}

      {result && !isScanning && (
        <div className="mt-6">
          <ScanResult
            result={result}
            onScanAgain={() => {
              setResult(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </div>
      )}

      {isAuthenticated && (
        <section className="ug-card ug-recent-scans mt-8">
          <div className="flex items-center gap-2 mb-3">
            <History className="w-4 h-4 text-[#00D4FF]" />
            <h2 className="text-base font-semibold">Recent Scans</h2>
          </div>

          {sessionRecent.length === 0 ? (
            <p className="text-sm text-slate-400">
              No scans executed in this session yet. Saved scan history is accessible in{' '}
              <code className="text-[#00D4FF]">/history</code>.
            </p>
          ) : (
            <ul className="space-y-2">
              {sessionRecent.map((item) => (
                <li key={item.id} className="ug-recent-row">
                  <span className="font-mono text-xs text-slate-200 truncate">
                    {item.submittedUrl}
                  </span>
                  <div className="flex items-center gap-3 text-xs font-mono shrink-0">
                    <span>Risk: {item.riskScore}/100</span>
                    <span className="text-slate-400">{formatDateTime(item.timestamp)}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
