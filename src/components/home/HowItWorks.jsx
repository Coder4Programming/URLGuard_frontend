import { Link2, Cpu, FileSearch, ShieldAlert } from 'lucide-react';
import './HowItWorks.css';

const STEPS = [
  {
    step: '01',
    icon: Link2,
    title: 'Enter URL',
    detail:
      'Paste any suspicious link into the dedicated scanner. URLGuard validates format without opening the site in your browser.',
  },
  {
    step: '02',
    icon: Cpu,
    title: 'Analyse',
    detail:
      'Stage 1 extracts lexical features first; adaptive deep scanning triggers isolated checks only when uncertainty justifies it.',
  },
  {
    step: '03',
    icon: FileSearch,
    title: 'Understand Results',
    detail:
      'Inspect separate Risk and Evidence Quality scores alongside plain-language reason codes and explicit evidence limitations.',
  },
  {
    step: '04',
    icon: ShieldAlert,
    title: 'Take Appropriate Action',
    detail:
      'Follow tailored security guidance or transfer verified scan details directly into the Cybercrime Reporting Assistant.',
  },
];

export default function HowItWorks() {
  return (
    <section className="ug-how-section">
      <div className="ug-container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="ug-badge mb-3">Workflow</span>
          <h2 className="text-3xl font-bold">How URLGuard Works</h2>
          <p className="text-slate-400 mt-2.5 text-sm sm:text-base">
            Enter URL → Analyse → Understand Results → Take Appropriate Action.
          </p>
        </div>

        <div className="ug-how-grid">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.step} className="ug-card ug-how-card">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-semibold text-[#00D4FF]">
                    STEP {item.step}
                  </span>
                  <Icon className="w-5 h-5 text-[#6366F1]" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.detail}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
