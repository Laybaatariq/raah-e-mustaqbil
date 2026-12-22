import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import NavIcon from '../../components/layout/NavIcon';

const shortcuts = [
  {
    to: '/career',
    icon: 'compass',
    title: 'Explore careers',
    description: 'Find career paths that fit your interests and strengths.',
  },
  {
    to: '/universities',
    icon: 'university',
    title: 'Find universities',
    description: 'Compare options and discover programmes for your goals.',
  },
  {
    to: '/admissions',
    icon: 'clipboard',
    title: 'Plan admissions',
    description: 'Keep applications, entry tests, and scholarships organized.',
  },
  {
    to: '/humraahi',
    icon: 'message',
    title: 'Ask Humraahi',
    description: 'Get guidance and find answers from official education sources.',
  },
];

export default function DashboardPage() {
  const { user, isDemo } = useAuth();
  const firstName = String(user?.name || 'Student').trim().split(/\s+/)[0];

  return (
    <main className="mx-auto max-w-6xl">
      <header className="max-w-2xl">
        <p className="text-sm font-semibold text-[var(--primary-green)]">Your student workspace</p>
        <h1 className="mt-1 text-2xl font-extrabold text-[var(--text-main)]">
          Welcome back, {firstName}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
          Choose a tool to continue planning your studies and next steps.
          {isDemo && ' You are using a demonstration account.'}
        </p>
      </header>

      <section className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2" aria-label="Quick links">
        {shortcuts.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="group flex items-start gap-4 rounded-lg border p-5 transition-colors hover:border-[var(--primary-green)]"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-line)' }}
          >
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md"
              style={{ background: 'var(--soft-green)', color: 'var(--primary-green)' }}
            >
              <NavIcon name={item.icon} size={18} />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-[var(--text-main)]">{item.title}</span>
              <span className="mt-1 block text-xs leading-relaxed text-[var(--text-secondary)]">
                {item.description}
              </span>
            </span>
          </Link>
        ))}
      </section>
    </main>
  );
}
