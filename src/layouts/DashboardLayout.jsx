import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Menu, ShieldAlert } from 'lucide-react';
import Sidebar from '../components/dashboard/Sidebar';
import { useAuth } from '../context/AuthContext';
import './DashboardLayout.css';

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="ug-dashboard-layout">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="ug-dashboard-content-wrap">
        <header className="ug-dashboard-topbar">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-[#243247] bg-[#111C2E] text-slate-200 hover:border-[#00D4FF]"
              aria-label="Open navigation sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <p className="text-xs uppercase tracking-wider text-slate-400">
                Security Workspace
              </p>
              <p className="text-sm font-medium text-slate-100">
                Signed in as {user?.name || 'Analyst'}{' '}
                {user?.isPreviewSession && (
                  <span className="ml-2 inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-[11px] font-medium text-amber-300">
                    <ShieldAlert className="w-3 h-3" />
                    Preview Mode
                  </span>
                )}
              </p>
            </div>
          </div>

          <div className="text-xs font-mono text-slate-400 hidden sm:block">
            Plan: <span className="text-[#00D4FF]">{user?.plan || 'Free'}</span>
          </div>
        </header>

        <main id="main-content" className="ug-dashboard-main">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
