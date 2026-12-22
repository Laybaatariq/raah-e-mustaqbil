import React, { useEffect, useState } from 'react';
import { useToast } from '../../components/ui/Toast';
import { Panel, Chip } from '../career/careerUi';
import * as svc from '../../services/researchService';

const STATUS = [
  { id: 'todo', label: 'To do' },
  { id: 'doing', label: 'In progress' },
  { id: 'done', label: 'Done' },
];

export default function ThesisTracker() {
  const toast = useToast();
  const [projects, setProjects] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [title, setTitle] = useState('');
  const [level, setLevel] = useState('undergraduate');
  const [notes, setNotes] = useState('');

  const load = async () => {
    try {
      const out = await svc.listProjects();
      setProjects(out.items);
      setActiveId((id) => id ?? out.items[0]?.id ?? null);
    } catch (e) {
      toast.error('Could not load', e.message);
    }
  };

  useEffect(() => {
    load();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const active = projects.find((p) => p.id === activeId) ?? null;

  useEffect(() => {
    setNotes(active?.notes ?? '');
  }, [active?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const create = async (e) => {
    e.preventDefault();
    if (title.trim().length < 3) return toast.error('Give the project a title (at least 3 letters)');
    try {
      const out = await svc.createProject({ title: title.trim(), level });
      setTitle('');
      setActiveId(out.item.id);
      await load();
    } catch (err) {
      toast.error('Could not create', err.message);
    }
  };

  const patch = async (body) => {
    if (!active) return;
    try {
      await svc.updateProject(active.id, body);
      await load();
    } catch (e) {
      toast.error('Could not save', e.message);
    }
  };

  const remove = async () => {
    if (!active || !window.confirm('Delete this project and its progress?')) return;
    try {
      await svc.deleteProject(active.id);
      setActiveId(null);
      await load();
    } catch (e) {
      toast.error('Could not delete', e.message);
    }
  };

  const setChapter = (index, status) => {
    const chapters = active.chapters.map((c, i) => (i === index ? { ...c, status } : c));
    patch({ chapters });
  };

  const done = active ? active.chapters.filter((c) => c.status === 'done').length : 0;
  const inputStyle = { background: 'var(--bg-surface)', borderColor: 'var(--border-line)' };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      <div className="space-y-4">
        <Panel className="p-4">
          <form onSubmit={create} className="space-y-2.5">
            <p className="text-xs font-semibold text-[var(--text-main)]">Start a project</p>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Project or thesis title"
              maxLength={160}
              className="w-full h-9 rounded-md border px-3 text-xs text-[var(--text-main)]"
              style={inputStyle}
            />
            <select value={level} onChange={(e) => setLevel(e.target.value)} className="w-full h-9 rounded-md border px-3 text-xs text-[var(--text-main)]" style={inputStyle}>
              <option value="undergraduate">Final Year Project (undergraduate)</option>
              <option value="postgraduate">Thesis (MS, MPhil or PhD)</option>
            </select>
            <button type="submit" className="w-full h-9 rounded-md text-xs font-semibold text-white" style={{ background: 'var(--primary-green)' }}>
              Create
            </button>
          </form>
        </Panel>

        <Panel>
          {projects.length === 0 ? (
            <p className="p-4 text-xs text-[var(--text-secondary)]">No projects yet. Create one, or track an idea from the explorer.</p>
          ) : (
            <ul>
              {projects.map((p) => (
                <li key={p.id} className="border-t first:border-t-0" style={{ borderColor: 'var(--border-line)' }}>
                  <button
                    type="button"
                    onClick={() => setActiveId(p.id)}
                    aria-current={p.id === activeId}
                    className={`w-full text-left px-4 py-3 text-xs ${p.id === activeId ? 'bg-[var(--soft-green)]' : 'hover:bg-[var(--bg-surface-elevated)]'}`}
                  >
                    <span className="block font-semibold text-[var(--text-main)] truncate">{p.title}</span>
                    <span className="block mt-0.5 text-[10px] text-[var(--text-muted)]">
                      {p.scope === 'fyp' ? 'FYP' : 'Thesis'} · {p.chapters.filter((c) => c.status === 'done').length}/{p.chapters.length} done
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>

      <div className="lg:col-span-2">
        {!active ? (
          <Panel className="p-8 text-center text-xs text-[var(--text-secondary)]">Select or create a project to see its chapters.</Panel>
        ) : (
          <Panel className="p-5 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-sm font-bold text-[var(--text-main)]">{active.title}</h2>
                <div className="mt-1.5 flex items-center gap-2">
                  <Chip tone="soft">{active.scope === 'fyp' ? 'Final Year Project' : 'Thesis'}</Chip>
                  <span className="text-[11px] text-[var(--text-muted)]">{done} of {active.chapters.length} chapters done</span>
                </div>
              </div>
              <button type="button" onClick={remove} className="text-[11px] text-[var(--text-muted)] underline underline-offset-2">
                Delete project
              </button>
            </div>

            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--bg-surface-elevated)' }} aria-hidden="true">
              <div className="h-full rounded-full" style={{ width: `${(done / active.chapters.length) * 100}%`, background: 'var(--primary-green)' }} />
            </div>

            <ol className="space-y-2">
              {active.chapters.map((c, i) => (
                <li key={`${c.name}-${i}`} className="flex flex-wrap items-center justify-between gap-2 rounded-md border p-3" style={{ borderColor: 'var(--border-line)' }}>
                  <span className="text-xs font-medium text-[var(--text-main)]">{i + 1}. {c.name}</span>
                  <select
                    value={c.status}
                    onChange={(e) => setChapter(i, e.target.value)}
                    aria-label={`Status of ${c.name}`}
                    className="h-8 rounded-md border px-2 text-[11px] text-[var(--text-main)]"
                    style={inputStyle}
                  >
                    {STATUS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
                  </select>
                </li>
              ))}
            </ol>

            <label className="block text-xs">
              <span className="font-semibold text-[var(--text-main)]">Notes</span>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                onBlur={() => notes !== (active.notes ?? '') && patch({ notes })}
                maxLength={1000}
                rows={4}
                placeholder="Supervisor feedback, dates, open questions…"
                className="mt-1.5 w-full rounded-md border px-3 py-2 text-xs text-[var(--text-main)]"
                style={inputStyle}
              />
              <span className="text-[10px] text-[var(--text-muted)]">Saved when you leave the box.</span>
            </label>
          </Panel>
        )}
      </div>
    </div>
  );
}