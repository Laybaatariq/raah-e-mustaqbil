import React, { useState } from 'react';
import NavIcon from '../../components/layout/NavIcon';
import { Panel, Chip, ScoreBar, formatDate } from './careerUi';
import { WhyConsider, Roadmap, HumraahiNote } from './CareerDetail';
import { LEVELS, GROUPS, MARKS, SUBJECTS, INTERESTS, GOALS, labelOf } from './interviewOptions';

function SaveButton({ saved, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border text-xs font-medium text-[var(--text-main)] hover:bg-[var(--bg-surface-elevated)] transition-colors"
      style={{ borderColor: 'var(--border-line)' }}
      aria-pressed={saved}
    >
      <NavIcon name="bookmark" size={13} className={saved ? 'fill-current' : ''} />
      {saved ? 'Saved' : 'Save'}
    </button>
  );
}

function TopMatch({ career, generatedAt, saved, onToggleSave }) {
  return (
    <Panel className="overflow-hidden">
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-1.5">
          <Chip tone="solid">Top match</Chip>
          <Chip tone="outline">{career.field}</Chip>
          <Chip tone="outline" title="Based on your interview answers" aria-label="Based on your interview answers">
            <NavIcon name="pencil" size={10} />
          </Chip>
        </div>

        <div className="mt-5 flex items-start justify-between gap-4">
          <h2 className="text-xl font-bold text-[var(--text-main)]">{career.title}</h2>
          <div className="text-right shrink-0">
            <p className="text-2xl font-bold leading-none text-[var(--text-main)]">{career.score}</p>
            <p className="mt-1 text-[10px] text-[var(--text-muted)]">indicative score</p>
          </div>
        </div>

        <ScoreBar value={career.score} className="mt-3" />

        <p className="mt-4 text-xs text-[var(--text-secondary)]">{career.description}</p>
        <HumraahiNote text={career.summary} />

        <div className="mt-5">
          <WhyConsider career={career} />
        </div>

        <div
          className="mt-5 pt-4 border-t flex flex-wrap items-center justify-between gap-3"
          style={{ borderColor: 'var(--border-line)' }}
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[10px] text-[var(--text-muted)]">
            <Chip tone="soft">Rule-based match</Chip>
            <span>Based on your interview answers{generatedAt ? `, ${formatDate(generatedAt)}` : ''}</span>
            <span>Career details last verified: {career.lastVerified ? formatDate(career.lastVerified) : 'not yet verified'}</span>
          </div>
          <SaveButton saved={saved} onClick={() => onToggleSave(career.careerId)} />
        </div>
      </div>

      <div
        className="p-5 sm:p-6 border-t"
        style={{ borderColor: 'var(--border-line)', background: 'var(--bg-surface-elevated)' }}
      >
        <Roadmap career={career} />
      </div>
    </Panel>
  );
}

function AlternativeRow({ career, open, onToggle, saved, onToggleSave }) {
  return (
    <li className="border-t first:border-t-0" style={{ borderColor: 'var(--border-line)' }}>
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-5 py-3.5 text-left hover:bg-[var(--bg-surface-elevated)] transition-colors"
        aria-expanded={open}
      >
        <span className="min-w-0">
          <span className="block text-xs font-semibold text-[var(--text-main)] truncate">{career.title}</span>
          <span className="block text-[10px] text-[var(--text-muted)] mt-0.5 truncate">{career.field}</span>
        </span>
        <span className="flex items-center gap-3 shrink-0">
          <ScoreBar value={career.score} light className="w-24 sm:w-40" />
          <span className="w-6 text-right text-xs text-[var(--text-secondary)]">{career.score}</span>
          <NavIcon
            name="chevronDown"
            size={14}
            className={`text-[var(--text-muted)] transition-transform ${open ? 'rotate-180' : ''}`}
          />
        </span>
      </button>

      {open && (
        <div className="px-5 pb-5 pt-1">
          <p className="text-xs text-[var(--text-secondary)]">{career.description}</p>
          <HumraahiNote text={career.summary} />
          <div className="mt-4">
            <WhyConsider career={career} />
          </div>
          <div className="mt-5 rounded-md p-4" style={{ background: 'var(--bg-surface-elevated)' }}>
            <Roadmap career={career} />
          </div>
          <div className="mt-4 flex justify-end">
            <SaveButton saved={saved} onClick={() => onToggleSave(career.careerId)} />
          </div>
        </div>
      )}
    </li>
  );
}

