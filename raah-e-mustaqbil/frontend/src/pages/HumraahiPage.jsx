import React, { useEffect, useRef, useState } from 'react';
import NavIcon from '../components/layout/NavIcon';
import { getEntryTests, getHumraahiStatus, sendHumraahiMessage, askOfficial } from '../services/practicalService';

const TOPICS = [
  { id: 'all', label: 'All my modules' },
  { id: 'profile', label: 'Study profile' },
  { id: 'career', label: 'Career Discovery' },
  { id: 'university', label: 'University Match' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'scholarships', label: 'Scholarships' },
  { id: 'entryTests', label: 'Entry tests' },
  { id: 'research', label: 'Research & FYP' },
  { id: 'decisions', label: 'Decision journal' },
  { id: 'savedItems', label: 'Saved items' },
];

const STARTERS = [
  'Mere interests aur marks ko dekh kar agla best step kya hai?',
  'Meri university applications mein sab se pehle kis cheez par focus karun?',
  'Mere research project ko plan karne mein madad karo.',
];

const OFFICIAL_SCOPES = [
  { id: 'admissions', label: 'Admissions' },
  { id: 'scholarships', label: 'Scholarships' },
  { id: 'tests', label: 'Entry tests' },
];

function errorMessage(error) {
  return error?.response?.data?.error || error?.message || 'Something went wrong. Please try again.';
}

function officialUrl(value) {
  try {
    const url = new URL(value);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : null;
  } catch {
    return null;
  }
}

