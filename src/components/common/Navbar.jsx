import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ChevronDown, Menu, X, ShieldCheck, LayoutDashboard, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Button from './Button';
import './Navbar.css';

const PRIMARY_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/scanner', label: 'URL Scanner' },
  { to: '/threat-intelligence', label: 'Threat Intelligence' },
  { to: '/report-cybercrime', label: 'Report Cybercrime' },
  { to: '/awareness', label: 'Cyber Awareness' },
  { to: '/research', label: 'Research' },
  { to: '/pricing', label: 'Pricing' },
];

const MORE_LINKS = [
  { to: '/developers', label: 'API Documentation' },
  { to: '/about', label: 'About URLGuard' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setDropdownOpen(false);
  };

  const handleLogout = () => {
    logout();
    closeMenus();
    navigate('/');
  };

  return (
    <header className="ug-navbar">
      <div className="ug-container ug-navbar-inner">
        <Link to="/" className="ug-brand" onClick={closeMenus}>
          <img src="/logo.svg" alt="" className="w-9 h-9" />
          <div className="flex flex-col leading-none">
            <span className="font-heading font-bold text-lg tracking-tight text-slate-50">
              URL<span className="text-[#00D4FF]">Guard</span>
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
              Detect. Protect. Report.
            </span>
          </div>
        </Link>

        <nav className="ug-nav-desktop" aria-label="Primary Navigation">
          {PRIMARY_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `ug-nav-link ${isActive ? 'ug-nav-link--active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <div
            ref={dropdownRef}
            className="ug-nav-dropdown"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button
              type="button"
              className="ug-nav-link inline-flex items-center gap-1"
              aria-expanded={dropdownOpen}
              onClick={() => setDropdownOpen((prev) => !prev)}
            >
              Resources
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {dropdownOpen && (
              <div className="ug-dropdown-menu ug-card" role="menu">
                {MORE_LINKS.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    role="menuitem"
                    onClick={closeMenus}
                    className={({ isActive }) =>
                      `ug-dropdown-item ${isActive ? 'ug-dropdown-item--active' : ''}`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="ug-nav-actions">
          {isAuthenticated ? (
            <>
              <Button to="/dashboard" variant="secondary" size="sm">
                <LayoutDashboard className="w-4 h-4" />
                Dashboard
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                aria-label={`Sign out ${user?.name || ''}`}
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </Button>
            </>
          ) : (
            <>
              <Link to="/login" className="ug-nav-link">
                Sign In
              </Link>
              <Button to="/register" variant="primary" size="sm">
                <ShieldCheck className="w-4 h-4" />
                Get Started
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          className="ug-mobile-toggle"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="ug-mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <div className="ug-container py-4 flex flex-col gap-1">
            {[...PRIMARY_LINKS, ...MORE_LINKS].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={closeMenus}
                className={({ isActive }) =>
                  `ug-mobile-link ${isActive ? 'ug-mobile-link--active' : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="pt-4 mt-3 border-t border-[#243247] flex flex-col gap-2.5">
              {isAuthenticated ? (
                <>
                  <Button to="/dashboard" variant="secondary" onClick={closeMenus}>
                    Open Dashboard
                  </Button>
                  <Button type="button" variant="danger" onClick={handleLogout}>
                    Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <Button to="/login" variant="secondary" onClick={closeMenus}>
                    Sign In
                  </Button>
                  <Button to="/register" variant="primary" onClick={closeMenus}>
                    Get Started
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
