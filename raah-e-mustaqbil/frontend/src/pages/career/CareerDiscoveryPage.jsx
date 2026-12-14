import React, { useCallback, useEffect, useState } from 'react';
import NavIcon from '../../components/layout/NavIcon';
import { useToast } from '../../components/ui/Toast';
import * as careerService from '../../services/careerService';
import { Panel } from './careerUi';
import RecommendationsTab from './RecommendationsTab';
import InterviewChat from './InterviewChat';
import AiInterviewChat from './AiInterviewChat';
import CompareTab from './CompareTab';
import HistoryTab from './HistoryTab';

const TABS = [
  { id: 'interview', label: 'Interview' },
  { id: 'recommendations', label: 'Recommendations' },
  { id: 'compare', label: 'Compare' },
  { id: 'history', label: 'History' },
];

export default function CareerDiscoveryPage() {
  const toast = useToast();
  const [tab, setTab] = useState('recommendations');
  const [result, setResult] = useState(null);
  const [saved, setSaved] = useState(() => new Set());
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [aiAvailable, setAiAvailable] = useState(false);
  const [useAi, setUseAi] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      if (careerService.isDemoMode()) throw new Error(careerService.DEMO_MESSAGE);
      const [latest, savedIds, historyItems, aiOn] = await Promise.all([
        careerService.getLatest(),
        careerService.getSaved(),
        careerService.getHistory(),
        careerService.getChatStatus(),
      ]);
      setAiAvailable(aiOn);
      setResult(latest);
      setSaved(new Set(savedIds));
      setHistory(historyItems);
      if (!latest) setTab('interview');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const startInterview = () => setTab('interview');

  const handleSubmit = async (answers) => {
    setSubmitting(true);
    try {
      const next = await careerService.submitInterview(answers);
      setResult(next);
      setHistory(await careerService.getHistory());
      setTab('recommendations');
      toast.success('Recommendations ready', 'Your career matches have been updated.');
    } catch (err) {
      toast.error('Could not complete the interview', err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggleSave = async (careerId) => {
    const wasSaved = saved.has(careerId);
    setSaved((prev) => {
      const next = new Set(prev);
      if (wasSaved) next.delete(careerId);
      else next.add(careerId);
      return next;
    });
    try {
      if (wasSaved) await careerService.unsaveCareer(careerId);
      else await careerService.saveCareer(careerId);
    } catch (err) {
      // Roll back the optimistic change
      setSaved((prev) => {
        const next = new Set(prev);
        if (wasSaved) next.add(careerId);
        else next.delete(careerId);
        return next;
      });
      toast.error('Could not update saved items', err.message);
    }
  };

  const handleOpenHistory = async (id) => {
    try {
      setResult(await careerService.getHistoryItem(id));
      setTab('recommendations');
    } catch (err) {
      toast.error('Could not open that result', err.message);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-xl">
          <h1 className="text-xl font-bold text-[var(--text-main)]">Career Discovery</h1>
          <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
            A short guided chat with Humraahi that suggests careers aligned with your academics, preferences and
            ambitions — with the reasoning behind each suggestion.
          </p>
        </div>

        <button
          type="button"
          onClick={startInterview}
          className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-xs font-semibold text-white"
          style={{ background: 'var(--primary-green)' }}
        >
          <NavIcon name="refresh" size={13} />
          Start new interview
        </button>
      </div>

      {/* Tabs */}
      <div
        className="mt-6 inline-flex p-0.5 rounded-md border"
        style={{ background: 'var(--bg-surface-elevated)', borderColor: 'var(--border-line)' }}
        role="tablist"
        aria-label="Career Discovery sections"
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`px-3 py-1.5 rounded text-[11px] transition-colors ${
              tab === t.id
                ? 'font-semibold text-[var(--text-main)] shadow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
            }`}
            style={tab === t.id ? { background: 'var(--bg-surface)' } : undefined}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Indicative-scores notice */}
      <div
        className="mt-4 flex items-start gap-2 rounded-md border px-3 py-2.5 text-[11px] text-[var(--text-secondary)]"
        style={{ background: 'var(--bg-surface-elevated)', borderColor: 'var(--border-line)' }}
      >
        <NavIcon name="info" size={13} className="mt-0.5 shrink-0 text-[var(--text-muted)]" />
        <p>
          Match scores are indicative — they describe how closely a career aligns with your answers. They are not
          predictions of admission, employment or success.
        </p>
      </div>

      {/* Content */}
      <div className="mt-5">
        {loading ? (
          <p className="text-xs text-[var(--text-muted)]">Loading your career recommendations…</p>
        ) : error ? (
          <Panel className="p-6 text-center">
            <p className="text-sm font-semibold text-[var(--text-main)]">We could not load Career Discovery</p>
            <p className="mt-1.5 text-xs text-[var(--text-secondary)]">{error}</p>
            <button
              type="button"
              onClick={load}
              className="mt-4 h-8 px-4 rounded-md border text-xs font-medium text-[var(--text-main)]"
              style={{ borderColor: 'var(--border-line)' }}
            >
              Try again
            </button>
          </Panel>
        ) : (
          <>
            {tab === 'interview' &&
              (aiAvailable && useAi ? (
                <AiInterviewChat
                  onSubmit={handleSubmit}
                  submitting={submitting}
                  onFallback={() => setUseAi(false)}
                />
              ) : (
                <>
                  <InterviewChat onSubmit={handleSubmit} submitting={submitting} />
                  {aiAvailable && (
                    <button
                      type="button"
                      onClick={() => setUseAi(true)}
                      className="mt-3 text-xs text-[var(--primary-green)] underline underline-offset-2"
                    >
                      Chat freely with Humraahi instead
                    </button>
                  )}
                </>
              ))}
            {tab === 'recommendations' && (
              <RecommendationsTab
                result={result}
                saved={saved}
                onToggleSave={handleToggleSave}
                onStart={startInterview}
              />
            )}
            {tab === 'compare' && <CompareTab result={result} onStart={startInterview} />}
            {tab === 'history' && (
              <HistoryTab items={history} onOpen={handleOpenHistory} currentId={result?.id} onStart={startInterview} />
            )}
          </>
        )}
      </div>
    </div>
  );
}