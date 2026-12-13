import React from 'react';
import { useLocation } from 'react-router-dom';
import { flatNav, extraPages } from '../components/layout/navConfig';

/** Temporary page for sidebar items whose real screen has not been built yet. */
export default function PlaceholderPage() {
  const { pathname } = useLocation();
  const match = [...flatNav, ...extraPages].find((p) => p.to === pathname);
  const title = match?.label || 'Page';

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="font-manrope font-extrabold text-2xl text-[var(--text-main)]">{title}</h1>
      <div
        className="mt-6 rounded-lg border p-8 text-center"
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-line)' }}
      >
        <p className="text-sm font-semibold text-[var(--text-main)]">This page is being built.</p>
        <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
          {title} will appear here once its screen is added.
        </p>
      </div>
    </div>
  );
}