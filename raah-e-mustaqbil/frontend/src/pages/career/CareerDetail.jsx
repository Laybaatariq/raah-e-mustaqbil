import React from 'react';
import NavIcon from '../../components/layout/NavIcon';
import { Chip } from './careerUi';

const sectionLabel = 'text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]';

/** "Why it fits" and "Consider" columns. */
export function WhyConsider({ career }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
      <div>
        <p className={sectionLabel}>Why it fits</p>
        <ul className="mt-2.5 space-y-2">
          {career.whyFit.map((t) => (
            <li key={t} className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
              <NavIcon name="check" size={13} className="mt-0.5 shrink-0 text-[var(--primary-green)]" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className={sectionLabel}>Consider</p>
        <ul className="mt-2.5 space-y-2">
          {career.consider.map((t) => (
            <li key={t} className="flex items-start gap-2 text-xs text-[var(--text-secondary)]">
              <NavIcon name="info" size={13} className="mt-0.5 shrink-0 text-[#B9873B]" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Short personal note written by the AI assistant (only present when the AI is switched on). */
export function HumraahiNote({ text }) {
  if (!text) return null;
  return (
    <div
      className="mt-4 flex items-start gap-2 rounded-md border px-3 py-2.5 text-xs text-[var(--text-secondary)]"
      style={{ background: 'var(--soft-green)', borderColor: 'var(--border-line)' }}
    >
      <NavIcon name="message" size={13} className="mt-0.5 shrink-0 text-[var(--primary-green)]" />
      <p><span className="font-semibold text-[var(--text-main)]">Humraahi: </span>{text}</p>
    </div>
  );
}

/** Numbered four-step roadmap plus typical degrees. */
export function Roadmap({ career }) {
  return (
    <div>
      <h3 className="text-[13px] font-bold text-[var(--text-main)]">Career roadmap</h3>
      <ol className="mt-4 space-y-5">
        {career.roadmap.map((step, i) => (
          <li key={step.label} className="flex items-start gap-3">
            <span
              className="w-5 h-5 rounded-full border flex items-center justify-center text-[10px] text-[var(--text-secondary)] shrink-0"
              style={{ borderColor: 'var(--border-line)', background: 'var(--bg-surface)' }}
            >
              {i + 1}
            </span>
            <div>
              <p className="text-xs font-semibold text-[var(--text-main)]">{step.label}</p>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">{step.detail}</p>
            </div>
          </li>
        ))}
      </ol>

      {career.degrees?.length > 0 && (
        <div className="mt-5 pt-4 border-t" style={{ borderColor: 'var(--border-line)' }}>
          <p className="text-[10px] text-[var(--text-muted)]">Typical degrees</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {career.degrees.map((d) => (
              <Chip key={d} tone="outline" className="font-medium" style={{ background: 'var(--bg-surface-elevated)' }}>
                {d}
              </Chip>
            ))}
          </div>
        </div>
      )}

      {career.entry?.length > 0 && (
        <div className="mt-4">
          <p className="text-[10px] text-[var(--text-muted)]">Entry route and tests (check the official website)</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {career.entry.map((e) => (
              <Chip key={e} tone="soft" className="font-medium">{e}</Chip>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}