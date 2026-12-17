import { motion } from 'framer-motion';
import { ShieldCheck, FileWarning, Sparkles, ArrowRight } from 'lucide-react';
import Button from '../common/Button';
import './Hero.css';

export default function Hero() {
  return (
    <section className="ug-hero ug-grid-bg">
      <div className="ug-hero-glow-orb ug-hero-glow-orb--cyan" aria-hidden="true" />
      <div className="ug-hero-glow-orb ug-hero-glow-orb--indigo" aria-hidden="true" />

      <div className="ug-container ug-hero-grid">
        <motion.div
          className="ug-hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <span className="ug-badge mb-5">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            EVIDENCE-AWARE AI SECURITY
          </span>

          <h1 className="ug-hero-title">Think Before You Click.</h1>

          <p className="ug-hero-subtitle">
            Intelligent Phishing Detection. Beyond Traditional Security.
          </p>

          <p className="ug-hero-desc">
            Detect suspicious links using adaptive machine learning, evidence-aware analysis
            and explainable security intelligence.
          </p>

          <div className="ug-hero-ctas">
            <Button to="/scanner" variant="primary" size="lg">
              <ShieldCheck className="w-5 h-5" />
              Scan a URL
            </Button>
            <Button to="/report-cybercrime" variant="secondary" size="lg">
              <FileWarning className="w-5 h-5 text-amber-400" />
              Report Cybercrime
            </Button>
            <a href="#features-preview" className="ug-hero-link-cta">
              Explore Features
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="ug-hero-pillars">
            <div className="ug-pillar-chip">
              <span className="ug-pillar-dot bg-[#00D4FF]" />
              <strong>Detect:</strong> Adaptive ML &amp; Evidence Scoring
            </div>
            <div className="ug-pillar-chip">
              <span className="ug-pillar-dot bg-[#6366F1]" />
              <strong>Protect:</strong> Threat Intelligence &amp; Awareness
            </div>
            <div className="ug-pillar-chip">
              <span className="ug-pillar-dot bg-[#22C55E]" />
              <strong>Report:</strong> Guided Complaint Preparation
            </div>
          </div>
        </motion.div>

        <motion.div
          className="ug-hero-visual"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="ug-hero-illustration ug-card ug-animate-float">
            <svg
              viewBox="0 0 520 420"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-full h-auto"
              role="img"
              aria-label="Illustration of URLGuard glowing shield protecting a networked laptop"
            >
              <defs>
                <linearGradient id="heroCyan" x1="0" y1="0" x2="520" y2="420" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#00D4FF" />
                  <stop offset="100%" stopColor="#6366F1" />
                </linearGradient>
                <radialGradient id="shieldAura" cx="50%" cy="45%" r="50%">
                  <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#00D4FF" stopOpacity="0" />
                </radialGradient>
              </defs>

              <circle cx="260" cy="185" r="150" fill="url(#shieldAura)" />

              {/* Network nodes & edges */}
              <g stroke="#243247" strokeWidth="1.5" strokeDasharray="4 4">
                <line x1="88" y1="95" x2="195" y2="150" />
                <line x1="432" y1="95" x2="325" y2="150" />
                <line x1="74" y1="255" x2="175" y2="235" />
                <line x1="446" y1="255" x2="345" y2="235" />
              </g>

              <g>
                <circle cx="88" cy="95" r="12" fill="#111C2E" stroke="#00D4FF" strokeWidth="2" />
                <circle cx="88" cy="95" r="4" fill="#00D4FF" />
                <circle cx="432" cy="95" r="12" fill="#111C2E" stroke="#6366F1" strokeWidth="2" />
                <circle cx="432" cy="95" r="4" fill="#6366F1" />
                <circle cx="74" cy="255" r="10" fill="#111C2E" stroke="#22C55E" strokeWidth="2" />
                <circle cx="446" cy="255" r="10" fill="#111C2E" stroke="#F59E0B" strokeWidth="2" />
              </g>

              {/* Laptop base */}
              <rect
                x="115"
                y="215"
                width="290"
                height="135"
                rx="12"
                fill="#0B1324"
                stroke="#243247"
                strokeWidth="2"
              />
              <rect x="130" y="230" width="260" height="105" rx="6" fill="#050914" />
              <path d="M84 356H436L454 374C454 378 450 382 444 382H76C70 382 66 378 66 374L84 356Z" fill="#162238" stroke="#243247" strokeWidth="1.5" />
              <rect x="225" y="362" width="70" height="5" rx="2.5" fill="#243247" />

              {/* Laptop terminal lines */}
              <rect x="148" y="248" width="128" height="8" rx="4" fill="#1E293B" />
              <rect x="148" y="266" width="196" height="8" rx="4" fill="#00D4FF" fillOpacity="0.35" />
              <rect x="148" y="284" width="160" height="8" rx="4" fill="#6366F1" fillOpacity="0.35" />
              <rect x="148" y="302" width="110" height="8" rx="4" fill="#22C55E" fillOpacity="0.4" />

              {/* Central Glowing Shield */}
              <path
                d="M260 54L336 84V146C336 196 304 233 260 250C216 233 184 196 184 146V84L260 54Z"
                fill="#111C2E"
                stroke="url(#heroCyan)"
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <path
                d="M260 72L320 96V144C320 184 294 214 260 229C226 214 200 184 200 144V96L260 72Z"
                fill="#050914"
                stroke="#243247"
                strokeWidth="1.5"
              />
              <path
                d="M236 149L253 166L288 128"
                stroke="#00D4FF"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="ug-hero-telemetry">
              <div>
                <span className="text-[11px] font-mono uppercase text-slate-400">
                  Architecture
                </span>
                <p className="text-xs font-mono text-[#00D4FF]">
                  Stage 1 URL → Adaptive Deep Scan
                </p>
              </div>
              <div>
                <span className="text-[11px] font-mono uppercase text-slate-400">
                  Explainability
                </span>
                <p className="text-xs font-mono text-slate-200">
                  Risk ≠ Evidence Quality
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
