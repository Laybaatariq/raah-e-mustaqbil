import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { Sun, Moon } from '../ui/icons';
import { motion } from 'framer-motion';

/* ─── Nav items ────────────────────────────────────────────── */
const navLinks = [
  { to: '/',            label: 'Home' },
  { to: '/services',   label: 'Services' },
  { to: '/how-it-works', label: 'How It Works' },
];

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth();
  const { isDark, theme, setTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  /* ── Hover states ── */
  const [ctaHover,     setCtaHover]     = useState(false);
  const [signInHover,  setSignInHover]  = useState(false);
  const [logoutHover,  setLogoutHover]  = useState(false);
  const [dashHover,    setDashHover]    = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  /* ─── Pill shadow — deepen on scroll ─── */
  const pillShadow = scrolled
    ? (isDark ? '0 8px 36px rgba(0,0,0,0.35), 0 1px 0 rgba(255,255,255,0.05) inset' : '0 8px 36px rgba(0,0,0,0.1), 0 1px 0 rgba(255,255,255,0.5) inset')
    : (isDark ? '0 4px 24px rgba(0,0,0,0.24), 0 1px 0 rgba(255,255,255,0.04) inset' : '0 4px 24px rgba(0,0,0,0.06), 0 1px 0 rgba(255,255,255,0.4) inset');

  return (
    <>
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          pointerEvents: 'none',
        }}
        aria-label="Site header"
      >
        <div
          style={{
            pointerEvents: 'all',
            maxWidth: '1420px',
            width: 'calc(100% - 48px)',
            margin: '18px auto 0',
            height: '70px',
            borderRadius: '22px',
            padding: '0 14px 0 22px',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-line)',
            boxShadow: pillShadow,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            transition: 'box-shadow 300ms ease, background 300ms ease, border-color 300ms ease',
          }}
        >

          {/* ── Logo ── */}
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              textDecoration: 'none',
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #536B5B, #2A3A31)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M4 18h7a3 3 0 0 0 3-3V7" stroke="#DCE6DE" strokeWidth="2.2" strokeLinecap="round"/>
                <circle cx="4"  cy="18" r="2.2" fill="#DCE6DE"/>
                <circle cx="14" cy="4"  r="2.2" fill="#B99652"/>
              </svg>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
              <span
                style={{
                  fontFamily: "'Manrope', 'Inter', ui-sans-serif, system-ui, sans-serif",
                  fontWeight: 800,
                  fontSize: '15px',
                  color: 'var(--text-main)',
                  letterSpacing: '-0.02em',
                  whiteSpace: 'nowrap',
                }}
              >
                Raah-e-Mustaqbil <span style={{ color: 'var(--gold)' }}>AI</span>
              </span>
              <span
                style={{
                  fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
                  fontSize: '9px',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: 'var(--text-muted)',
                  marginTop: '3px',
                  fontWeight: 500,
                }}
              >
                Path to the Future
              </span>
            </div>
          </Link>

          {/* ── Desktop nav links ── */}
          <nav
            className="hidden lg:flex"
            style={{ display: 'none', alignItems: 'center', gap: '2px' }}
            aria-label="Primary navigation"
          >
            {navLinks.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className="nav-pill-link"
                  style={{
                    display: 'inline-flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '3px',
                    padding: '6px 14px',
                    borderRadius: '10px',
                    fontSize: '14px',
                    fontWeight: 500,
                    fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
                    color: isActive ? 'var(--text-main)' : 'var(--text-secondary)',
                    background: isActive ? 'var(--bg-surface-elevated)' : 'transparent',
                    textDecoration: 'none',
                    transition: 'color 180ms ease-out, background 180ms ease-out, transform 180ms ease-out',
                    letterSpacing: '-0.01em',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span
                      style={{
                        height: '2px',
                        width: '14px',
                        borderRadius: '2px',
                        background: 'var(--primary-green)',
                        display: 'block',
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* ── Desktop actions ── */}
          <div
            className="hidden lg:flex"
            style={{ display: 'none', alignItems: 'center', gap: '6px', flexShrink: 0 }}
          >
            {/* Theme Toggle */}
            <div className="relative flex items-center bg-transparent border rounded-md p-1 mr-2" style={{ borderColor: 'var(--border-line)' }}>
              <button
                onClick={() => setTheme('light')}
                aria-label="Light mode"
                className="p-1 rounded-sm transition-colors"
                style={{ background: theme === 'light' ? 'var(--bg-surface-elevated)' : 'transparent', color: theme === 'light' ? 'var(--primary-green)' : 'var(--text-muted)' }}
              >
                <Sun size={14} />
              </button>
              <button
                onClick={() => setTheme('system')}
                aria-label="System mode"
                className="p-1 rounded-sm transition-colors mx-1"
                style={{ background: theme === 'system' ? 'var(--bg-surface-elevated)' : 'transparent', color: theme === 'system' ? 'var(--primary-green)' : 'var(--text-muted)' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
              </button>
              <button
                onClick={() => setTheme('dark')}
                aria-label="Dark mode"
                className="p-1 rounded-sm transition-colors"
                style={{ background: theme === 'dark' ? 'var(--bg-surface-elevated)' : 'transparent', color: theme === 'dark' ? 'var(--primary-green)' : 'var(--text-muted)' }}
              >
                <Moon size={14} />
              </button>
            </div>

            {isAuthenticated ? (
              <>
                {/* Dashboard */}
                <Link
                  to="/dashboard"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    height: '40px',
                    padding: '0 16px',
                    borderRadius: '10px',
                    background: dashHover ? 'var(--bg-surface-elevated)' : 'transparent',
                    color: dashHover ? 'var(--text-main)' : 'var(--text-secondary)',
                    fontSize: '13.5px',
                    fontWeight: 500,
                    border: '1px solid var(--border-line)',
                    textDecoration: 'none',
                    whiteSpace: 'nowrap',
                    transition: 'background 180ms ease-out, color 180ms ease-out',
                    fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
                  }}
                  onMouseEnter={() => setDashHover(true)}
                  onMouseLeave={() => setDashHover(false)}
                >
                  Dashboard
                </Link>
                {/* User chip */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '0 12px 0 6px',
                    height: '40px',
                    borderRadius: '10px',
                    background: 'transparent',
                    border: '1px solid var(--border-line)',
                  }}
                >
                  <div
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      background: 'linear-gradient(135deg, #536B5B, #2A3A31)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '11px',
                      fontWeight: 700,
                      color: '#fff',
                      flexShrink: 0,
                    }}
                  >
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                  <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-main)' }}>
                    {user?.name || 'User'}
                  </span>
                </div>
                {/* Logout */}
                <button
                  onClick={logout}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    height: '40px',
                    padding: '0 14px',
                    borderRadius: '10px',
                    background: 'transparent',
                    color: logoutHover ? 'var(--danger)' : 'var(--text-muted)',
                    fontSize: '13.5px',
                    fontWeight: 500,
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'color 180ms ease-out',
                    fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
                  }}
                  onMouseEnter={() => setLogoutHover(true)}
                  onMouseLeave={() => setLogoutHover(false)}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                {/* Sign In */}
                <Link
                  to="/login"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    height: '40px',
                    padding: '0 14px',
                    borderRadius: '10px',
                    background: signInHover ? 'var(--bg-surface-elevated)' : 'transparent',
                    color: signInHover ? 'var(--text-main)' : 'var(--text-secondary)',
                    fontSize: '13.5px',
                    fontWeight: 500,
                    border: 'none',
                    textDecoration: 'none',
                    whiteSpace: 'nowrap',
                    transition: 'color 180ms ease-out, background 180ms ease-out',
                    fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
                  }}
                  onMouseEnter={() => setSignInHover(true)}
                  onMouseLeave={() => setSignInHover(false)}
                >
                  Sign In
                </Link>

                {/* Sign Up / Start Journey CTA */}
                <Link
                  to="/signup"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    height: '44px',
                    padding: '0 20px',
                    borderRadius: '14px',
                    background: ctaHover ? 'var(--primary-green-hover)' : 'var(--primary-green)',
                    color: '#FFFFFF',
                    fontSize: '13.5px',
                    fontWeight: 600,
                    textDecoration: 'none',
                    whiteSpace: 'nowrap',
                    transition: 'background 200ms ease-out',
                    letterSpacing: '-0.01em',
                    fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
                    border: 'none',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={() => setCtaHover(true)}
                  onMouseLeave={() => setCtaHover(false)}
                >
                  Start Your Journey
                  <span
                    style={{
                      display: 'inline-block',
                      transform: ctaHover ? 'translateX(3px)' : 'translateX(0)',
                      transition: 'transform 200ms ease-out',
                    }}
                  >
                    →
                  </span>
                </Link>
              </>
            )}
          </div>

          {/* ── Mobile hamburger ── */}
          <button
            className="lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '40px',
              height: '40px',
              borderRadius: '10px',
              background: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-line)',
              color: 'var(--text-main)',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              {mobileOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <>
                  <path d="M3 12h18" />
                  <path d="M3 6h18" />
                  <path d="M3 18h18" />
                </>
              )}
            </svg>
          </button>
        </div>

        {/* ─── Mobile drawer ─── */}
        {mobileOpen && (
          <div
            style={{
              pointerEvents: 'all',
              maxWidth: '1420px',
              width: 'calc(100% - 48px)',
              margin: '8px auto 0',
              borderRadius: '18px',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-line)',
              boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
              padding: '14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '3px',
            }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                style={{
                  display: 'block',
                  padding: '11px 14px',
                  borderRadius: '10px',
                  fontSize: '14px',
                  fontWeight: 500,
                  color: location.pathname === link.to ? 'var(--text-main)' : 'var(--text-secondary)',
                  background: location.pathname === link.to ? 'var(--bg-surface-elevated)' : 'transparent',
                  textDecoration: 'none',
                  fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif",
                  transition: 'background 150ms ease, color 150ms ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-surface-elevated)'; e.currentTarget.style.color = 'var(--text-main)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = location.pathname === link.to ? 'var(--bg-surface-elevated)' : 'transparent'; e.currentTarget.style.color = location.pathname === link.to ? 'var(--text-main)' : 'var(--text-secondary)'; }}
              >
                {link.label}
              </Link>
            ))}

            <div
              style={{
                marginTop: '10px',
                paddingTop: '12px',
                borderTop: '1px solid var(--border-line)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              {isAuthenticated ? (
                <>
                  <Link
                    to="/dashboard"
                    style={{
                      display: 'block',
                      textAlign: 'center',
                      padding: '12px',
                      borderRadius: '10px',
                      background: 'var(--bg-surface-elevated)',
                      border: '1px solid var(--border-line)',
                      color: 'var(--text-main)',
                      fontSize: '14px',
                      fontWeight: 500,
                      textDecoration: 'none',
                    }}
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={logout}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '10px',
                      background: 'transparent',
                      border: 'none',
                      color: 'var(--text-muted)',
                      fontSize: '14px',
                      fontWeight: 500,
                      cursor: 'pointer',
                    }}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    style={{
                      display: 'block',
                      textAlign: 'center',
                      padding: '12px',
                      borderRadius: '10px',
                      background: 'transparent',
                      border: '1px solid var(--border-line)',
                      color: 'var(--text-main)',
                      fontSize: '14px',
                      fontWeight: 500,
                      textDecoration: 'none',
                    }}
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    style={{
                      display: 'block',
                      textAlign: 'center',
                      padding: '12px',
                      borderRadius: '14px',
                      background: 'var(--primary-green)',
                      color: '#FFFFFF',
                      fontSize: '14px',
                      fontWeight: 600,
                      textDecoration: 'none',
                    }}
                  >
                    Start Your Journey →
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ─── Nav link hover styles (global injection) ─── */}
      <style>{`
        .nav-pill-link:hover {
          color: var(--text-main) !important;
          background: var(--bg-surface-elevated) !important;
          transform: translateY(-1px);
        }
        @media (min-width: 1024px) {
          nav[aria-label="Primary navigation"] { display: flex !important; }
          div[aria-label="Site header"] > div > div:nth-child(4) { display: flex !important; }
        }
      `}</style>
    </>
  );
}