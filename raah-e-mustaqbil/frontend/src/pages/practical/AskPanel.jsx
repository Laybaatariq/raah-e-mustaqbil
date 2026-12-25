import React, { useEffect, useState } from 'react';
import { askOfficial } from '../../services/practicalService';

export default function AskPanel({
  scope,
  testKey,
  tests = [],
  placeholder = 'Ask a question, e.g. What is the last date to apply?',
}) {
  const [selectedTestKey, setSelectedTestKey] = useState(testKey || '');
  const [question, setQuestion] = useState('');
  const [busy, setBusy] = useState(false);
  const [out, setOut] = useState(null);
  const [err, setErr] = useState('');

  useEffect(() => {
    if (testKey) setSelectedTestKey(testKey);
    else if (selectedTestKey && !tests.some((test) => test.key === selectedTestKey)) setSelectedTestKey('');
  }, [testKey, tests, selectedTestKey]);

  const submit = async (e) => {
    e.preventDefault();
    if (question.trim().length < 5) return;
    setBusy(true);
    setErr('');
    setOut(null);
    try {
      const selected = testKey || selectedTestKey;
      setOut(await askOfficial({
        scope,
        question: question.trim(),
        ...(scope === 'tests' && selected ? { testKey: selected } : {}),
      }));
    } catch (x) {
      setErr(x.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mt-4 rounded-md border p-4" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-line)' }}>
      <p className="text-xs font-semibold text-[var(--text-main)]">Ask the official websites</p>
      <p className="mt-0.5 text-[10px] text-[var(--text-muted)]">
        Answers come only from official pages and include their sources.
      </p>

      <form
        onSubmit={submit}
        className={`mt-3 grid gap-2 ${scope === 'tests' ? 'sm:grid-cols-[minmax(150px,0.65fr)_minmax(0,1.35fr)_auto]' : 'sm:grid-cols-[minmax(0,1fr)_auto]'}`}
      >
        {scope === 'tests' && (
          <>
            <label className="sr-only" htmlFor="entry-test-ask-scope">Choose exams for your question</label>
            <select
              id="entry-test-ask-scope"
              value={testKey || selectedTestKey}
              onChange={(e) => setSelectedTestKey(e.target.value)}
              disabled={Boolean(testKey)}
              className="h-10 w-full rounded-md border px-3 text-xs text-[var(--text-main)] disabled:opacity-60"
              style={{ background: 'var(--bg-main)', borderColor: 'var(--border-line)' }}
            >
              <option value="">All entry tests</option>
              {tests.map((test) => <option key={test.key} value={test.key}>{test.name}</option>)}
            </select>
          </>
        )}
        <label className="sr-only" htmlFor="official-ask-question">Your question</label>
        <input
          id="official-ask-question"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={placeholder}
          maxLength={300}
          className="h-10 w-full rounded-md border px-3 text-xs text-[var(--text-main)]"
          style={{ background: 'var(--bg-main)', borderColor: 'var(--border-line)' }}
        />
        <button
          type="submit"
          disabled={busy || question.trim().length < 5}
          className="h-10 px-4 rounded-md text-xs font-semibold text-white disabled:opacity-50"
          style={{ background: 'var(--primary-green)' }}
        >
          {busy ? 'Reading sites…' : 'Ask'}
        </button>
      </form>

      {err && <p className="mt-3 text-xs text-[#C0524A]">{err}</p>}

      {out && (
        <div className="mt-3">
          <p className="text-xs leading-relaxed text-[var(--text-main)] whitespace-pre-line">{out.answer}</p>
          {out.sources.length > 0 && (
            <ul className="mt-2 space-y-0.5">
              {out.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-[10px] underline break-all">
                    Source {s.id}: {s.url}
                  </a>
                </li>
              ))}
            </ul>
          )}
          {!out.found && out.checked?.length > 0 && (
            <p className="mt-2 text-[10px] text-[var(--text-muted)]">
              Pages checked: {out.checked.map((c) => c.url).join(', ')}
            </p>
          )}
        </div>
      )}
    </div>
  );
}