function SummaryRow({ label, children }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <span className="w-24 shrink-0 text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">
        {label}
      </span>
      <span className="flex flex-wrap gap-1.5">{children}</span>
    </div>
  );
}

/** What the student told the assistant, so the results are clearly tied to their own answers. */
function AnswersSummary({ answers }) {
  if (!answers) return null;
  const labels = (list, ids = []) => ids.map((id) => labelOf(list, id));
  return (
    <Panel className="p-5">
      <h3 className="text-xs font-bold text-[var(--text-main)]">Based on your answers</h3>
      <div className="mt-3 space-y-2.5">
        <SummaryRow label="Studies">
          <Chip>{labelOf(LEVELS, answers.level)}</Chip>
          <Chip>{labelOf(GROUPS, answers.group)}</Chip>
          <Chip>{labelOf(MARKS, answers.marks)}</Chip>
        </SummaryRow>
        <SummaryRow label="Strongest">
          {labels(SUBJECTS, answers.strongSubjects).map((l) => <Chip key={l} tone="soft">{l}</Chip>)}
        </SummaryRow>
        {answers.weakSubjects?.length > 0 && (
          <SummaryRow label="Hardest">
            {labels(SUBJECTS, answers.weakSubjects).map((l) => <Chip key={l}>{l}</Chip>)}
          </SummaryRow>
        )}
        <SummaryRow label="Interests">
          {labels(INTERESTS, answers.interests).map((l) => <Chip key={l} tone="soft">{l}</Chip>)}
        </SummaryRow>
        <SummaryRow label="Goals">
          {labels(GOALS, answers.goals).map((l) => <Chip key={l}>{l}</Chip>)}
        </SummaryRow>
      </div>
      {answers.about && (
        <p className="mt-4 pt-3 border-t text-xs italic text-[var(--text-secondary)]" style={{ borderColor: 'var(--border-line)' }}>
          “{answers.about}”
        </p>
      )}
    </Panel>
  );
}

const NUMBER_WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];

export default function RecommendationsTab({ result, saved, onToggleSave, onStart }) {
  const [openId, setOpenId] = useState(null);

  if (!result?.recommendations?.length) {
    return (
      <Panel className="p-8 text-center">
        <p className="text-sm font-semibold text-[var(--text-main)]">No recommendations yet</p>
        <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
          Complete the five-step interview and your matches will appear here.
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

  const [top, ...alternatives] = result.recommendations;
  const countWord = NUMBER_WORDS[alternatives.length] ?? alternatives.length;

  return (
    <div className="space-y-4">
      <AnswersSummary answers={result.answers} />

      <TopMatch
        career={top}
        generatedAt={result.generatedAt}
        saved={saved.has(top.careerId)}
        onToggleSave={onToggleSave}
      />

      {alternatives.length > 0 && (
        <Panel>
          <div className="px-5 pt-4 pb-3">
            <h3 className="text-xs font-bold text-[var(--text-main)]">Alternative careers</h3>
            <p className="mt-0.5 text-[10px] text-[var(--text-muted)]">
              {countWord} further {alternatives.length === 1 ? 'career' : 'careers'} aligned with your answers
            </p>
          </div>
          <ul className="border-t" style={{ borderColor: 'var(--border-line)' }}>
            {alternatives.map((c) => (
              <AlternativeRow
                key={c.careerId}
                career={c}
                open={openId === c.careerId}
                onToggle={() => setOpenId(openId === c.careerId ? null : c.careerId)}
                saved={saved.has(c.careerId)}
                onToggleSave={onToggleSave}
              />
            ))}
          </ul>
        </Panel>
      )}
    </div>
  );
}