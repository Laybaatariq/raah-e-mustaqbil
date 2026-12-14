import React from 'react';

/** White bordered surface used by every block on the Career Discovery page. */
export function Panel({ className = '', children, ...rest }) {
  return (
    <div
      className={`rounded-lg border ${className}`}
      style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-line)' }}
      {...rest}
    >
      {children}
    </div>
  );
}

/** Small pill. tone: "solid" (dark green), "outline", "soft". */
export function Chip({ children, tone = 'outline', className = '', ...rest }) {
  const tones = {
    solid: { background: 'var(--primary-green)', color: '#fff', borderColor: 'var(--primary-green)' },
    soft: { background: 'var(--soft-green)', color: 'var(--primary-green)', borderColor: 'var(--border-line)' },
    outline: { background: 'transparent', color: 'var(--text-secondary)', borderColor: 'var(--border-line)' },
  };
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[10px] font-semibold ${className}`}
      style={tones[tone]}
      {...rest}
    >
      {children}
    </span>
  );
}

export function ScoreBar({ value, light = false, className = '' }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div
      className={`h-1.5 rounded-full overflow-hidden ${className}`}
      style={{ background: 'var(--bg-surface-elevated)' }}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full"
        style={{ width: `${pct}%`, background: 'var(--primary-green)', opacity: light ? 0.55 : 1 }}
      />
    </div>
  );
}

export function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}