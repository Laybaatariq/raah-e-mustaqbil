import React from 'react';
import { Link } from 'react-router-dom';
import { formatFee, formatDeadline, signed, SECTOR_LABELS } from './uniUi';

const ELIGIBILITY = {
  likely: { label: 'Likely eligible', color: 'var(--primary-green)', bg: 'var(--soft-green)' },
  borderline: { label: 'Borderline', color: '#8A6420', bg: 'rgba(185,135,59,0.14)' },
  unlikely: { label: 'Unlikely', color: '#A5453E', bg: 'rgba(192,82,74,0.12)' },
  unknown: { label: 'Not estimated', color: 'var(--text-muted)', bg: 'var(--bg-surface-elevated)' },
};

const SOURCE = {
  live: 'Read from official website',
  partial: 'Partly confirmed',
  sample: 'Not confirmed yet',
};

const muted = 'text-[var(--text-muted)]';

function Figure({ label, children }) {
  return (
    <div>
      <p className="text-[11px] text-[var(--text-muted)]">{label}</p>
      <p className="mt-0.5 text-[13px] font-medium tabular-nums text-[var(--text-main)]">{children}</p>
    </div>
  );
}

function UniversityCard({ u, isSaved, isSelected, disableSelect, onToggleSave, onToggleSelect }) {
  const elig = ELIGIBILITY[u.eligibility] ?? ELIGIBILITY.unknown;
  const hasMerit = u.aggregate != null && u.lastMerit != null;
  const displayMerit = u.lastMerit ?? u.approximateLastMerit;
  const displayFee = u.feePerSemester ?? u.approximateFeePerSemester;
  const displayDeadline = u.deadline ?? u.approximateDeadlineLabel;
  const usesApproximation = u.lastMerit == null || u.feePerSemester == null || u.deadline == null;

  return (
    <article
      className="flex flex-col rounded-md border p-5 bg-[var(--bg-surface)] border-[var(--border-line)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-[15px] font-semibold tracking-tight text-[var(--text-main)] truncate">{u.shortName}</h3>
          <p className="mt-0.5 text-[12px] text-[var(--text-muted)] truncate">
            {u.city} · {SECTOR_LABELS[u.sector]}
          </p>
        </div>
        <span
          className="shrink-0 rounded px-2 py-0.5 text-[11px] font-medium"
          style={{ color: elig.color, background: elig.bg }}
        >
          {elig.label}
        </span>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 border-t pt-4" style={{ borderColor: 'var(--border-line)' }}>
        <Figure label="Your aggregate">
          {u.aggregate != null ? `${u.aggregate}%` : <span className={muted}>—</span>}
        </Figure>
        <Figure label="Last year's merit">
          {displayMerit != null ? (
            <>{u.lastMerit == null && <span className={muted}>~ </span>}{displayMerit}%</>
          ) : <span className={muted}>Not confirmed</span>}
        </Figure>
        <Figure label="Difference">
          {hasMerit ? (
            <span style={{ color: u.gap >= 0 ? 'var(--primary-green)' : '#A5453E' }}>
              {u.lastMerit == null && <span className={muted}>~ </span>}{signed(u.gap)} points
            </span>
          ) : (
            <span className={muted}>—</span>
          )}
        </Figure>
        <Figure label="Fee per semester">
          {displayFee != null ? (
            <>{u.feePerSemester == null && <span className={muted}>~ </span>}{formatFee(displayFee)}</>
          ) : <span className={muted}>Not confirmed</span>}
        </Figure>
        <Figure label="Deadline">
          {u.deadline ? formatDeadline(u.deadline) : (
            displayDeadline ? <span className="font-medium">{displayDeadline}</span> : <span className={muted}>Not confirmed</span>
          )}
        </Figure>
        <Figure label="Source">
          <span className="text-[12px] font-normal text-[var(--text-secondary)]">
            {usesApproximation ? 'Approximate — verify' : (SOURCE[u.dataStatus] ?? SOURCE.sample)}
          </span>
        </Figure>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4" style={{ borderColor: 'var(--border-line)' }}>
        <label className="flex items-center gap-2 text-[12px] text-[var(--text-secondary)] cursor-pointer">
          <input
            type="checkbox"
            checked={isSelected}
            disabled={disableSelect}
            onChange={() => onToggleSelect(u.id)}
            className="w-3.5 h-3.5 accent-[var(--primary-green)]"
          />
          Compare
        </label>

        <div className="flex items-center gap-4 text-[12px]">
          {u.website && (
            <a href={u.website} target="_blank" rel="noopener noreferrer" className="text-[var(--text-secondary)] underline underline-offset-2">
              Website
            </a>
          )}
          <button
            type="button"
            onClick={() => onToggleSave(u.id)}
            aria-pressed={isSaved}
            className="text-[var(--text-secondary)] hover:text-[var(--text-main)]"
          >
            {isSaved ? 'Saved' : 'Save'}
          </button>
          <Link to={`/universities/${u.id}`} className="font-medium text-[var(--text-main)] hover:underline">
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function ResultsTable({ rows, saved, selected, onToggleSave, onToggleSelect, maxSelected }) {
  const withMerit = rows.filter((r) => r.aggregate != null && r.lastMerit != null).length;

  return (
    <div>
      <p className="mb-4 text-[12px] text-[var(--text-muted)]">
        <span className="font-medium text-[var(--text-main)]">{rows.length}</span> universities ·{' '}
        {withMerit} with a confirmed merit figure
      </p>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {rows.map((u) => (
          <UniversityCard
            key={u.id}
            u={u}
            isSaved={saved.has(u.id)}
            isSelected={selected.has(u.id)}
            disableSelect={!selected.has(u.id) && selected.size >= maxSelected}
            onToggleSave={onToggleSave}
            onToggleSelect={onToggleSelect}
          />
        ))}
      </div>
    </div>
  );
}