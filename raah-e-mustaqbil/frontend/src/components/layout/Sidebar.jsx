import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import Logo from './Logo';
import Avatar from '../ui/Avatar';
import ProgressBar from '../ui/ProgressBar';
import {
  Home, Compass, GraduationCap, Search, FlaskConical, Briefcase,
  Bookmark, History, FileText, User, Settings, Bell, LogOut, X,
} from '../ui/icons';

const sections = [
  {
    title: 'Overview',
    items: [{ to: '/dashboard', label: 'Overview', icon: Home, end: true }],
  },
  {
    title: 'Core AI Agents',
    items: [
      { to: '/career',       label: 'Career Discovery',  icon: Compass },
      { to: '/universities', label: 'University Match',  icon: GraduationCap },
      { to: '/fyp/studio',   label: 'FYP & Thesis Supporter', icon: FlaskConical },
      { to: '/jobs',         label: 'Job Hunter',        icon: Briefcase },
    ],
  },
  {
    title: 'My Library',
    items: [
      { to: '/saved',   label: 'Saved',   icon: Bookmark },
      { to: '/history', label: 'History', icon: History },
      { to: '/reports', label: 'Reports', icon: FileText },
    ],
  },
  {
    title: 'Account',
    items: [
      { to: '/profile',       label: 'Profile',       icon: User },
      { to: '/settings',      label: 'Settings',      icon: Settings },
      { to: '/notifications', label: 'Notifications', icon: Bell },
    ],
  },
];

export default function Sidebar({ open = false, onClose }) {
  const { user, logout, isDemo } = useAuth();
  const { profile, completion } = useApp();
  const { isDark } = useTheme();
  const navigate = useNavigate();

  const displayName = user?.name || profile?.name || 'Student';
  const firstName = displayName.split(' ')[0];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-[232px] flex flex-col transition-transform duration-300 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ background: 'var(--bg-surface)', borderRight: '1px solid var(--border-line)' }}
        aria-label="Sidebar navigation"
      >
        {/* Logo row */}
        <div
          className="flex items-center justify-between px-5 h-[60px] shrink-0"
          style={{ borderBottom: '1px solid var(--border-line)' }}
        >
          <Logo size={28} tone={isDark ? "light" : "dark"} />
          <button
            className="lg:hidden p-1.5 rounded-md transition-colors"
            style={{ color: 'var(--text-muted)' }}
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={17} />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-6" aria-label="Sidebar">
          {sections.map((section) => (
            <div key={section.title}>
              <p
                className="px-2 mb-1.5 text-[10px] font-bold uppercase tracking-[0.14em]"
                style={{ color: 'var(--text-muted)', opacity: 0.7 }}
              >
                {section.title}
              </p>
              <ul className="space-y-0.5">
                {section.items.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-all ${
                          isActive
                            ? 'bg-sage/25 text-[var(--text-main)]'
                            : 'text-[color:var(--text-main)] opacity-70 hover:opacity-100 hover:bg-[var(--bg-surface-elevated)]'
                        }`
                      }
                    >
                      <item.icon size={15} />
                      <span>{item.label}</span>
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        {/* User footer */}
        <div
          className="p-4 shrink-0"
          style={{ borderTop: '1px solid var(--border-line)' }}
        >
          <div className="flex items-center gap-2.5 mb-3">
            <Avatar name={displayName} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-[var(--text-main)] truncate leading-tight">{displayName}</p>
              <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                Profile {completion}% complete
              </p>
            </div>
          </div>

          {/* Progress bar on dark bg */}
          <div className="w-full h-1 rounded-full overflow-hidden" style={{ background: 'var(--border-line)' }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${completion}%`, background: '#B99652' }}
            />
          </div>

          {isDemo && (
            <p className="mt-2 text-[10px] leading-tight" style={{ color: '#B88745' }}>
              Demo account — sign in with a real account for live data
            </p>
          )}

          <button
            onClick={handleLogout}
            className="mt-3 w-full flex items-center justify-center gap-2 px-3 py-2 rounded-md text-xs font-medium transition-colors"
            style={{ color: 'var(--text-muted)' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = 'var(--danger)';
              e.currentTarget.style.background = 'var(--bg-surface-elevated)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = 'var(--text-muted)';
              e.currentTarget.style.background = 'transparent';
            }}
          >
            <LogOut size={13} />
            Sign out
          </button>
        </div>
      </aside>
    </>
  );
}