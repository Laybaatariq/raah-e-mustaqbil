import React, { useEffect, useState } from 'react';
import { Panel, Chip, ScoreBar } from './careerUi';

const MAX_COMPARE = 3;

export default function CompareTab({ result, onStart }) {
  const recs = result?.recommendations ?? [];
  const [picked, setPicked] = useState(() => recs.slice(0, MAX_COMPARE).map((r) => r.careerId));

  useEffect(() => {
    setPicked((result?.recommendations ?? []).slice(0, MAX_COMPARE).map((r) => r.careerId));
  }, [result?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  if (recs.length < 2) {
    return (
      <Panel className="p-8 text-center">
        <p className="text-sm font-semibold text-[var(--text-main)]">Nothing to compare yet</p>
        <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
          Complete an interview to compare your top careers side by side.
        </p>
        <button
          type="button"
          onClick={onStart}
          className="mt-4 inline-flex items-center h-9 px-4 rounded-md text-xs font-semibold text-white"
          style={{ background: 'var(--primary-green)' }}
        >
          Start interview
        </button>
      </Panel>
    );
  }

  const toggle = (id) =>
    setPicked((p) => {
      if (p.includes(id)) return p.length > 1 ? p.filter((x) => x !== id) : p;
      if (p.length >= MAX_COMPARE) return p;
      return [...p, id];
    });

  const columns = recs.filter((r) => picked.includes(r.careerId));
  const rowLabel = 'align-top py-3 pr-4 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)] w-28 text-left';

  return (
    <div className="space-y-4">
      <Panel className="p-4">
        <p className="text-xs font-semibold text-[var(--text-main)]">Choose up to {MAX_COMPARE} careers</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {recs.map((r) => {
            const on = picked.includes(r.careerId);
            return (
              <button
                key={r.careerId}
                type="button"
                onClick={() => toggle(r.careerId)}
                aria-pressed={on}
                className="px-3 py-1.5 rounded-md border text-xs transition-colors"
                style={{
                  borderColor: on ? 'var(--primary-green)' : 'var(--border-line)',
                  background: on ? 'var(--soft-green)' : 'var(--bg-surface)',
                  color: on ? 'var(--text-main)' : 'var(--text-secondary)',
                  fontWeight: on ? 600 : 400,
                }}
              >
                {r.title}
              </button>
            );
          })}
        </div>
      </Panel>

      <Panel className="p-4 sm:p-5 overflow-x-auto">
        <table className="min-w-[560px] w-full text-xs text-[var(--text-secondary)]">
          <thead>
            <tr>
              <th className="w-28" />
              {columns.map((c) => (
                <th key={c.careerId} className="text-left align-bottom pb-3 pr-4">
                  <span className="block text-sm font-bold text-[var(--text-main)]">{c.title}</span>
                  <span className="block mt-0.5 text-[10px] font-normal text-[var(--text-muted)]">{c.field}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor: 'var(--border-line)' }}>
            <tr style={{ borderColor: 'var(--border-line)' }}>
              <th scope="row" className={rowLabel}>Indicative score</th>
              {columns.map((c) => (
                <td key={c.careerId} className="py-3 pr-4 align-top">
                  <span className="text-base font-bold text-[var(--text-main)]">{c.score}</span>
                  <ScoreBar value={c.score} className="mt-2 max-w-[140px]" />
                </td>
              ))}
            </tr>
            <tr style={{ borderColor: 'var(--border-line)' }}>
              <th scope="row" className={rowLabel}>Typical degrees</th>
              {columns.map((c) => (
                <td key={c.careerId} className="py-3 pr-4 align-top">
                  <div className="flex flex-wrap gap-1.5">
                    {c.degrees.map((d) => <Chip key={d}>{d}</Chip>)}
                  </div>
                </td>
              ))}
            </tr>
            <tr style={{ borderColor: 'var(--border-line)' }}>
              <th scope="row" className={rowLabel}>Why it fits</th>
              {columns.map((c) => (
                <td key={c.careerId} className="py-3 pr-4 align-top">
                  <ul className="space-y-1.5 list-disc pl-4">{c.whyFit.map((t) => <li key={t}>{t}</li>)}</ul>
                </td>
              ))}
            </tr>
            <tr style={{ borderColor: 'var(--border-line)' }}>
              <th scope="row" className={rowLabel}>Consider</th>
              {columns.map((c) => (
                <td key={c.careerId} className="py-3 pr-4 align-top">
                  <ul className="space-y-1.5 list-disc pl-4">{c.consider.map((t) => <li key={t}>{t}</li>)}</ul>
                </td>
              ))}
            </tr>
            <tr style={{ borderColor: 'var(--border-line)' }}>
              <th scope="row" className={rowLabel}>First step</th>
              {columns.map((c) => (
                <td key={c.careerId} className="py-3 pr-4 align-top">{c.roadmap[0]?.detail}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </Panel>
    </div>
  );
}