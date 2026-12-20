import React from 'react';
import NavIcon from '../../components/layout/NavIcon';

export const FIELD_LABELS = {
  computing: 'Computing & IT',
  engineering: 'Engineering',
  business: 'Business & Management',
  sciences: 'Natural Sciences',
  social: 'Social Sciences & Law',
  health: 'Medicine & Health Sciences',
};

export const SECTOR_LABELS = { public: 'Public', private: 'Private' };

export const formatFee = (n) => (n == null ? 'Not read yet' : `PKR ${Number(n).toLocaleString('en-US')}`);

export function formatDeadline(iso) {
  if (!iso) return 'Not read yet';
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return 'Not read yet';
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

export function formatCheckedDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

export const signed = (n) => `${n > 0 ? '+' : ''}${n}`;

const GREEN = 'var(--primary-green)';
const AMBER = '#B9873B';
const RED = '#C0524A';

export const ELIGIBILITY = {
  likely: { label: 'Likely eligible', color: GREEN, bg: 'var(--soft-green)', bar: GREEN },
  borderline: { label: 'Borderline', color: '#8A6420', bg: 'rgba(185,135,59,0.16)', bar: AMBER },
  unlikely: { label: 'Unlikely', color: '#A5453E', bg: 'rgba(192,82,74,0.14)', bar: RED },
  unknown: { label: 'Not estimated', color: 'var(--text-muted)', bg: 'var(--bg-surface-elevated)', bar: 'var(--text-muted)' },
};

export function EligibilityBadge({ value }) {
  const e = ELIGIBILITY[value] ?? ELIGIBILITY.unknown;
  return (
    <span
      className="inline-block px-2 py-0.5 rounded border text-[10px] font-semibold whitespace-nowrap"
      style={{ color: e.color, background: e.bg, borderColor: 'var(--border-line)' }}
    >
      {e.label}
    </span>
  );
}

export const gapColor = (gap) => (gap >= 0 ? GREEN : RED);

/** Bar for the student's estimated aggregate, with a marker at last year's closing merit. Scale: 50% to 100%. */
export function MeritBar({ aggregate, merit, eligibility, width = 110 }) {
  if (aggregate == null || merit == null) return null;
  const pos = (v) => `${Math.max(0, Math.min(100, ((v - 50) / 50) * 100))}%`;
  return (
    <div
      className="relative h-1.5 rounded-full mt-1.5"
      style={{ width, background: 'var(--bg-surface-elevated)' }}
      role="img"
      aria-label={`Estimated aggregate ${aggregate} percent, last year's merit ${merit} percent`}
    >
      <div
        className="absolute inset-y-0 left-0 rounded-full"
        style={{ width: pos(aggregate), background: (ELIGIBILITY[eligibility] ?? ELIGIBILITY.borderline).bar }}
      />
      <span
        className="absolute -top-[3px] w-[2px] h-[10px] rounded"
        style={{ left: pos(merit), background: 'var(--text-main)' }}
        title="Last year's closing merit"
      />
    </div>
  );
}

/** What the "Data" column tells the student about where the numbers came from. */
export function dataTitle(u) {
  const when = formatCheckedDate(u.fetchedAt);
  switch (u.dataStatus) {
    case 'verified':
      return 'Checked against official sources.';
    case 'live':
      return `Read from the university website${when ? ` on ${when}` : ''}. Please confirm with the admissions office.`;
    case 'partial':
      return `Some values were read from the university website${when ? ` on ${when}` : ''}; the rest are not yet available.`;
    default:
      return 'Not read from the university website yet.';
  }
}

export function DataChip({ university }) {
  const status = university.dataStatus;
  const icon = status === 'sample' ? 'pencil' : status === 'partial' ? 'refresh' : 'check';
  const title = dataTitle(university);
  return (
    <span
      className="inline-flex items-center justify-center w-6 h-6 rounded border"
      style={{
        background: status === 'sample' ? 'var(--bg-surface-elevated)' : 'var(--soft-green)',
        borderColor: 'var(--border-line)',
        color: status === 'sample' ? 'var(--text-muted)' : 'var(--primary-green)',
      }}
      title={title}
      aria-label={title}
      role="img"
    >
      <NavIcon name={icon} size={11} />
    </span>
  );
}