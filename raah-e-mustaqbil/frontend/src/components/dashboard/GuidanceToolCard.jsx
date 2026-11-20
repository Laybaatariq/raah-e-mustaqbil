import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '../ui/icons';

/**
 * GuidanceToolCard — individual tool card with status/progress indicator.
 * accentColor: subtle background tint to differentiate tools visually.
 */
export default function GuidanceToolCard({
  icon, title, description, to,
  status, progress, progressMax,
  accentColor = 'rgba(83,107,91,0.07)',
}) {
  const pct = progressMax ? Math.round((progress / progressMax) * 100) : null;
  const isStarted = progress > 0 || status === 'done';
  const isDone = status === 'done';

  return (
    <Link
      to={to}
      className="card group flex flex-col gap-3 p-4 sm:p-5 block transition-all duration-200 hover:shadow-card-hover hover:-translate-y-0.5"
      style={{ background: accentColor }}
    >
      <div className="flex items-start justify-between gap-2">
        {/* Icon container uses surface token so it reads on any accent tint */}
        <span
          className="w-9 h-9 rounded-md flex items-center justify-center shrink-0 shadow-sm"
          style={{ background: 'var(--bg-surface)', color: 'var(--primary-green)' }}
        >
          {icon}
        </span>
        {isDone ? (
          <span
            className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide shrink-0"
            style={{ background: 'var(--success-soft)', color: 'var(--success)' }}
          >
            Done
          </span>
        ) : isStarted ? (
          <span
            className="px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide shrink-0"
            style={{ background: 'var(--soft-green)', color: 'var(--primary-green)' }}
          >
            Active
          </span>
        ) : null}
      </div>

      <div>
        <h3 className="font-manrope font-bold text-sm" style={{ color: 'var(--text-main)' }}>
          {title}
        </h3>
        <p className="text-xs mt-0.5 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {description}
        </p>
      </div>

      {pct !== null && (
        <div>
          <div
            className="h-1 rounded-full overflow-hidden"
            style={{ background: 'var(--border-line)' }}
          >
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{ width: `${pct}%`, background: 'var(--primary-green)' }}
            />
          </div>
          <p className="text-[10px] mt-1" style={{ color: 'var(--text-muted)' }}>
            {progress} of {progressMax} complete
          </p>
        </div>
      )}

      <div
        className="flex items-center gap-1 text-xs font-semibold group-hover:gap-2 transition-all mt-auto"
        style={{ color: 'var(--primary-green)' }}
      >
        {isDone ? 'View report' : isStarted ? 'Continue' : 'Start'}
        <ArrowRight size={11} />
      </div>
    </Link>
  );
}
