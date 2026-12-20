import React from 'react';
import { Link } from 'react-router-dom';
import NavIcon from '../../components/layout/NavIcon';
import { Panel } from '../career/careerUi';
import {
  EligibilityBadge, MeritBar, DataChip, formatFee, formatDeadline, gapColor, signed, SECTOR_LABELS,
} from './uniUi';

const th = 'py-2.5 pr-4 text-left text-[10px] font-normal text-[var(--text-muted)] whitespace-nowrap';

export default function ResultsTable({ rows, saved, selected, onToggleSave, onToggleSelect, maxSelected }) {
  return (
    <Panel className="overflow-x-auto">
      <table className="w-full min-w-[840px] text-xs">
        <thead>
          <tr className="border-b" style={{ borderColor: 'var(--border-line)' }}>
            <th className="w-10 pl-4" scope="col"><span className="sr-only">Compare</span></th>
            <th className={th} scope="col">University</th>
            <th className={th} scope="col">Est. aggregate vs last merit</th>
            <th className={th} scope="col">Eligibility</th>
            <th className={th} scope="col">Fee / semester</th>
            <th className={th} scope="col">Deadline</th>
            <th className={th} scope="col">Data</th>
            <th className="w-8" scope="col"><span className="sr-only">Save</span></th>
            <th className="w-16 pr-4" scope="col"><span className="sr-only">Details</span></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((u) => {
            const isSaved = saved.has(u.id);
            const isSelected = selected.has(u.id);
            const disableSelect = !isSelected && selected.size >= maxSelected;
            const hasMerit = u.aggregate != null && u.lastMerit != null;
            return (
              <tr key={u.id} className="border-b last:border-b-0 align-middle" style={{ borderColor: 'var(--border-line)' }}>
                <td className="pl-4 py-3">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    disabled={disableSelect}
                    onChange={() => onToggleSelect(u.id)}
                    aria-label={`Compare ${u.shortName}`}
                    className="w-3.5 h-3.5 accent-[var(--primary-green)]"
                  />
                </td>
                <td className="py-3 pr-4">
                  <p className="font-semibold text-[var(--text-main)]">{u.shortName}</p>
                  <p className="mt-0.5 text-[10px] text-[var(--text-muted)]">
                    {u.city} · {SECTOR_LABELS[u.sector]}
                  </p>
                </td>
                <td className="py-3 pr-4">
                  {hasMerit ? (
                    <>
                      <p className="text-[11px] text-[var(--text-secondary)] whitespace-nowrap">
                        {u.aggregate}% / {u.lastMerit}%{' '}
                        <span style={{ color: gapColor(u.gap) }}>({signed(u.gap)})</span>
                      </p>
                      <MeritBar aggregate={u.aggregate} merit={u.lastMerit} eligibility={u.eligibility} />
                    </>
                  ) : (
                    <p className="text-[11px] text-[var(--text-muted)] whitespace-nowrap">Merit or weights not read yet</p>
                  )}
                </td>
                <td className="py-3 pr-4"><EligibilityBadge value={u.eligibility} /></td>
                <td className="py-3 pr-4 whitespace-nowrap text-[var(--text-main)]">{formatFee(u.feePerSemester)}</td>
                <td className="py-3 pr-4 whitespace-nowrap text-[var(--text-secondary)]">{formatDeadline(u.deadline)}</td>
                <td className="py-3 pr-4"><DataChip university={u} /></td>
                <td className="py-3">
                  <button
                    type="button"
                    onClick={() => onToggleSave(u.id)}
                    aria-pressed={isSaved}
                    aria-label={isSaved ? `Remove ${u.shortName} from saved` : `Save ${u.shortName}`}
                    className="w-7 h-7 rounded flex items-center justify-center text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)]"
                  >
                    <NavIcon name="bookmark" size={13} className={isSaved ? 'fill-current text-[var(--primary-green)]' : ''} />
                  </button>
                </td>
                <td className="py-3 pr-4 text-right">
                  <Link to={`/universities/${u.id}`} className="text-[var(--text-main)] hover:underline whitespace-nowrap">
                    Details
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </Panel>
  );
}