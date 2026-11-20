import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import Sidebar from './Sidebar';
import MobileNav from './MobileNav';
import Avatar from '../ui/Avatar';
import { Menu, Bell, Sun, Moon } from '../ui/icons';

/**
 * Authenticated app shell: dark sidebar on desktop,
 * drawer + bottom navigation on mobile.
 */
export default function AppLayout({ children }) {
  const { user } = useAuth();
  const { profile, notifications } = useApp();
  const { isDark, toggle, theme, setTheme } = useTheme();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const unread = notifications.filter((n) => !n.read).length;
  const displayName = user?.name || profile?.name || 'Student';
  const firstName = displayName.split(' ')[0];

  return (
    <div className="min-h-screen">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:pl-[232px] flex flex-col min-h-screen">
        {/* Top bar */}
        <header 
          className="sticky top-0 z-30 border-b h-[60px] flex items-center px-4 sm:px-6 lg:px-8 gap-4"
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-line)' }}
        >
          <button
            className="lg:hidden p-2 -ml-2 rounded-md transition-colors"
            style={{ color: 'var(--text-muted)' }}
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
            onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-surface-elevated)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <Menu size={19} />
          </button>

          {/* Search stub */}
          <div 
            className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-md border text-xs w-56 cursor-text transition-colors select-none"
            style={{ background: 'var(--bg-main)', borderColor: 'var(--border-line)', color: 'var(--text-muted)' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--primary-green)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border-line)'}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <span>Search anything…</span>
            <kbd className="ml-auto text-[10px] font-mono opacity-40 hidden xl:inline">Ctrl K</kbd>
          </div>

          <div className="flex-1" />

          {/* Theme Toggle */}
          <div className="relative flex items-center bg-transparent border rounded-md p-1" style={{ borderColor: 'var(--border-line)' }}>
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

          {/* Notifications */}
          <Link
            to="/notifications"
            className="relative p-2 rounded-md transition-colors"
            style={{ color: 'var(--text-muted)' }}
            aria-label={`Notifications${unread ? ` (${unread} unread)` : ''}`}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-surface-elevated)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <Bell size={17} />
            {unread > 0 && (
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full" style={{ background: 'var(--danger)' }} />
            )}
          </Link>

          {/* Profile */}
          <Link
            to="/profile"
            className="flex items-center gap-2 pl-3 border-l ml-1"
            style={{ borderColor: 'var(--border-line)' }}
            aria-label="Your profile"
          >
            <span className="hidden sm:block text-xs font-medium" style={{ color: 'var(--text-muted)' }}>{firstName}</span>
            <Avatar name={displayName} size="sm" />
          </Link>
        </header>

        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-7 pb-24 lg:pb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <MobileNav />
    </div>
  );
}