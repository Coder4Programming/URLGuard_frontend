import { useState } from 'react';
import { Radar, Search, Network, GitCompare, Info } from 'lucide-react';
import BackendNoticeBanner from '../../components/common/BackendNoticeBanner';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import './ThreatIntelligence.css';

export default function ThreatIntelligence() {
  useDocumentTitle(
    'Threat Intelligence',
    'Verified phishing indicators, domain change tracking, and phishing network correlation.'
  );

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const threats = []; // Loads strictly from verified GET /api/threats sources in Phase 7

  return (
    <div className="ug-container ug-threat-page space-y-6">
      <header>
        <span className="ug-badge mb-3">
          <Radar className="w-3.5 h-3.5" aria-hidden="true" />
          Threat Intelligence Hub
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold">Verified Threat Intelligence</h1>
        <p className="text-slate-400 mt-2 max-w-3xl text-sm sm:text-base">
          Inspect corroborated phishing threat records, historical domain observations,
          website change tracking signals, and responsible infrastructure relationships.
        </p>
      </header>

      <div className="ug-intel-policy">
        <Info className="w-5 h-5 text-[#00D4FF] shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-slate-300 space-y-1">
          <p>
            <strong>Verification &amp; Attribution Standard:</strong> URLGuard clearly
            separates automated ML predictions from verified threat intelligence feeds. No
            domain is classified as malicious solely for sharing an IP address or hosting
            provider.
          </p>
        </div>
      </div>

      <BackendNoticeBanner
        title="Authorised Threat Feeds Connect in Phase 7"
        description="URLGuard does not display fabricated attack maps or invented cyberattack counts. Records populate once verified threat sources are synced in MongoDB."
        phaseHint="Endpoints: GET /api/threats & GET /api/threats/:id"
      />

      <div className="ug-card p-4 flex flex-wrap gap-3 items-center">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search verified domains, tags, or indicators..."
            className="ug-input pl-9"
            aria-label="Search threat intelligence"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="ug-input w-auto"
          aria-label="Filter threat category"
        >
          <option value="all">All Threat Categories</option>
          <option value="credential_phishing">Credential Phishing</option>
          <option value="banking_impersonation">Banking / UPI Impersonation</option>
          <option value="brand_spoofing">Brand Spoofing</option>
          <option value="malware_distribution">Malware Distribution</option>
        </select>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 ug-card p-6">
          <h2 className="text-lg font-semibold mb-3">Recent Verified Phishing Threats</h2>
          {threats.length === 0 ? (
            <div className="ug-intel-empty">
              <p className="text-sm font-medium text-slate-200">
                No verified threat feed entries synced yet
              </p>
              <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                Configure authorised threat sources (e.g., verified public phishing feeds
                or admin-curated observations) during Phase 7 to inspect live records,
                source references, and last-updated timestamps.
              </p>
            </div>
          ) : null}
        </div>

        <div className="space-y-5">
          <div className="ug-card p-5">
            <div className="flex items-center gap-2 mb-2">
              <GitCompare className="w-4 h-4 text-[#00D4FF]" />
              <h2 className="text-base font-semibold">Website Change Tracking</h2>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Historical domain snapshots compare certificate changes, redirect chain
              modifications, and login form additions while distinguishing routine site
              updates from suspicious shifts.
            </p>
          </div>

          <div className="ug-card p-5">
            <div className="flex items-center gap-2 mb-2">
              <Network className="w-4 h-4 text-[#6366F1]" />
              <h2 className="text-base font-semibold">Threat Relationship Graph</h2>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Corroborated historical indicator clusters render here once multi-domain
              observations are ingested into the <code className="text-[#00D4FF]">WebsiteObservation</code>{' '}
              and <code className="text-[#00D4FF]">Threat</code> collections.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
