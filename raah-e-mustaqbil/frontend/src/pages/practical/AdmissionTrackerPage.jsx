import React, { useCallback, useEffect, useState } from 'react';
import { useToast } from '../../components/ui/Toast';
import { Panel } from '../career/careerUi';
import * as svc from '../../services/practicalService';
import { fmtDate, daysLeft, SourceQuote, UniversityPicker } from './practicalUi';
import AskPanel from './AskPanel';

const STAGE_LABELS = {
  not_started: 'Not started',
  preparing: 'Preparing',
  ready: 'Ready to apply',
  submitted: 'Submitted',
  under_review: 'Under review',
  decided: 'Decision',
};

function ApplicationCard({ app, stages, onMove, onToggle, onRemove }) {
  const left = daysLeft(app.deadline);
  const done = app.checklist.filter((c) => c.done).length;

  return (
    <div className="w-full rounded-md border bg-[var(--bg-surface)] border-[var(--border-line)] p-3.5 flex flex-col gap-2">
      <div>
        <p className="text-[13px] font-semibold text-[var(--text-main)]">{app.university}</p>
        <p className="text-[12px] text-[var(--text-secondary)] leading-snug">{app.programName}</p>
      </div>

      <p className="text-[12px] text-[var(--text-secondary)]">
        {app.deadline
          ? <>Deadline {fmtDate(app.deadline)}{left !== null && left >= 0 ? `, ${left} days left` : ', passed'}</>
          : 'Deadline not stated on the website'}
      </p>
      <SourceQuote evidence={app.deadlineSource?.text} sourceUrl={app.deadlineSource?.url} />

      <details className="text-[12px]">
        <summary className="cursor-pointer text-[var(--text-secondary)]">
          Documents {done} of {app.checklist.length}
        </summary>
        <ul className="mt-2 space-y-1.5">
          {app.checklist.map((c, i) => (
            <li key={c.label} className="flex items-start gap-2">
              <input
                type="checkbox"
                checked={c.done}
                onChange={() => onToggle(app, i)}
                className="mt-0.5 accent-[var(--primary-green)]"
              />
              <span className="text-[var(--text-main)]">{c.label}</span>
            </li>
          ))}
        </ul>
      </details>

      <div className="mt-1 flex items-center justify-between gap-2 pt-2 border-t" style={{ borderColor: 'var(--border-line)' }}>
        <select
          value={app.stage}
          onChange={(e) => onMove(app.id, e.target.value)}
          aria-label="Move to stage"
          className="h-8 max-w-[60%] rounded-md border px-2 text-[12px] text-[var(--text-main)]"
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-line)' }}
        >
          {stages.map((s) => (
            <option key={s} value={s}>{STAGE_LABELS[s]}</option>
          ))}
        </select>
        <button type="button" onClick={() => onRemove(app.id)} className="text-[12px] text-[var(--text-muted)] hover:text-[var(--text-main)] underline underline-offset-2">
          Remove
        </button>
      </div>
    </div>
  );
}

export default function AdmissionTrackerPage() {
  const toast = useToast();
  const [universities, setUniversities] = useState([]);
  const [selected, setSelected] = useState('');
  const [board, setBoard] = useState({ stages: [], items: [] });
  const [program, setProgram] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const [u, sel, apps] = await Promise.all([svc.listUniversities(), svc.getSelection(), svc.listApplications()]);
    setUniversities(u.items);
    setSelected(sel.universityId ?? '');
    setBoard(apps);
  }, []);

  useEffect(() => {
    load().catch((e) => toast.error('Could not load', e.message)).finally(() => setLoading(false));
  }, [load, toast]);

  const choose = async (id) => {
    try {
      await svc.setSelection(id);
      setSelected(id);
      toast.success('University saved', 'Scholarships and entry tests now use this university.');
    } catch (e) {
      toast.error('Could not save', e.message);
    }
  };

  const add = async (e) => {
    e.preventDefault();
    if (!selected) return toast.error('Choose a university first');
    if (program.trim().length < 2) return toast.error('Enter the programme name');
    try {
      await svc.createApplication({ universityId: selected, programName: program.trim() });
      setProgram('');
      await load();
    } catch (err) {
      toast.error('Could not add', err.message);
    }
  };

  const move = async (id, stage) => {
    try {
      await svc.updateApplication(id, { stage });
    } catch (e) {
      toast.error('Could not move', e.message);
    }
    await load();
  };

  const toggleItem = async (app, index) => {
    const checklist = app.checklist.map((c, i) => (i === index ? { ...c, done: !c.done } : c));
    try {
      await svc.updateApplication(app.id, { checklist });
    } catch (e) {
      toast.error('Could not update', e.message);
    }
    await load();
  };

  const remove = async (id) => {
    try {
      await svc.deleteApplication(id);
    } catch (e) {
      toast.error('Could not remove', e.message);
    }
    await load();
  };

  if (loading) return <p className="text-[13px] text-[var(--text-muted)]">Loading…</p>;

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-xl font-semibold tracking-tight text-[var(--text-main)]">Admission Tracker</h1>
      <p className="mt-1.5 max-w-xl text-[13px] text-[var(--text-secondary)]">
        Track each application from preparation to decision. Deadlines appear only when the university website has stated them.
      </p>

      <Panel className="mt-5 p-4">
        <form onSubmit={add} className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_auto] gap-3 items-center">
          <div className="flex items-center gap-3">
            <span className="text-[12px] text-[var(--text-secondary)] whitespace-nowrap">Your university</span>
            <UniversityPicker universities={universities} value={selected} onChange={choose} />
          </div>
          <input
            value={program}
            onChange={(e) => setProgram(e.target.value)}
            placeholder="Programme, e.g. BS Computer Science"
            className="h-9 w-full rounded-md border px-3 text-[13px] text-[var(--text-main)]"
            style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-line)' }}
          />
          <button type="submit" className="h-9 px-4 rounded-md text-[13px] font-medium text-white" style={{ background: 'var(--primary-green)' }}>
            Add application
          </button>
        </form>
      </Panel>

      <AskPanel scope="admissions" />

      <div className="mt-6 flex gap-3 overflow-x-auto pb-3">
        {board.stages.map((stage) => {
          const cards = board.items.filter((a) => a.stage === stage);
          return (
            <section
              key={stage}
              className="flex flex-col min-w-[240px] w-[240px] shrink-0 rounded-lg border bg-[var(--bg-surface-elevated)] border-[var(--border-line)]"
            >
              <header className="flex items-center justify-between px-3.5 py-2.5 border-b" style={{ borderColor: 'var(--border-line)' }}>
                <h2 className="text-[12px] font-semibold text-[var(--text-main)]">{STAGE_LABELS[stage]}</h2>
                <span className="text-[12px] text-[var(--text-muted)]">{cards.length}</span>
              </header>
              <div className="flex flex-col gap-2.5 p-2.5">
                {cards.length === 0 ? (
                  <p className="px-1 py-6 text-center text-[12px] text-[var(--text-muted)]">No applications</p>
                ) : (
                  cards.map((a) => (
                    <ApplicationCard
                      key={a.id}
                      app={a}
                      stages={board.stages}
                      onMove={move}
                      onToggle={toggleItem}
                      onRemove={remove}
                    />
                  ))
                )}
              </div>
            </section>
          );
        })}
      </div>

      {board.items.length === 0 && (
        <p className="mt-2 text-[12px] text-[var(--text-muted)]">
          No applications yet. Choose your university, then add the programme you plan to apply for.
        </p>
      )}
    </div>
  );
}