import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { useTheme } from '../../context/ThemeContext';

const columns = [
  {
    title: 'Core Agents',
    links: [
      { to: '/career',       label: 'Career Discovery' },
      { to: '/universities', label: 'University Match' },
      { to: '/fyp/studio',   label: 'FYP & Thesis Supporter' },
      { to: '/jobs',         label: 'Job Hunter' },
    ],
  },
  {
    title: 'Platform',
    links: [
      { to: '/how-it-works', label: 'How It Works' },
      { to: '/explore',      label: 'Explore' },
      { to: '/about',        label: 'About' },
    ],
  },
  {
    title: 'Account',
    links: [
      { to: '/login',     label: 'Sign In' },
      { to: '/register',  label: 'Create Account' },
      { to: '/dashboard', label: 'Dashboard' },
    ],
  },
];

export default function Footer() {
  const { isDark } = useTheme();

  return (
    <footer
      className="border-t transition-colors"
      style={{
        background: 'var(--bg-surface)',
        borderColor: 'var(--border-line)',
        transition: 'background-color 300ms ease, border-color 300ms ease',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <Logo size={32} tone={isDark ? "light" : "dark"} />
            <p className="mt-4 text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm">
              Personalized academic and career guidance designed around the realities of Pakistani students —
              from Matric to graduation and your first job.
            </p>
            <div className="mt-5 flex flex-col gap-1">
              <p className="text-xs text-[var(--text-muted)] font-medium">University of Education, Lahore</p>
              <p className="text-xs text-[var(--text-muted)] opacity-75">Final Year Project · راہِ مستقبل</p>
            </div>
          </div>

          {/* Link columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)] mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-sm text-[var(--text-secondary)] hover:text-[var(--primary-green)] transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-[var(--border-line)] flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} Raah-e-Mustaqbil AI. All rights reserved.
          </p>
          <p className="text-xs text-[var(--text-muted)] opacity-75">
            راہِ مستقبل — every student deserves guidance.
          </p>
        </div>
      </div>
    </footer>
  );
}