import React from 'react';
import { Link } from 'react-router-dom';
import { Panel, Chip } from '../career/careerUi';
import {
  EligibilityBadge, formatFee, formatDeadline, gapColor, signed, FIELD_LABELS, SECTOR_LABELS,
} from './uniUi';

const pct = (n) => `${Math.round(n * 100)}%`;
const show = (v, f = (x) => x) => (v == null ? '—' : f(v));
const rowLabel = 'align-top py-2.5 pr-4 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)] w-32 text-left';

export default function CompareTable({ rows, onClear, programsHref, matchCriteria }) {
  return (
    <Panel className="p-4 sm:p-5 overflow-x-auto">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-bold text-[var(--text-main)]">Comparing {rows.length} universities</h3>
        <div className="flex items-center gap-3">
          <Link
            to={programsHref}
            state={{ universityMatchCriteria: matchCriteria }}
            className="text-[11px] font-medium text-[var(--primary-green)] hover:underline"
          >
            View their programmes
          </Link>
          <button type="button" onClick={onClear} className="text-[11px] text-[var(--text-secondary)] underline underline-offset-2">
            Clear selection
          </button>
        </div>
      </div>
      <table className="min-w-[520px] w-full text-xs text-[var(--text-secondary)]">
        <thead>
          <tr>
            <th className="w-32" />
            {rows.map((u) => (
              <th key={u.id} className="text-left pb-3 pr-4">
                <span className="block text-sm font-bold text-[var(--text-main)]">{u.shortName}</span>
                <span className="block mt-0.5 text-[10px] font-normal text-[var(--text-muted)]">
                  {u.city} · {SECTOR_LABELS[u.sector]}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="border-t" style={{ borderColor: 'var(--border-line)' }}>
            <th scope="row" className={rowLabel}>Your aggregate</th>
            {rows.map((u) => <td key={u.id} className="py-2.5 pr-4 font-semibold text-[var(--text-main)]">{show(u.aggregate, (x) => `${x}%`)}</td>)}
          </tr>
          <tr className="border-t" style={{ borderColor: 'var(--border-line)' }}>
            <th scope="row" className={rowLabel}>Last merit</th>
            {rows.map((u) => <td key={u.id} className="py-2.5 pr-4">{show(u.lastMerit, (x) => `${x}%`)}</td>)}
          </tr>
          <tr className="border-t" style={{ borderColor: 'var(--border-line)' }}>
            <th scope="row" className={rowLabel}>Gap</th>
            {rows.map((u) => (
              <td key={u.id} className="py-2.5 pr-4 font-semibold" style={{ color: u.gap == null ? undefined : gapColor(u.gap) }}>
                {show(u.gap, signed)}
              </td>
            ))}
          </tr>
          <tr className="border-t" style={{ borderColor: 'var(--border-line)' }}>
            <th scope="row" className={rowLabel}>Eligibility</th>
            {rows.map((u) => <td key={u.id} className="py-2.5 pr-4"><EligibilityBadge value={u.eligibility} /></td>)}
          </tr>
          <tr className="border-t" style={{ borderColor: 'var(--border-line)' }}>
            <th scope="row" className={rowLabel}>Fee / semester</th>
            {rows.map((u) => <td key={u.id} className="py-2.5 pr-4">{formatFee(u.feePerSemester)}</td>)}
          </tr>
          <tr className="border-t" style={{ borderColor: 'var(--border-line)' }}>
            <th scope="row" className={rowLabel}>Deadline</th>
            {rows.map((u) => <td key={u.id} className="py-2.5 pr-4">{formatDeadline(u.deadline)}</td>)}
          </tr>
          <tr className="border-t" style={{ borderColor: 'var(--border-line)' }}>
            <th scope="row" className={rowLabel}>Entry test</th>
            {rows.map((u) => <td key={u.id} className="py-2.5 pr-4">{u.testName ?? 'Not read yet'}</td>)}
          </tr>
          <tr className="border-t" style={{ borderColor: 'var(--border-line)' }}>
            <th scope="row" className={rowLabel}>Formula</th>
            {rows.map((u) => (
              <td key={u.id} className="py-2.5 pr-4">
                {u.weights
                  ? `Matric ${pct(u.weights.matric)} · Inter ${pct(u.weights.inter)} · Test ${pct(u.weights.test)}`
                  : 'Not read yet'}
              </td>
            ))}
          </tr>
          <tr className="border-t" style={{ borderColor: 'var(--border-line)' }}>
            <th scope="row" className={rowLabel}>Fields offered</th>
            {rows.map((u) => (
              <td key={u.id} className="py-2.5 pr-4">
                <div className="flex flex-wrap gap-1">{u.fields.map((f) => <Chip key={f}>{FIELD_LABELS[f] ?? f}</Chip>)}</div>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </Panel>
  );
}