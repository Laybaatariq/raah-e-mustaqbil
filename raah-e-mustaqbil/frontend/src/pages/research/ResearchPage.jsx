import React, { useEffect, useMemo, useState } from 'react';
import { useToast } from '../../components/ui/Toast';
import NavIcon from '../../components/layout/NavIcon';
import { Panel, Chip } from '../career/careerUi';
import * as svc from '../../services/researchService';
import ThesisTracker from './ThesisTracker';

const DIFFICULTY = { introductory: 'Introductory', intermediate: 'Intermediate', advanced: 'Advanced' };
const SCOPE = { fyp: 'FYP', thesis: 'Thesis' };

function Section({ label, children }) {
  return (
    <div>
      <p className="text-[10px] text-[var(--text-muted)]">{label}</p>
      <div className="mt-1 text-xs text-[var(--text-secondary)]">{children}</div>
    </div>
  );
}

function IdeaCard({ idea, saved, onToggleSave, onTrack }) {
  return (
    <Panel className="p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-sm font-bold text-[var(--text-main)] leading-snug">{idea.title}</h3>
        <button
          type="button"
          onClick={() => onToggleSave(idea)}
          aria-pressed={saved}
          aria-label={saved ? 'Remove from saved' : 'Save idea'}
          className="shrink-0 w-7 h-7 rounded flex items-center justify-center hover:bg-[var(--bg-surface-elevated)]"
        >
          <NavIcon name="bookmark" size={14} className={saved ? 'fill-current text-[var(--primary-green)]' : ''} />
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        <Chip tone="soft">{SCOPE[idea.scope]}</Chip>
        <Chip>{idea.domain}</Chip>
        <Chip>{DIFFICULTY[idea.difficulty]}</Chip>
      </div>

      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{idea.summary}</p>
      {idea.whyFits && <p className="text-xs italic text-[var(--text-secondary)]">Why it may suit you: {idea.whyFits}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t" style={{ borderColor: 'var(--border-line)' }}>
        <Section label="Methods">
          <ul className="list-disc pl-4 space-y-0.5">{idea.methods.map((m) => <li key={m}>{m}</li>)}</ul>
        </Section>
        <Section label="Possible data (verify availability and licence)">
          <ul className="list-disc pl-4 space-y-0.5">{idea.datasets.map((d) => <li key={d}>{d}</li>)}</ul>
        </Section>
      </div>

      <div>
        <p className="text-[10px] text-[var(--text-muted)]">First steps</p>
        <ol className="mt-1 list-decimal pl-4 space-y-0.5 text-xs text-[var(--text-secondary)]">
          {idea.firstSteps.map((s) => <li key={s}>{s}</li>)}
        </ol>
      </div>

      {idea.risks.length > 0 && (
        <p className="text-[11px] text-[var(--text-muted)]">Watch out: {idea.risks.join(' ')}</p>
      )}

      <div className="mt-auto pt-3 flex flex-wrap items-center justify-between gap-2 border-t" style={{ borderColor: 'var(--border-line)' }}>
        <p className="text-[10px] text-[var(--text-muted)]">Check the literature before you commit to this topic.</p>
        <button
          type="button"
          onClick={() => onTrack(idea)}
          className="h-8 px-3 rounded-md border text-xs font-medium text-[var(--text-main)] hover:bg-[var(--bg-surface-elevated)]"
          style={{ borderColor: 'var(--border-line)' }}
        >
          Track this project
        </button>
      </div>
    </Panel>
  );
}

function IdeaExplorer({ onTracked }) {
  const toast = useToast();
  const [options, setOptions] = useState(null);
  const [level, setLevel] = useState('undergraduate');
  const [interests, setInterests] = useState([]);
  const [about, setAbout] = useState('');
  const [skill, setSkill] = useState('intermediate');
  const [ideas, setIdeas] = useState([]);
  const [savedIds, setSavedIds] = useState(new Set());
  const [domain, setDomain] = useState('any');
  const [difficulty, setDifficulty] = useState('any');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    Promise.all([svc.getResearchOptions(), svc.listSavedIdeas()])
      .then(([o, s]) => {
        setOptions(o);
        setSavedIds(new Set(s.items.map((i) => i.id)));
      })
      .catch((e) => toast.error('Could not load', e.message));
  }, [toast]);

  const domains = useMemo(() => [...new Set(ideas.map((i) => i.domain))].sort(), [ideas]);
  const shown = ideas.filter((i) => (domain === 'any' || i.domain === domain) && (difficulty === 'any' || i.difficulty === difficulty));

  const toggleInterest = (id) =>
    setInterests((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : cur.length >= 5 ? cur : [...cur, id]));

  const generate = async () => {
    if (!interests.length) return toast.error('Pick at least one interest');
    setBusy(true);
    try {
      const out = await svc.generateIdeas({ level, interests, about: about.trim(), skill, count: 4 });
      setIdeas(out.ideas);
      setDomain('any');
      setDifficulty('any');
    } catch (e) {
      toast.error('Could not generate ideas', e.message);
    } finally {
      setBusy(false);
    }
  };

  const toggleSave = async (idea) => {
    const was = savedIds.has(idea.id);
    setSavedIds((s) => {
      const n = new Set(s);
      was ? n.delete(idea.id) : n.add(idea.id);
      return n;
    });
    try {
      if (was) await svc.removeSavedIdea(idea.id);
      else await svc.saveIdea(idea);
    } catch (e) {
      toast.error('Could not update saved ideas', e.message);
      setSavedIds((s) => {
        const n = new Set(s);
        was ? n.add(idea.id) : n.delete(idea.id);
        return n;
      });
    }
  };

  const track = async (idea) => {
    try {
      await svc.createProject({ title: idea.title, level: idea.scope === 'fyp' ? 'undergraduate' : 'postgraduate' });
      toast.success('Added to tracker', 'Open the Thesis tracker tab to follow its chapters.');
      onTracked?.();
    } catch (e) {
      toast.error('Could not add', e.message);
    }
  };

  const select = 'h-9 rounded-md border px-3 text-xs text-[var(--text-main)]';
  const selectStyle = { background: 'var(--bg-surface)', borderColor: 'var(--border-line)' };

  return (
    <div className="space-y-5">
      <Panel className="p-5 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          {options?.levels.map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => {
                setLevel(l.id);
                setIdeas([]);
              }}
              aria-pressed={level === l.id}
              className="h-8 px-3 rounded-md border text-xs"
              style={{
                borderColor: level === l.id ? 'var(--primary-green)' : 'var(--border-line)',
                background: level === l.id ? 'var(--soft-green)' : 'var(--bg-surface)',
                fontWeight: level === l.id ? 600 : 400,
              }}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div>
          <p className="text-xs font-semibold text-[var(--text-main)]">
            Which areas interest you? <span className="font-normal text-[var(--text-muted)]">Up to 5</span>
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {options?.interests.map((i) => {
              const on = interests.includes(i.id);
              return (
                <button
                  key={i.id}
                  type="button"
                  onClick={() => toggleInterest(i.id)}
                  aria-pressed={on}
                  className="px-3 py-1.5 rounded-full border text-xs"
                  style={{
                    borderColor: on ? 'var(--primary-green)' : 'var(--border-line)',
                    background: on ? 'var(--soft-green)' : 'var(--bg-surface)',
                  }}
                >
                  {i.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="md:col-span-2 text-xs">
            <span className="font-semibold text-[var(--text-main)]">In your own words (optional)</span>
            <textarea
              value={about}
              onChange={(e) => setAbout(e.target.value)}
              maxLength={400}
              rows={2}
              placeholder="For example: I want to work on problems in farming, or on apps for students."
              className="mt-1.5 w-full rounded-md border px-3 py-2 text-xs text-[var(--text-main)]"
              style={selectStyle}
            />
          </label>
          <label className="text-xs">
            <span className="font-semibold text-[var(--text-main)]">Your comfort level</span>
            <select value={skill} onChange={(e) => setSkill(e.target.value)} className={`mt-1.5 w-full ${select}`} style={selectStyle}>
              <option value="introductory">Beginner</option>
              <option value="intermediate">Comfortable</option>
              <option value="advanced">Experienced</option>
            </select>
          </label>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={generate}
            disabled={busy || !options?.ai}
            className="h-9 px-4 rounded-md text-xs font-semibold text-white disabled:opacity-50"
            style={{ background: 'var(--primary-green)' }}
          >
            {busy ? 'Thinking of ideas…' : 'Suggest ideas'}
          </button>
          {options && !options.ai && (
            <span className="text-[11px] text-[var(--text-muted)]">The AI assistant is not set up on the server yet.</span>
          )}
        </div>
      </Panel>

      <p className="text-[11px] text-[var(--text-muted)]">
        These are AI suggestions, not approved topics. Check the existing literature, the licence of any dataset, and your
        supervisor’s advice before you start.
      </p>

      {ideas.length > 0 && (
        <div className="flex flex-wrap items-center gap-3">
          <select value={domain} onChange={(e) => setDomain(e.target.value)} className={select} style={selectStyle}>
            <option value="any">All domains</option>
            {domains.map((d) => <option key={d} value={d}>{d}</option>)}
          </select>
          <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className={select} style={selectStyle}>
            <option value="any">All levels</option>
            {Object.entries(DIFFICULTY).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {shown.map((idea) => (
          <IdeaCard key={idea.id} idea={idea} saved={savedIds.has(idea.id)} onToggleSave={toggleSave} onTrack={track} />
        ))}
      </div>
    </div>
  );
}

export default function ResearchPage() {
  const [tab, setTab] = useState('ideas');
  const [trackerKey, setTrackerKey] = useState(0);

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-xl font-bold text-[var(--text-main)]">Research & Thesis</h1>
      <p className="mt-1.5 max-w-xl text-xs text-[var(--text-secondary)]">
        Explore final-year project and thesis ideas matched to your interests, then track your progress chapter by chapter.
      </p>

      <div className="mt-5 inline-flex p-0.5 rounded-md border" style={{ background: 'var(--bg-surface-elevated)', borderColor: 'var(--border-line)' }} role="tablist">
        {[
          { id: 'ideas', label: 'Idea explorer' },
          { id: 'tracker', label: 'Thesis tracker' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`px-3 py-1.5 rounded text-[11px] ${tab === t.id ? 'font-semibold shadow-sm' : 'text-[var(--text-secondary)]'}`}
            style={tab === t.id ? { background: 'var(--bg-surface)' } : undefined}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {tab === 'ideas' ? (
          <IdeaExplorer onTracked={() => { setTrackerKey((k) => k + 1); }} />
        ) : (
          <ThesisTracker key={trackerKey} />
        )}
      </div>
    </div>
  );
}