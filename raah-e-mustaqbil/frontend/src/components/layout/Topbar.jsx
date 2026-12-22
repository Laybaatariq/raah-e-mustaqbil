import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { notificationsAPI } from '../../services/api';
import { useToast } from '../ui/Toast';
import NavIcon from './NavIcon';
import { extraPages, flatNav } from './navConfig';

export default function Topbar({ onMenu }) {
  const { user, logout } = useAuth();
  const { isDark, toggle } = useTheme();
  const toast = useToast();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // Breadcrumb such as: Discover › Career Discovery
  const current = [...flatNav, ...extraPages].find((i) => i.to === pathname);
  const crumbs = current
    ? current.group && current.group !== 'Main'
      ? [current.group, current.label]
      : [current.label]
    : [];

  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const searchRef = useRef(null);
  const inputRef = useRef(null);
  const menuRef = useRef(null);
  const notificationErrorShown = useRef(false);
  const toastRef = useRef(toast);
  toastRef.current = toast;
  const [unreadNotifications, setUnreadNotifications] = useState(0);

  const name = user?.name || 'Student';
  const firstName = name.split(' ')[0];
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return flatNav
      .filter((i) => i.label.toLowerCase().includes(q) || i.group.toLowerCase().includes(q))
      .slice(0, 6);
  }, [query]);

  // Ctrl/Cmd + K focuses the search box
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const onDown = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) setSearchOpen(false);
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  const go = (to) => {
    navigate(to);
    setQuery('');
    setSearchOpen(false);
    inputRef.current?.blur();
  };

  const onSearchKey = (e) => {
    if (e.key === 'Enter' && results[0]) go(results[0].to);
    if (e.key === 'Escape') {
      setQuery('');
      setSearchOpen(false);
      inputRef.current?.blur();
    }
  };

  const onLogout = () => {
    setMenuOpen(false);
    logout();
    navigate('/');
  };

  useEffect(() => {
    let active = true;
    const loadUnreadCount = async () => {
      try {
        const { data } = await notificationsAPI.unreadCount();
        if (active) {
          setUnreadNotifications(data.unreadCount);
          notificationErrorShown.current = false;
        }
      } catch (error) {
        if (active && !notificationErrorShown.current) {
          toastRef.current.error(
            'Notifications unavailable',
            error.response?.data?.error || 'Could not load your notification count.'
          );
          notificationErrorShown.current = true;
        }
      }
    };

    loadUnreadCount();
    const timer = window.setInterval(loadUnreadCount, 60_000);
    window.addEventListener('notifications:updated', loadUnreadCount);
    return () => {
      active = false;
      window.clearInterval(timer);
      window.removeEventListener('notifications:updated', loadUnreadCount);
    };
  }, [pathname]);

  const iconBtn =
    'w-9 h-9 rounded-md flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)] transition-colors';

  return (
    <header
      className="sticky top-0 z-30 h-14 px-3 sm:px-6 flex items-center gap-3 border-b"
      style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-line)' }}
    >
      {/* Mobile menu button */}
      <button type="button" onClick={onMenu} className={`lg:hidden ${iconBtn}`} aria-label="Open menu">
        <NavIcon name="menu" size={18} />
      </button>

      {/* Breadcrumb */}
      {crumbs.length > 0 && (
        <nav
          aria-label="Breadcrumb"
          className="hidden sm:flex items-center gap-1.5 text-[12px] text-[var(--text-muted)] whitespace-nowrap"
        >
          {crumbs.map((c, i) => (
            <React.Fragment key={c}>
              {i > 0 && <NavIcon name="chevronRight" size={11} />}
              <span className={i === crumbs.length - 1 ? 'text-[var(--text-main)] font-medium' : ''}>{c}</span>
            </React.Fragment>
          ))}
        </nav>
      )}

      {/* Search */}
      <div ref={searchRef} className="relative flex-1 max-w-md">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none">
          <NavIcon name="search" size={14} />
        </span>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSearchOpen(true);
          }}
          onFocus={() => setSearchOpen(true)}
          onKeyDown={onSearchKey}
          placeholder="Search pages, universities, careers"
          className="w-full h-9 pl-9 pr-14 rounded-md text-[13px] outline-none border text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:border-[var(--primary-green)]"
          style={{ background: 'var(--bg-main)', borderColor: 'var(--border-line)' }}
          aria-label="Search"
        />
        <kbd
          className="hidden sm:block absolute right-2 top-1/2 -translate-y-1/2 text-[10px] px-1.5 py-0.5 rounded border text-[var(--text-muted)]"
          style={{ borderColor: 'var(--border-line)' }}
        >
          Ctrl K
        </kbd>

        {searchOpen && query.trim() && (
          <div
            className="absolute left-0 right-0 top-11 rounded-lg border shadow-lg overflow-hidden"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-line)' }}
          >
            {results.length === 0 ? (
              <p className="px-3 py-3 text-[13px] text-[var(--text-muted)]">No matching pages.</p>
            ) : (
              <ul>
                {results.map((r) => (
                  <li key={r.to}>
                    <button
                      type="button"
                      onClick={() => go(r.to)}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-left text-[13px] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)]"
                    >
                      <NavIcon name={r.icon} size={14} />
                      <span className="flex-1 text-[var(--text-main)]">{r.label}</span>
                      <span className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">{r.group}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="flex-1 hidden sm:block" />

      {/* Right actions */}
      <div className="flex items-center gap-1 ml-auto sm:ml-0">
        <Link
          to="/notifications"
          className={`relative ${iconBtn}`}
          aria-label={unreadNotifications ? `${unreadNotifications} unread notifications` : 'Notifications'}
        >
          <NavIcon name="bell" size={16} />
          {unreadNotifications > 0 && (
            <span
              className="absolute -top-0.5 -right-1 min-w-4 h-4 px-1 rounded-full flex items-center justify-center text-[9px] font-bold text-white"
              style={{ background: 'var(--danger)' }}
              aria-hidden="true"
            >
              {unreadNotifications > 9 ? '9+' : unreadNotifications}
            </span>
          )}
        </Link>

        <button
          type="button"
          onClick={toggle}
          className={iconBtn}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <NavIcon name={isDark ? 'sun' : 'moon'} size={16} />
        </button>

        {/* Profile menu */}
        <div ref={menuRef} className="relative ml-1">
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="flex items-center gap-2 h-9 pl-1 pr-2 rounded-md hover:bg-[var(--bg-surface-elevated)] transition-colors"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
          >
            <span
              className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold text-white"
              style={{ background: 'var(--primary-green)' }}
            >
              {initials || 'S'}
            </span>
            <span className="hidden sm:block text-[13px] font-medium text-[var(--text-main)]">{firstName}</span>
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 top-11 w-48 rounded-lg border shadow-lg py-1"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-line)' }}
            >
              <div className="px-3 py-2 border-b" style={{ borderColor: 'var(--border-line)' }}>
                <p className="text-[13px] font-semibold text-[var(--text-main)] truncate">{name}</p>
                {user?.email && <p className="text-[11px] text-[var(--text-muted)] truncate">{user.email}</p>}
              </div>
              <Link
                to="/profile"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 text-[13px] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)]"
                role="menuitem"
              >
                <NavIcon name="user" size={14} /> Profile
              </Link>
              <Link
                to="/settings"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2 text-[13px] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)]"
                role="menuitem"
              >
                <NavIcon name="settings" size={14} /> Settings
              </Link>
              <button
                type="button"
                onClick={onLogout}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-[13px] text-[#C77B76] hover:bg-[var(--bg-surface-elevated)]"
                role="menuitem"
              >
                <NavIcon name="logout" size={14} /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}