function SourceLink({ url }) {
  const href = officialUrl(url);
  const label = String(url ?? '').replace(/^https?:\/\//i, '');

  if (!href) return <span className="break-all">{label}</span>;

  return (
    <a href={href} target="_blank" rel="noreferrer" className="break-all underline underline-offset-2 hover:text-[var(--text-main)]">
      {label}
    </a>
  );
}

function OfficialLookup({ tests, officialAvailable }) {
  const [scope, setScope] = useState('admissions');
  const [testKey, setTestKey] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState(null);
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);

  useEffect(() => {
    if (tests.length && !tests.some((test) => test.key === testKey)) setTestKey(tests[0].key);
  }, [tests, testKey]);

  const submit = async (event) => {
    event.preventDefault();
    const text = question.trim();
    if (text.length < 5 || checking || !officialAvailable) return;

    setChecking(true);
    setError('');
    setAnswer(null);
    try {
      const result = await askOfficial({
        scope,
        question: text,
        ...(scope === 'tests' ? { testKey } : {}),
      });
      setAnswer(result);
    } catch (requestError) {
      setError(errorMessage(requestError));
    } finally {
      setChecking(false);
    }
  };

  return (
    <section className="mx-auto mt-6 max-w-3xl">
      <div className="rounded-2xl border p-5 sm:p-7" style={{ borderColor: 'var(--border-line)', background: 'var(--bg-surface)' }}>
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[var(--primary-green)]" style={{ background: 'var(--soft-green)' }}>
            <NavIcon name="external" size={17} />
          </span>
          <div>
            <h2 className="text-base font-bold text-[var(--text-main)]">Check official information</h2>
            <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
              Ask a focused question and Humraahi will check official websites for the answer.
            </p>
          </div>
        </div>

        <form onSubmit={submit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-medium text-[var(--text-secondary)]">
              Information type
              <select
                value={scope}
                onChange={(event) => setScope(event.target.value)}
                className="mt-1.5 block h-11 w-full rounded-lg border px-3 text-sm text-[var(--text-main)] outline-none focus:border-[var(--primary-green)]"
                style={{ background: 'var(--bg-main)', borderColor: 'var(--border-line)' }}
              >
                {OFFICIAL_SCOPES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </label>
            {scope === 'tests' && (
              <label className="text-xs font-medium text-[var(--text-secondary)]">
                Entry test
                <select
                  value={testKey}
                  onChange={(event) => setTestKey(event.target.value)}
                  disabled={!tests.length}
                  className="mt-1.5 block h-11 w-full rounded-lg border px-3 text-sm text-[var(--text-main)] outline-none focus:border-[var(--primary-green)] disabled:opacity-60"
                  style={{ background: 'var(--bg-main)', borderColor: 'var(--border-line)' }}
                >
                  {tests.map((test) => <option key={test.key} value={test.key}>{test.name}</option>)}
                </select>
              </label>
            )}
          </div>
          <label className="block text-xs font-medium text-[var(--text-secondary)]">
            Your question
            <textarea
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              maxLength={300}
              minLength={5}
              rows={3}
              placeholder="For example: What documents are required for this scholarship?"
              className="mt-1.5 block w-full resize-y rounded-lg border px-3 py-2.5 text-sm text-[var(--text-main)] outline-none placeholder:text-[var(--text-muted)] focus:border-[var(--primary-green)]"
              style={{ background: 'var(--bg-main)', borderColor: 'var(--border-line)' }}
            />
          </label>
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-[var(--text-muted)]">
              {officialAvailable
                ? 'Admission and scholarship checks use the university selected in Admission Tracker.'
                : 'Official website search is not configured on the server.'}
            </p>
            <button
              type="submit"
              disabled={checking || !officialAvailable || question.trim().length < 5}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
              style={{ background: 'var(--primary-green)' }}
            >
              {checking ? 'Checking websites…' : 'Check official sources'}
              {!checking && <NavIcon name="arrowRight" size={15} />}
            </button>
          </div>
        </form>

        {error && <p className="mt-4 rounded-lg border p-3 text-sm text-[var(--danger)]" style={{ borderColor: 'var(--border-line)' }} role="alert">{error}</p>}
        {answer && (
          <div className="mt-5 rounded-xl border p-4 sm:p-5" style={{ borderColor: 'var(--border-line)', background: 'var(--bg-main)' }}>
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-[var(--text-main)]">{answer.answer}</p>
            {!!answer.sources?.length && (
              <div className="mt-4 border-t pt-3 text-xs text-[var(--text-muted)]" style={{ borderColor: 'var(--border-line)' }}>
                <p className="mb-2 font-semibold">Official pages checked</p>
                <ul className="space-y-1.5">
                  {answer.sources.map((source, index) => (
                    <li key={`${source.id ?? index}-${source.url}`}><SourceLink url={source.url} /></li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default function HumraahiPage() {
  const [mode, setMode] = useState('chat');
  const [topic, setTopic] = useState('all');
  const [question, setQuestion] = useState('');
  const [tests, setTests] = useState([]);
  const [status, setStatus] = useState({ ai: false, officialSources: false });
  const [statusLoading, setStatusLoading] = useState(true);
  const [statusError, setStatusError] = useState('');
  const [testLoadError, setTestLoadError] = useState('');
  const [messages, setMessages] = useState([]);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const logEndRef = useRef(null);

  useEffect(() => {
    let active = true;

    getHumraahiStatus()
      .then((nextStatus) => {
        if (active) setStatus(nextStatus);
      })
      .catch((error) => {
        if (active) setStatusError(errorMessage(error));
      })
      .finally(() => {
        if (active) setStatusLoading(false);
      });

    getEntryTests()
      .then(({ tests: availableTests }) => {
        if (active) setTests(Array.isArray(availableTests) ? availableTests : []);
      })
      .catch((error) => {
        if (active) setTestLoadError(errorMessage(error));
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, sending]);

  const send = async (event) => {
    event.preventDefault();
    const text = question.trim();
    if (!text || sending || !status.ai) return;

    const nextMessages = [...messages, { id: `${Date.now()}-user`, role: 'user', content: text }];
    setMessages(nextMessages);
    setQuestion('');
    setSubmitError('');
    setSending(true);
    try {
      const response = await sendHumraahiMessage({
        topic,
        messages: nextMessages.slice(-30).map(({ role, content }) => ({ role, content })),
      });
      setMessages([
        ...nextMessages,
        {
          id: `${Date.now()}-assistant`,
          role: 'assistant',
          content: response.reply,
          sources: response.sources ?? [],
        },
      ]);
    } catch (error) {
      setMessages(messages);
      setQuestion(text);
      setSubmitError(errorMessage(error));
    } finally {
      setSending(false);
    }
  };

  const startNewChat = () => {
    if (!messages.length || window.confirm('Start a new conversation? This chat will be cleared.')) {
      setMessages([]);
      setSubmitError('');
    }
  };

  return (
    <main className="mx-auto max-w-5xl">
      <header className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm" style={{ background: 'var(--primary-green)' }}>
              <NavIcon name="message" size={19} />
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--primary-green)]">Your education companion</p>
              <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-[var(--text-main)]">Humraahi</h1>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
            Talk through your plans naturally. Humraahi can connect your saved study profile, career answers,
            university preferences, admission plan, scholarships, entry tests, decisions and research projects.
          </p>
        </div>
        {mode === 'chat' && (
          <button
            type="button"
            onClick={startNewChat}
            disabled={sending}
            className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-lg border px-3.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-main)] disabled:opacity-50 sm:self-auto"
            style={{ borderColor: 'var(--border-line)', background: 'var(--bg-surface)' }}
          >
            <NavIcon name="refresh" size={14} /> New conversation
          </button>
        )}
      </header>

      <div
        className="mt-6 inline-flex max-w-full gap-1 overflow-x-auto rounded-xl border p-1"
        style={{ borderColor: 'var(--border-line)', background: 'var(--bg-surface-elevated)' }}
        role="tablist"
        aria-label="Humraahi modes"
      >
        {[
          { id: 'chat', label: 'Personalized chat' },
          { id: 'official', label: 'Official source lookup' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={mode === item.id}
            onClick={() => setMode(item.id)}
            className={`whitespace-nowrap rounded-lg px-3.5 py-2 text-xs transition-colors sm:text-sm ${
              mode === item.id
                ? 'font-semibold text-[var(--text-main)] shadow-sm'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-main)]'
            }`}
            style={mode === item.id ? { background: 'var(--bg-surface)' } : undefined}
          >
            {item.label}
          </button>
        ))}
      </div>

      {statusError && (
        <p className="mt-4 rounded-lg border p-3 text-sm text-[var(--danger)]" style={{ borderColor: 'var(--border-line)' }} role="alert">
          {statusError}
        </p>
      )}

      {mode === 'chat' ? (
        <section className="mt-5 overflow-hidden rounded-2xl border shadow-sm" style={{ borderColor: 'var(--border-line)', background: 'var(--bg-surface)' }} aria-label="Humraahi conversation">
          <div className="flex flex-col border-b px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5" style={{ borderColor: 'var(--border-line)' }}>
            <div className="flex items-center gap-2.5">
              <span className={`h-2.5 w-2.5 rounded-full ${status.ai ? 'bg-emerald-500' : 'bg-amber-500'}`} aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[var(--text-main)]">Personalized conversation</p>
                <p className="text-[11px] text-[var(--text-muted)]">
                  {statusLoading ? 'Connecting…' : status.ai ? 'Your chat stays in this page until you clear it.' : 'AI chat is currently unavailable.'}
                </p>
              </div>
            </div>
            <label className="mt-3 flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)] sm:mt-0">
              Discuss
              <select
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                className="h-9 max-w-[190px] rounded-lg border px-2.5 text-xs text-[var(--text-main)] outline-none focus:border-[var(--primary-green)]"
                style={{ background: 'var(--bg-main)', borderColor: 'var(--border-line)' }}
              >
                {TOPICS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </label>
          </div>

          <div className="max-h-[58vh] min-h-[320px] space-y-5 overflow-y-auto px-4 py-5 sm:min-h-[390px] sm:px-6 sm:py-6" role="log" aria-live="polite" aria-label="Conversation">
            {!messages.length && (
              <div className="mx-auto max-w-2xl py-5 sm:py-8">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl text-[var(--primary-green)]" style={{ background: 'var(--soft-green)' }}>
                  <NavIcon name="message" size={21} />
                </div>
                <h2 className="mt-4 text-center text-lg font-bold text-[var(--text-main)]">What would you like to figure out?</h2>
                <p className="mx-auto mt-2 max-w-lg text-center text-sm leading-relaxed text-[var(--text-secondary)]">
                  Ask a question, think through a decision, or connect your plans across modules. You can choose a focus above or keep it on all modules.
                </p>
                <div className="mt-6 grid gap-2 sm:grid-cols-3">
                  {STARTERS.map((starter) => (
                    <button
                      key={starter}
                      type="button"
                      onClick={() => setQuestion(starter)}
                      className="rounded-xl border p-3 text-left text-xs leading-relaxed text-[var(--text-secondary)] transition-colors hover:border-[var(--primary-green)] hover:text-[var(--text-main)]"
                      style={{ borderColor: 'var(--border-line)', background: 'var(--bg-main)' }}
                    >
                      {starter}
                    </button>
                  ))}
                </div>
                <p className="mt-5 text-center text-[11px] text-[var(--text-muted)]">
                  Relevant saved module details are used to personalize replies. Avoid sharing passwords or other sensitive information.
                </p>
              </div>
            )}

            {messages.map((message) => (
              <article key={message.id} className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {message.role === 'assistant' && (
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-[var(--primary-green)]" style={{ background: 'var(--soft-green)' }}>
                    <NavIcon name="message" size={15} />
                  </span>
                )}
                <div className={`max-w-[88%] sm:max-w-[78%] ${message.role === 'user' ? 'rounded-2xl rounded-br-md px-4 py-3 text-white' : 'min-w-0 pt-1'}`}
                  style={message.role === 'user' ? { background: 'var(--primary-green)' } : undefined}
                >
                  <p className={`whitespace-pre-wrap break-words text-sm leading-relaxed ${message.role === 'user' ? 'text-white' : 'text-[var(--text-main)]'}`}>
                    {message.content}
                  </p>
                  {!!message.sources?.length && (
                    <div className="mt-3 border-t pt-2.5 text-xs text-[var(--text-muted)]" style={{ borderColor: 'var(--border-line)' }}>
                      <p className="mb-1.5 font-semibold">Sources</p>
                      <ul className="space-y-1">
                        {message.sources.map((url, index) => <li key={`${url}-${index}`}><SourceLink url={url} /></li>)}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
            ))}

            {sending && (
              <div className="flex items-center gap-3 text-sm text-[var(--text-muted)]" role="status">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl text-[var(--primary-green)]" style={{ background: 'var(--soft-green)' }}>
                  <NavIcon name="message" size={15} />
                </span>
                Humraahi is thinking…
              </div>
            )}
            <div ref={logEndRef} />
          </div>

          <form onSubmit={send} className="border-t p-3 sm:p-4" style={{ borderColor: 'var(--border-line)' }}>
            {submitError && <p className="mb-3 text-sm text-[var(--danger)]" role="alert">{submitError}</p>}
            {!statusLoading && !status.ai && (
              <p className="mb-3 text-sm text-[var(--text-muted)]" role="status">
                Humraahi chat is not configured on the server right now.
              </p>
            )}
            <div className="flex items-end gap-2 rounded-xl border p-2 focus-within:border-[var(--primary-green)]" style={{ background: 'var(--bg-main)', borderColor: 'var(--border-line)' }}>
              <label htmlFor="humraahi-message" className="sr-only">Message Humraahi</label>
              <textarea
                id="humraahi-message"
                value={question}
                onChange={(event) => setQuestion(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && !event.shiftKey) {
                    event.preventDefault();
                    event.currentTarget.form?.requestSubmit();
                  }
                }}
                maxLength={1200}
                rows={2}
                placeholder="Message Humraahi…"
                disabled={!status.ai || statusLoading || sending}
                className="max-h-36 min-h-12 flex-1 resize-y bg-transparent px-2 py-2 text-sm text-[var(--text-main)] outline-none placeholder:text-[var(--text-muted)] disabled:opacity-60"
              />
              <button
                type="submit"
                aria-label="Send message"
                disabled={!status.ai || statusLoading || sending || !question.trim()}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40"
                style={{ background: 'var(--primary-green)' }}
              >
                <NavIcon name="arrowRight" size={17} />
              </button>
            </div>
            <div className="mt-2 flex items-center justify-between gap-3 px-1">
              <p className="text-[10px] text-[var(--text-muted)]">Enter to send · Shift + Enter for a new line</p>
              <p className="shrink-0 text-[10px] tabular-nums text-[var(--text-muted)]">{question.length}/1200</p>
            </div>
          </form>
        </section>
      ) : (
        <OfficialLookup tests={tests} officialAvailable={status.officialSources} />
      )}

      {testLoadError && mode === 'official' && (
        <p className="mt-3 text-xs text-[var(--danger)]" role="alert">{testLoadError}</p>
      )}
    </main>
  );
}
