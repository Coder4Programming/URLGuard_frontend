import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  ScanSearch,
  History,
  FileBarChart2,
  Radar,
  FileWarning,
  FolderLock,
  KeyRound,
  CreditCard,
  Settings,
  Shield,
  LogOut,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './Sidebar.css';

const SIDEBAR_ITEMS = [
  { to: '/dashboard', label: 'Overview', icon: LayoutDashboard },
  { to: '/scanner', label: 'Scan URL', icon: ScanSearch },
  { to: '/history', label: 'Scan History', icon: History },
  { to: '/scan/latest-preview', label: 'Security Reports', icon: FileBarChart2 },
  { to: '/threat-intelligence', label: 'Threat Intelligence', icon: Radar },
  { to: '/report-cybercrime', label: 'Report Cybercrime', icon: FileWarning },
  { to: '/my-complaints', label: 'My Complaints', icon: FolderLock },
  { to: '/developers', label: 'API Access', icon: KeyRound },
  { to: '/pricing', label: 'Subscription', icon: CreditCard },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ isOpen, onClose }) {
  const { isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    onClose?.();
    navigate('/');
  };

  return (
    <>
      {isOpen && (
        <div
          className="ug-sidebar-overlay lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`ug-sidebar ${isOpen ? 'ug-sidebar--open' : ''}`}
        aria-label="Dashboard Navigation"
      >
        <div className="ug-sidebar-header">
          <NavLink to="/" className="inline-flex items-center gap-2.5" onClick={onClose}>
            <img src="/logo.svg" alt="" className="w-8 h-8" />
            <span className="font-heading font-bold text-base text-slate-50">
              URL<span className="text-[#00D4FF]">Guard</span>
            </span>
          </NavLink>

          <button
            type="button"
            onClick={onClose}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="ug-sidebar-nav">
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `ug-sidebar-link ${isActive ? 'ug-sidebar-link--active' : ''}`
                }
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}

          {isAdmin && (
            <NavLink
              to="/admin"
              onClick={onClose}
              className={({ isActive }) =>
                `ug-sidebar-link mt-2 border-t border-[#243247] pt-3 ${
                  isActive ? 'ug-sidebar-link--active' : ''
                }`
              }
            >
              <Shield className="w-4 h-4 shrink-0 text-amber-400" aria-hidden="true" />
              <span>Admin Console</span>
            </NavLink>
          )}
        </nav>

        <div className="ug-sidebar-footer">
          <button type="button" onClick={handleLogout} className="ug-sidebar-logout">
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
