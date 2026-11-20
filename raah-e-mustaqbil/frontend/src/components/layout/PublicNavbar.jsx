import React, { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import Logo from './Logo';
import { Menu, X, Bell, Sun, Moon } from '../ui/icons';

/* ─── Nav Items ─────────────────────────────────────────────── */
const links = [
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/explore',      label: 'Explore' },
  { to: '/about',        label: 'About' },
];

export default function PublicNavbar() {
  const { isAuthenticated, logout } = useAuth();
  const { isDark, toggle } = useTheme();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [ctaHover, setCtaHover] = useState(false);
  const [signInHover, setSignInHover] = useState(false);
  const [dashHover, setDashHover] = useState(false);
  const [signOutHover, setSignOutHover] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Fixed top container */}
      <header
        className="fixed top-0 left-0 right-0 z-50 pointer-events-none px-4 sm:px-6"
        aria-label="Site header"
      >
        <div
          className={`pointer-events-auto max-w-6xl mx-auto mt-4 sm:mt-5 h-[68px] sm:h-[72px] rounded-[22px] px-4 sm:px-6 flex items-center justify-between gap-4 transition-all duration-300 ${
            scrolled
              ? 'bg-[#101D18]/95 backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.35)] border border-[#263830]'
              : 'bg-[#101D18] shadow-[0_8px_28px_rgba(0,0,0,0.25)] border border-[#263830]'
          }`}
        >
          {/* ── Left: Logo ── */}
          <div className="flex items-center">
            <Logo size={32} tone="light" />
          </div>

          {/* ── Center: Desktop Navigation Links ── */}
          <nav
            className="hidden md:flex items-center gap-1.5"
            aria-label="Primary navigation"
          >
            {links.map((l) => (
              <NavLink
                key={l.label}
                to={l.to}
                className={({ isActive }) =>
                  `px-3.5 py-1.5 rounded-lg text-[13.5px] font-medium transition-all duration-180 flex items-center gap-1.5 ${
                    isActive
                      ? 'text-[#F2F5EF] bg-white/10 font-semibold'
                      : 'text-[#B7C3BC] hover:text-[#F2F5EF] hover:bg-white/5'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{l.label}</span>
                    {isActive && (
                      <span className="w-1 h-1 rounded-full bg-[#8FAF9A]" aria-hidden="true" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* ── Right: Desktop Actions ── */}
          <div className="hidden md:flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={toggle}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-8 rounded-lg flex items-center justify-center text-[#B7C3BC] hover:text-[#F2F5EF] hover:bg-white/5 border border-[#263830] transition-colors"
              title={isDark ? 'Light mode' : 'Dark mode'}
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            {isAuthenticated ? (
              <>
                <Link
                  to="/notifications"
                  aria-label="Notifications"
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-[#B7C3BC] hover:text-[#F2F5EF] hover:bg-white/5 transition-colors"
                >
                  <Bell size={16} />
                </Link>

                <Link
                  to="/dashboard"
                  onMouseEnter={() => setDashHover(true)}
                  onMouseLeave={() => setDashHover(false)}
                  className="h-10 px-4 rounded-xl text-[13.5px] font-medium border border-[#263830] text-[#F2F5EF] hover:bg-white/10 transition-all flex items-center"
                >
                  Dashboard
                </Link>

                <button
                  onClick={logout}
                  onMouseEnter={() => setSignOutHover(true)}
                  onMouseLeave={() => setSignOutHover(false)}
                  className="h-10 px-3 text-[13.5px] text-[#87968E] hover:text-[#C77B76] transition-colors font-medium"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onMouseEnter={() => setSignInHover(true)}
                  onMouseLeave={() => setSignInHover(false)}
                  className="h-10 px-3 text-[13.5px] font-medium text-[#F2F5EF] hover:text-white transition-colors flex items-center"
                >
                  Sign In
                </Link>

                <Link
                  to="/register"
                  onMouseEnter={() => setCtaHover(true)}
                  onMouseLeave={() => setCtaHover(false)}
                  className="h-10 px-5 rounded-xl bg-[#6B7D66] dark:bg-[#8FAF9A] hover:bg-[#566954] dark:hover:bg-[#A5BEAE] text-white dark:text-[#0D1713] text-[13.5px] font-bold transition-all duration-200 shadow-sm flex items-center gap-1.5 group"
                >
                  <span>Start Your Journey</span>
                  <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
                    →
                  </span>
                </Link>
              </>
            )}
          </div>

          {/* ── Mobile Hamburger & Theme Toggle ── */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={toggle}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-[#B7C3BC] border border-[#263830]"
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <button
              onClick={() => setOpen((o) => !o)}
              className="w-9 h-9 rounded-lg flex items-center justify-center text-white bg-white/10 border border-[#263830]"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* ── Mobile Drawer ── */}
        {open && (
          <div className="pointer-events-auto max-w-6xl mx-auto mt-2 rounded-[18px] bg-[#101D18] border border-[#263830] p-5 shadow-[0_12px_40px_rgba(0,0,0,0.5)] md:hidden flex flex-col gap-2">
            {links.map((l) => (
              <NavLink
                key={l.label}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive ? 'bg-white/10 text-white font-semibold' : 'text-[#B7C3BC] hover:bg-white/5'
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}

            <div className="pt-3 mt-1 border-t border-[#263830] flex flex-col gap-2">
              {isAuthenticated ? (
                <>
                  <Link
                    to="/dashboard"
                    onClick={() => setOpen(false)}
                    className="h-10 rounded-xl bg-[#6B7D66] dark:bg-[#8FAF9A] text-white dark:text-[#0D1713] text-sm font-bold flex items-center justify-center"
                  >
                    Go to Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setOpen(false);
                    }}
                    className="h-10 text-sm text-[#C77B76] font-medium"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setOpen(false)}
                    className="h-10 rounded-xl border border-[#263830] text-[#F2F5EF] text-sm font-medium flex items-center justify-center"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setOpen(false)}
                    className="h-10 rounded-xl bg-[#6B7D66] dark:bg-[#8FAF9A] text-white dark:text-[#0D1713] text-sm font-bold flex items-center justify-center gap-1.5"
                  >
                    Start Your Journey →
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}