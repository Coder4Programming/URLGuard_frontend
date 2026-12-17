import { ShieldAlert, ArrowLeft, ScanSearch } from 'lucide-react';
import Button from '../../components/common/Button';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './NotFound.css';

export default function NotFound() {
  useDocumentTitle('404 Not Found', 'The requested URLGuard page could not be found.');

  return (
    <div className="ug-container ug-notfound-page">
      <div className="ug-card ug-notfound-card">
        <div className="ug-notfound-icon mx-auto mb-4">
          <ShieldAlert className="w-7 h-7 text-[#00D4FF]" />
        </div>
        <span className="font-mono text-xs uppercase tracking-widest text-[#00D4FF]">
          Error 404
        </span>
        <h1 className="text-3xl font-bold mt-2 mb-3">Route Not Found</h1>
        <p className="text-sm text-slate-400 mb-6">
          The page you requested does not exist or may have been moved. Verify the address
          or return to URLGuard&apos;s main tools.
        </p>

        <div className="flex flex-wrap justify-center gap-3">
          <Button to="/" variant="primary">
            <ArrowLeft className="w-4 h-4" />
            Return Home
          </Button>
          <Button to="/scanner" variant="secondary">
            <ScanSearch className="w-4 h-4" />
            Open URL Scanner
          </Button>
        </div>
      </div>
    </div>
  );
}
