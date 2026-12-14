import React, { useEffect, useRef, useState } from 'react';
import { Panel, Chip } from './careerUi';
import { BotAvatar, BotBubble, UserBubble, TypingBubble } from './chatParts';
import * as careerService from '../../services/careerService';
import { buildPayload } from './interviewQuestions';
import { LEVELS, GROUPS, MARKS, SUBJECTS, INTERESTS, GOALS, labelOf } from './interviewOptions';

const MAX_MESSAGES = 34; // the server accepts 40; leave room, then offer the quick questions

/** What Humraahi has understood so far, shown as chips so the student can see their answers being used. */
function Understood({ profile }) {
  const chips = [
    profile.level && labelOf(LEVELS, profile.level),
    profile.group && labelOf(GROUPS, profile.group),
    profile.marks && labelOf(MARKS, profile.marks),
    ...(profile.strongSubjects ?? []).map((id) => `Strong: ${labelOf(SUBJECTS, id)}`),
    ...(profile.interests ?? []).map((id) => labelOf(INTERESTS, id)),
    ...(profile.goals ?? []).map((id) => labelOf(GOALS, id)),
  ].filter(Boolean);
  if (!chips.length) return null;
  return (
    <div className="px-5 pb-3">
      <p className="text-[10px] text-[var(--text-muted)]">What I have understood so far</p>
      <div className="mt-1.5 flex flex-wrap gap-1.5">
        {chips.map((c) => (
          <Chip key={c} tone="soft">{c}</Chip>
        ))}
      </div>
    </div>
  );
}

export default function AiInterviewChat({ onSubmit, submitting, onFallback }) {
  const [messages, setMessages] = useState([]); // { role: 'user' | 'assistant', content }
  const [profile, setProfile] = useState({});
  const [progress, setProgress] = useState({ done: 0, total: 10 });
  const [ready, setReady] = useState(false);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const listRef = useRef(null);
  const started = useRef(false);

  const run = async (history, currentProfile) => {
    setSending(true);
    setError('');
    try {
      const turn = await careerService.chatTurn(history, currentProfile);
      setMessages([...history, { role: 'assistant', content: turn.reply }]);
      setProfile(turn.profile);
      setProgress(turn.progress);
      setReady(turn.ready);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  // Humraahi opens the conversation
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    run([], {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, sending, error]);

  const send = () => {
    const text = input.trim();
    if (!text || sending || ready) return;
    const next = [...messages, { role: 'user', content: text }];
    setMessages(next);
    setInput('');
    run(next, profile);
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  const tooLong = messages.length >= MAX_MESSAGES && !ready;

  return (
    <Panel className="max-w-3xl overflow-hidden">
      {/* Header */}
      <div className="px-5 py-3 border-b" style={{ borderColor: 'var(--border-line)' }}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BotAvatar />
            <div className="leading-tight">
              <p className="text-xs font-semibold text-[var(--text-main)]">Humraahi</p>
              <p className="text-[10px] text-[var(--text-muted)]">Career chat · you can write in English or Urdu</p>
            </div>
          </div>
          <span className="text-[10px] text-[var(--text-muted)]">
            {progress.done} of {progress.total} topics covered
          </span>
        </div>
        <div className="mt-3 h-1 rounded-full overflow-hidden" style={{ background: 'var(--bg-surface-elevated)' }} aria-hidden="true">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${(progress.done / progress.total) * 100}%`, background: 'var(--primary-green)' }}
          />
        </div>
      </div>

      {/* Messages */}
      <div
        ref={listRef}
        className="px-5 py-4 space-y-3 overflow-y-auto max-h-[48vh] min-h-[220px]"
        role="log"
        aria-live="polite"
      >
        {messages.map((m, i) =>
          m.role === 'assistant' ? (
            <BotBubble key={i}>{m.content}</BotBubble>
          ) : (
            <UserBubble key={i}>{m.content}</UserBubble>
          )
        )}
        {sending && <TypingBubble />}
        {error && !sending && (
          <div className="rounded-md border px-3 py-2.5 text-xs" style={{ borderColor: 'var(--border-line)', background: 'var(--bg-surface-elevated)' }}>
            <p className="text-[var(--text-main)]">{error}</p>
            <div className="mt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => run(messages, profile)}
                className="font-semibold text-[var(--primary-green)] underline underline-offset-2"
              >
                Try again
              </button>
              <button
                type="button"
                onClick={onFallback}
                className="text-[var(--text-secondary)] underline underline-offset-2"
              >
                Use the quick questions instead
              </button>
            </div>
          </div>
        )}
      </div>

      <Understood profile={profile} />

      {/* Input */}
      <div className="px-5 py-4 border-t" style={{ borderColor: 'var(--border-line)' }}>
        {ready ? (
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={submitting}
              onClick={() => onSubmit(buildPayload(profile))}
              className="h-8 px-4 rounded-md text-xs font-semibold text-white disabled:opacity-50"
              style={{ background: 'var(--primary-green)' }}
            >
              {submitting ? 'Working it out…' : 'Show my recommendations'}
            </button>
          </div>
        ) : tooLong ? (
          <div className="text-xs text-[var(--text-secondary)]">
            This chat has become long. Let’s finish with a few quick questions.{' '}
            <button type="button" onClick={onFallback} className="font-semibold text-[var(--primary-green)] underline underline-offset-2">
              Continue with quick questions
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-end gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                maxLength={600}
                rows={2}
                disabled={sending || (messages.length === 0 && !error)}
                placeholder="Type your answer…"
                aria-label="Your message"
                className="flex-1 rounded-md border px-3 py-2 text-xs outline-none text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:border-[var(--primary-green)] disabled:opacity-60"
                style={{ background: 'var(--bg-main)', borderColor: 'var(--border-line)' }}
              />
              <button
                type="button"
                onClick={send}
                disabled={!input.trim() || sending}
                className="h-9 px-4 rounded-md text-xs font-semibold text-white disabled:opacity-50"
                style={{ background: 'var(--primary-green)' }}
              >
                Send
              </button>
            </div>
            <p className="mt-2 text-[10px] text-[var(--text-muted)]">
              Please do not share your name, phone number or address. Press Enter to send.
            </p>
          </>
        )}

        <button
          type="button"
          onClick={onFallback}
          disabled={submitting}
          className="mt-3 text-[11px] text-[var(--text-muted)] hover:text-[var(--text-main)] underline underline-offset-2"
        >
          Use the quick questions instead
        </button>
      </div>
    </Panel>
  );
}