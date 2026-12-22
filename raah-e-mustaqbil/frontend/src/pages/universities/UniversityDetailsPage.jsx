import React, { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import NavIcon from '../../components/layout/NavIcon';
import { useToast } from '../../components/ui/Toast';
import { isDemoMode } from '../../services/careerService';
import * as universityService from '../../services/universityService';
import { Panel, Chip } from '../career/careerUi';
import {
  EligibilityBadge, DataChip, dataTitle, formatFee, formatDeadline, gapColor, signed, FIELD_LABELS, SECTOR_LABELS,
} from './uniUi';

const pct = (n) => `${Math.round(n * 100)}%`;

function Fact({ label, children }) {
  return (
    <div className="rounded-md border p-3" style={{ borderColor: 'var(--border-line)', background: 'var(--bg-surface-elevated)' }}>
      <p className="text-[10px] uppercase tracking-wider text-[var(--text-muted)]">{label}</p>
      <p className="mt-0.5 text-sm font-bold text-[var(--text-main)]">{children}</p>
    </div>
  );
}

export default function UniversityDetailsPage() {
  const { id } = useParams();
  const toast = useToast();
  const [data, setData] = useState(null);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      if (isDemoMode()) throw new Error(universityService.DEMO_MESSAGE);
      const [detail, savedIds] = await Promise.all([universityService.getUniversity(id), universityService.getSaved()]);
      setData(detail);
      setSaved(savedIds.includes(id));
      setError('');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  const toggleSave = async () => {
    const was = saved;
    setSaved(!was);
    try {
      if (was) await universityService.unsaveUniversity(id);
      else await universityService.saveUniversity(id);
    } catch (err) {
      setSaved(was);
      toast.error('Could not update saved items', err.message);
    }
  };

  const refresh = async () => {
    setRefreshing(true);
    try {
      const out = await universityService.refreshUniversity(id);
      if (out.skipped) toast.success('Already up to date', out.reason);
      else if (out.error) toast.error('Update not completed', out.error);
      else if (!out.updated?.length) toast.error('Nothing confirmed', 'The website pages did not state clear values we could confirm.');
      else toast.success('Updated from the website', `${out.updated.length} value${out.updated.length === 1 ? '' : 's'} confirmed.`);
      await load();
    } catch (err) {
      toast.error('Could not update', err.message);
    } finally {
      setRefreshing(false);
    }
  };

  if (loading) return <p className="text-xs text-[var(--text-muted)]">Loading…</p>;

  if (error || !data) {
    return (
      <div className="max-w-3xl mx-auto">
        <Link to="/universities" className="text-xs text-[var(--text-secondary)] underline underline-offset-2">← University Match</Link>
        <Panel className="mt-4 p-6 text-center">
          <p className="text-sm font-semibold text-[var(--text-main)]">We could not load this university</p>
          <p className="mt-1.5 text-xs text-[var(--text-secondary)]">{error}</p>
        </Panel>
      </div>
    );
  }

  const { university: u, estimate, meta } = data;
  const merit = u.lastMerit ?? estimate?.lastMerit ?? u.approximateLastMerit ?? null;
  const meritApproximate = u.lastMerit == null;
  const fee = u.feePerSemester ?? u.approximateFeePerSemester ?? null;
  const deadline = u.deadline ?? u.approximateDeadlineLabel ?? null;

  return (
    <div className="max-w-3xl mx-auto">
      <Link to="/universities" className="text-xs text-[var(--text-secondary)] underline underline-offset-2">← University Match</Link>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-[var(--text-main)]">{u.name}</h1>
          <p className="mt-1 text-xs text-[var(--text-muted)]">{u.city} · {SECTOR_LABELS[u.sector]}</p>
        </div>
        <button
          type="button"
          onClick={toggleSave}
          aria-pressed={saved}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border text-xs font-medium text-[var(--text-main)] hover:bg-[var(--bg-surface-elevated)]"
          style={{ borderColor: 'var(--border-line)' }}
        >
          <NavIcon name="bookmark" size={13} className={saved ? 'fill-current' : ''} />
          {saved ? 'Saved' : 'Save'}
        </button>
      </div>

      <Panel className="mt-4 p-4 flex items-start gap-3">
        <DataChip university={u} />
        <div className="text-[11px] text-[var(--text-secondary)] leading-relaxed">
          <p>{dataTitle(u)}</p>
          {u.sources.length > 0 && (
            <ul className="mt-1.5 space-y-0.5">
              {u.sources.map((s) => (
                <li key={s}>
                  <a href={s} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline underline-offset-2 break-all">
                    {s} <NavIcon name="external" size={10} />
                  </a>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-2 flex flex-wrap items-center gap-3">
            {u.website && (
              <a href={u.website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-[var(--text-main)] underline underline-offset-2">
                Official website <NavIcon name="external" size={10} />
              </a>
            )}
            {meta?.liveConfigured && u.dataStatus !== 'verified' && (
              <button
                type="button"
                onClick={refresh}
                disabled={refreshing}
                className="inline-flex items-center gap-1 font-medium text-[var(--primary-green)] underline underline-offset-2 disabled:opacity-60"
              >
                <NavIcon name="refresh" size={11} className={refreshing ? 'animate-spin' : ''} />
                {refreshing ? 'Reading the website…' : 'Refresh from website'}
              </button>
            )}
          </div>
        </div>
      </Panel>

      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Fact label="Fee / semester">{fee != null ? <>{u.feePerSemester == null && '~ '}{formatFee(fee)}</> : 'Not read yet'}</Fact>
        <Fact label="Deadline">{u.deadline ? formatDeadline(u.deadline) : (deadline ?? 'Not read yet')}</Fact>
        <Fact label="Last merit">{merit != null ? <>{meritApproximate && '~ '}{merit}%</> : 'Not read yet'}</Fact>
        <Fact label="Entry test">{u.testName ?? 'Not read yet'}</Fact>
        {u.testDate && <Fact label="Entry test date">{formatDeadline(u.testDate)}</Fact>}
      </div>

      <Panel className="mt-4 p-5">
        <h2 className="text-xs font-bold text-[var(--text-main)]">How your estimate is worked out</h2>
        {estimate && estimate.aggregate != null ? (
          <>
            <table className="mt-3 w-full text-xs">
              <thead>
                <tr className="text-left text-[10px] text-[var(--text-muted)]">
                  <th className="py-1.5 font-normal">Part</th>
                  <th className="py-1.5 font-normal">Your score</th>
                  <th className="py-1.5 font-normal">Weight</th>
                  <th className="py-1.5 font-normal text-right">Points</th>
                </tr>
              </thead>
              <tbody>
                {estimate.parts.map((p) => (
                  <tr key={p.key} className="border-t" style={{ borderColor: 'var(--border-line)' }}>
                    <td className="py-2 text-[var(--text-main)]">{p.label}</td>
                    <td className="py-2 text-[var(--text-secondary)]">{p.pct}%</td>
                    <td className="py-2 text-[var(--text-secondary)]">{pct(p.weight)}</td>
                    <td className="py-2 text-right text-[var(--text-main)]">{p.points}</td>
                  </tr>
                ))}
                <tr className="border-t font-semibold" style={{ borderColor: 'var(--border-line)' }}>
                  <td className="py-2 text-[var(--text-main)]" colSpan={3}>Estimated aggregate</td>
                  <td className="py-2 text-right text-[var(--text-main)]">{estimate.aggregate}%</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
              {estimate.isApproximate ? 'Approximate last merit' : 'Last merit'} {estimate.lastMerit}% →{' '}
              <span className="font-semibold" style={{ color: gapColor(estimate.gap) }}>{signed(estimate.gap)} points</span>
              <EligibilityBadge value={estimate.eligibility} />
            </p>
          </>
        ) : (
          <p className="mt-2 text-xs text-[var(--text-secondary)]">
            Enter your marks in <Link to="/universities" className="underline underline-offset-2 font-medium">University Match</Link> to calculate your estimated aggregate.
          </p>
        )}
      </Panel>

      {u.programs?.length > 0 && (
        <Panel className="mt-4 p-5">
          <h2 className="text-xs font-bold text-[var(--text-main)]">Programs listed on the website</h2>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {u.programs.map((p) => <Chip key={p}>{p}</Chip>)}
          </div>
          <p className="mt-2.5 text-[10px] text-[var(--text-muted)]">
            Names are copied from the university website. Check that a program is open for the current intake.
          </p>
        </Panel>
      )}

      <Panel className="mt-4 p-5">
        <h2 className="text-xs font-bold text-[var(--text-main)]">Fields offered</h2>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {u.fields.map((f) => <Chip key={f} tone="soft">{FIELD_LABELS[f] ?? f}</Chip>)}
        </div>
      </Panel>

      <p className="mt-4 text-[10px] leading-relaxed text-[var(--text-muted)]">
        Eligibility is an estimate. Merit, fees, deadlines and formulas change every admission cycle, so always confirm with the official admissions office.
      </p>
    </div>
  );
}