import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import NavIcon from '../../components/layout/NavIcon';
import { flatNav } from '../../components/layout/navConfig';

const quickPaths = ['/career', '/universities', '/skill-gap', '/academic', '/humraahi', '/profile'];

/** Starter dashboard. Replace the body once the real dashboard screen is shared. */
export default function DashboardPage() {
  const { user, isDemo } = useAuth();
  const firstName = (user?.name || 'Student').split(' ')[0];
  const quick = flatNav.filter((i) => quickPaths.includes(i.to));

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="font-manrope font-extrabold text-2xl text-[var(--text-main)]">
        Welcome back, {firstName}
      </h1>
      <p className="mt-1 text-sm text-[var(--text-secondary)]">
        Pick up where you left off, or start with one of the tools below.
        {isDemo && ' You are signed in with a demonstration account.'}
      </p>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {quick.map((q) => (
          <Link
            key={q.to}
            to={q.to}
            className="group rounded-lg border p-5 flex items-start gap-3 transition-colors hover:border-[var(--primary-green)]"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-line)' }}
          >
            <span
              className="w-9 h-9 rounded-md flex items-center justify-center shrink-0"
              style={{ background: 'var(--soft-green)', color: 'var(--primary-green)' }}
            >
              <NavIcon name={q.icon} size={16} />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-[var(--text-main)]">{q.label}</span>
              <span className="block text-xs text-[var(--text-muted)] mt-0.5">{q.group}</span>
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}