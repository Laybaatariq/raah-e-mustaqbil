import React, { useEffect, useRef, useState } from 'react';
import NavIcon from '../components/layout/NavIcon';
import { askOfficial, getEntryTests } from '../services/practicalService';
import api from '../services/api';

const SCOPES = [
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

function SourceLink({ source }) {
  const href = officialUrl(source.url);
  const label = source.url.replace(/^https?:\/\//i, '');

  if (!href) return <span className="break-all">{label}</span>;

  return (
    <a href={href} target="_blank" rel="noreferrer" className="break-all underline underline-offset-2">
      {label}
    </a>
  );
}

export default function HumraahiPage() {
  const [scope, setScope] = useState('admissions');
  const [question, setQuestion] = useState('');
  const [testKey, setTestKey] = useState('');
  const [tests, setTests] = useState([]);
  const [aiAvailable, setAiAvailable] = useState(false);
  const [statusLoading, setStatusLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [submitError, setSubmitError] = useState('');
  const [messages, setMessages] = useState([]);
  const [sending, setSending] = useState(false);
  const logEndRef = useRef(null);

  useEffect(() => {
    let active = true;

    api.get('/ask/status')
      .then(({ data }) => {
        if (active) setAiAvailable(data?.ai === true);
      })
      .catch((error) => {
        if (active) setLoadError(errorMessage(error));
      })
      .finally(() => {
        if (active) setStatusLoading(false);
      });

    getEntryTests()
      .then(({ tests: availableTests }) => {
        if (!active) return;
        const nextTests = Array.isArray(availableTests) ? availableTests : [];
        setTests(nextTests);
        if (nextTests.length) setTestKey(nextTests[0].key);
      })
      .catch((error) => {
        if (active) setLoadError(errorMessage(error));
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, sending]);

  const submit = async (event) => {
    event.preventDefault();
    const text = question.trim();
    if (text.length < 5 || sending || !aiAvailable || (scope === 'tests' && !testKey)) return;

    setSending(true);
    setSubmitError('');
    try {
      const response = await askOfficial({
        scope,
        question: text,
        ...(scope === 'tests' ? { testKey } : {}),
      });
      setMessages((previous) => [
        ...previous,
        { id: `${Date.now()}-${previous.length}`, question: text, response },
      ]);
      setQuestion('');
    } catch (error) {
      setSubmitError(errorMessage(error));
    } finally {
      setSending(false);
    }
  };

  const canSubmit = question.trim().length >= 5 &&
    !sending &&
    !statusLoading &&
    aiAvailable &&
    (scope !== 'tests' || Boolean(testKey));

  return (
    <main className="mx-auto max-w-4xl">
      <header className="max-w-2xl">
        <div className="flex items-center gap-2">
          <span
            className="flex h-9 w-9 items-center justify-center rounded-full text-white"
            style={{ background: 'var(--primary-green)' }}
          >
            <NavIcon name="message" size={17} />
          </span>
          <div>
            <h1 className="text-xl font-bold text-[var(--text-main)]">Humraahi</h1>
            <p className="text-xs text-[var(--text-muted)]">Your guide to official education information</p>
          </div>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
          Ask about admissions, scholarships, or entry tests. Answers are checked against official websites;
          when the information is unclear, Humraahi will say so rather than guess.
        </p>
      </header>

      {loadError && (
        <p className="mt-4 rounded-md border p-3 text-sm text-[var(--danger)]"
          style={{ borderColor: 'var(--border-line)', background: 'var(--bg-surface)' }}
          role="alert"
        >
          {loadError}
        </p>
      )}

      <section
        className="mt-6 overflow-hidden rounded-lg border"
        style={{ borderColor: 'var(--border-line)', background: 'var(--bg-surface)' }}
        aria-label="Ask Humraahi"
      >
        <div
          className="max-h-[55vh] min-h-48 space-y-5 overflow-y-auto p-5"
          role="log"
          aria-live="polite"
          aria-label="Conversation"
        >
          {!messages.length && (
            <div className="flex items-start gap-3">
              <span className="mt-0.5 text-[var(--primary-green)]"><NavIcon name="message" size={17} /></span>
              <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
                What would you like to know? For admission and scholarship questions, select your university
                in the Admission Command Center first.
              </p>
            </div>
          )}

          {messages.map(({ id, question: asked, response }) => {
            const citations = response.sources?.length ? response.sources : response.checked ?? [];
            return (
              <article key={id} className="space-y-3">
                <div className="flex justify-end">
                  <p
                    className="max-w-[85%] rounded-lg px-4 py-2.5 text-sm text-white"
                    style={{ background: 'var(--primary-green)' }}
                  >
                    {asked}
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-[var(--primary-green)]"><NavIcon name="message" size={17} /></span>
                  <div className="min-w-0 space-y-3">
                    <p className="whitespace-pre-wrap text-sm leading-relaxed text-[var(--text-main)]">
                      {response.answer}
                    </p>
                    {citations.length > 0 && (
                      <div className="text-xs text-[var(--text-muted)]">
                        <p className="mb-1 font-semibold">Official pages checked</p>
                        <ul className="list-inside list-disc space-y-1">
                          {citations.map((source, index) => (
                            <li key={`${source.id ?? index}-${source.url}`}>
                              <SourceLink source={source} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
          {sending && (
            <p className="text-sm text-[var(--text-muted)]" role="status">Checking official sources...</p>
          )}
          <div ref={logEndRef} />
        </div>

        <form
          onSubmit={submit}
          className="space-y-3 border-t p-4 sm:p-5"
          style={{ borderColor: 'var(--border-line)' }}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-xs font-medium text-[var(--text-secondary)]">
              Topic
              <select
                value={scope}
                onChange={(event) => setScope(event.target.value)}
                className="mt-1.5 block h-10 w-full rounded-md border px-3 text-sm text-[var(--text-main)] outline-none focus:border-[var(--primary-green)]"
                style={{ background: 'var(--bg-main)', borderColor: 'var(--border-line)' }}
              >
                {SCOPES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </label>

            {scope === 'tests' && (
              <label className="text-xs font-medium text-[var(--text-secondary)]">
                Entry test
                <select
                  value={testKey}
                  onChange={(event) => setTestKey(event.target.value)}
                  disabled={!tests.length}
                  className="mt-1.5 block h-10 w-full rounded-md border px-3 text-sm text-[var(--text-main)] outline-none focus:border-[var(--primary-green)] disabled:opacity-60"
                  style={{ background: 'var(--bg-main)', borderColor: 'var(--border-line)' }}
                >
                  {tests.map((test) => <option key={test.key} value={test.key}>{test.name}</option>)}
                </select>
              </label>
            )}
          </div>

          <label htmlFor="humraahi-question" className="sr-only">Your question</label>
          <textarea
            id="humraahi-question"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            maxLength={300}
            minLength={5}
            rows={3}
            placeholder="Write your question..."
            className="block w-full resize-y rounded-md border px-3 py-2.5 text-sm text-[var(--text-main)] outline-none placeholder:text-[var(--text-muted)] focus:border-[var(--primary-green)]"
            style={{ background: 'var(--bg-main)', borderColor: 'var(--border-line)' }}
          />

          {scope !== 'tests' && (
            <p className="text-xs text-[var(--text-muted)]">
              Humraahi uses your university selection for admissions and scholarship questions.
            </p>
          )}
          {submitError && <p className="text-sm text-[var(--danger)]" role="alert">{submitError}</p>}
          {!statusLoading && !aiAvailable && !loadError && (
            <p className="text-sm text-[var(--text-muted)]" role="status">
              Humraahi is not configured on the server right now.
            </p>
          )}

          <div className="flex items-center justify-between gap-3">
            <span className="text-[11px] text-[var(--text-muted)]">{question.length}/300</span>
            <button
              type="submit"
              disabled={!canSubmit}
              className="inline-flex h-10 items-center gap-2 rounded-md px-4 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50"
              style={{ background: 'var(--primary-green)' }}
            >
              {sending ? 'Please wait...' : 'Ask Humraahi'}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
