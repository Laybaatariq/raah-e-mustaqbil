import React, { useState } from 'react';
import { askOfficial } from '../../services/practicalService';

export default function AskPanel({ scope, testKey, placeholder = 'Ask a question, e.g. What is the last date to apply?' }) {
  const [question, setQuestion] = useState('');
  const [busy, setBusy] = useState(false);
  const [out, setOut] = useState(null);
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (question.trim().length < 5) return;
    setBusy(true);
    setErr('');
    setOut(null);
    try {
      setOut(await askOfficial({ scope, testKey, question: question.trim() }));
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
        Answers come only from the pages we read today. Every answer shows its source.
      </p>

      <form onSubmit={submit} className="mt-3 flex gap-2">
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder={placeholder}
          maxLength={300}
          className="h-9 flex-1 rounded-md border px-3 text-xs text-[var(--text-main)]"
          style={{ background: 'var(--bg-main)', borderColor: 'var(--border-line)' }}
        />
        <button
          type="submit"
          disabled={busy || question.trim().length < 5}
          className="h-9 px-4 rounded-md text-xs font-semibold text-white disabled:opacity-50"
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