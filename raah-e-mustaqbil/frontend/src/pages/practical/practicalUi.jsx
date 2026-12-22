import React from 'react';

export const fmtDate = (iso) => {
  if (!iso) return '';
  const d = new Date(`${iso}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
};

export const daysLeft = (iso) => {
  if (!iso) return null;
  return Math.ceil((Date.parse(`${iso}T00:00:00Z`) - Date.now()) / 864e5);
};

const STATUS = {
  live: { label: 'Read from official website', bg: 'var(--soft-green)', fg: 'var(--primary-green)' },
  not_found: { label: 'Checked, nothing announced yet', bg: 'var(--bg-surface-elevated)', fg: 'var(--text-secondary)' },
  pending: { label: 'Not checked yet', bg: 'var(--bg-surface-elevated)', fg: 'var(--text-muted)' },
};

export function StatusBadge({ status }) {
  const s = STATUS[status] ?? STATUS.pending;
  return (
    <span className="inline-block px-2 py-0.5 rounded border text-[10px] font-semibold" style={{ background: s.bg, color: s.fg, borderColor: 'var(--border-line)' }}>
      {s.label}
    </span>
  );
}

/** Shows the sentence the value came from, so the student can check it. */
export function SourceQuote({ evidence, sourceUrl }) {
  if (!evidence) return null;
  return (
    <p className="mt-1 text-[10px] text-[var(--text-muted)]">
      From the page: “{evidence}”{' '}
      {sourceUrl && (
        <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">open page</a>
      )}
    </p>
  );
}

export function UniversityPicker({ universities, value, onChange, disabled }) {
  return (
    <select
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      className="h-9 rounded-md border px-3 text-xs text-[var(--text-main)]"
      style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-line)' }}
      aria-label="Your selected university"
    >
      <option value="">Choose your university</option>
      {universities.map((u) => (
        <option key={u.id} value={u.id}>{u.shortName} · {u.city}</option>
      ))}
    </select>
  );
}