import React, { useEffect, useRef, useState } from 'react';
import NavIcon from '../../components/layout/NavIcon';
import { Panel } from './careerUi';
import { BotAvatar, BotBubble, UserBubble, TypingBubble } from './chatParts';
import {
  GREETING, QUESTIONS, FINAL_MESSAGE, optionsFor, formatAnswer, buildPayload,
} from './interviewQuestions';

/* ── Chat pieces ─────────────────────────────────────────── */

function Chip({ selected, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`px-3 py-1.5 rounded-full border text-xs transition-colors ${
        selected
          ? 'font-semibold text-[var(--text-main)]'
          : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)]'
      }`}
      style={{
        borderColor: selected ? 'var(--primary-green)' : 'var(--border-line)',
        background: selected ? 'var(--soft-green)' : 'var(--bg-surface)',
      }}
    >
      {children}
    </button>
  );
}

function PrimaryButton({ children, ...props }) {
  return (
    <button
      type="button"
      className="h-8 px-4 rounded-md text-xs font-semibold text-white disabled:opacity-50"
      style={{ background: 'var(--primary-green)' }}
      {...props}
    >
      {children}
    </button>
  );
}

/* ── Answer controls (one set per question type) ─────────── */

function AnswerControls({ question, options, onAnswer }) {
  const [picked, setPicked] = useState([]);
  const [text, setText] = useState('');

  if (question.type === 'single') {
    return (
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <Chip key={o.id} onClick={() => onAnswer(o.id)}>{o.label}</Chip>
        ))}
      </div>
    );
  }

  if (question.type === 'yesno') {
    return (
      <div className="flex gap-2">
        <Chip onClick={() => onAnswer(true)}>Yes</Chip>
        <Chip onClick={() => onAnswer(false)}>No</Chip>
      </div>
    );
  }

  if (question.type === 'multi') {
    const toggle = (id) =>
      setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length >= question.max ? p : [...p, id]));
    const canSend = picked.length >= question.min;
    return (
      <div>
        <div className="flex flex-wrap gap-2">
          {options.map((o) => (
            <Chip key={o.id} selected={picked.includes(o.id)} onClick={() => toggle(o.id)}>
              {o.label}
            </Chip>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-3">
          <PrimaryButton disabled={!canSend} onClick={() => onAnswer(picked)}>
            {picked.length === 0 && question.min === 0 ? question.skipLabel ?? 'Continue' : 'Continue'}
          </PrimaryButton>
          <span className="text-[10px] text-[var(--text-muted)]">
            {picked.length} of {question.max} selected
          </span>
        </div>
      </div>
    );
  }

  // text
  return (
    <div>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={question.max}
        rows={3}
        placeholder={question.placeholder}
        className="w-full rounded-md border px-3 py-2 text-xs outline-none text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:border-[var(--primary-green)]"
        style={{ background: 'var(--bg-main)', borderColor: 'var(--border-line)' }}
        aria-label="Your answer"
      />
      <div className="mt-2 flex items-center gap-3">
        <PrimaryButton disabled={!text.trim()} onClick={() => onAnswer(text.trim())}>Send</PrimaryButton>
        <button
          type="button"
          onClick={() => onAnswer('')}
          className="text-xs text-[var(--text-secondary)] hover:text-[var(--text-main)] underline underline-offset-2"
        >
          {question.skipLabel ?? 'Skip'}
        </button>
        <span className="ml-auto text-[10px] text-[var(--text-muted)]">{text.length}/{question.max}</span>
      </div>
    </div>
  );
}

/* ── The chat ────────────────────────────────────────────── */

export default function InterviewChat({ onSubmit, submitting }) {
  const [answers, setAnswers] = useState({});
  const [step, setStep] = useState(0); // number of questions answered
  const [typing, setTyping] = useState(true);
  const listRef = useRef(null);

  const total = QUESTIONS.length;
  const done = step >= total;
  const current = done ? null : QUESTIONS[step];

  // Short "typing" pause before each new question, so it reads like a conversation.
  useEffect(() => {
    setTyping(true);
    const t = setTimeout(() => setTyping(false), step === 0 ? 700 : 550);
    return () => clearTimeout(t);
  }, [step]);

  // Keep the newest message in view inside the chat window.
  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [step, typing]);

  const answer = (value) => {
    setAnswers((prev) => ({ ...prev, [current.id]: value }));
    setStep((s) => s + 1);
  };

  const undo = () => {
    if (step === 0 || submitting) return;
    const last = QUESTIONS[step - 1];
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[last.id];
      return next;
    });
    setStep((s) => s - 1);
  };

  const restart = () => {
    setAnswers({});
    setStep(0);
  };

  return (
    <Panel className="max-w-3xl overflow-hidden">
      {/* Header */}
      <div className="px-5 py-3 border-b" style={{ borderColor: 'var(--border-line)' }}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BotAvatar />
            <div className="leading-tight">
              <p className="text-xs font-semibold text-[var(--text-main)]">Humraahi</p>
              <p className="text-[10px] text-[var(--text-muted)]">Career interview</p>
            </div>
          </div>
          <span className="text-[10px] text-[var(--text-muted)]">
            {done ? 'Complete' : `Question ${step + 1} of ${total}`}
          </span>
        </div>
        <div className="mt-3 h-1 rounded-full overflow-hidden" style={{ background: 'var(--bg-surface-elevated)' }} aria-hidden="true">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${(step / total) * 100}%`, background: 'var(--primary-green)' }}
          />
        </div>
      </div>

      {/* Messages */}
      <div
        ref={listRef}
        className="px-5 py-4 space-y-3 overflow-y-auto max-h-[52vh] min-h-[220px]"
        role="log"
        aria-live="polite"
      >
        {GREETING.map((g) => (
          <BotBubble key={g}>{g}</BotBubble>
        ))}

        {QUESTIONS.slice(0, step).map((q) => (
          <React.Fragment key={q.id}>
            <BotBubble>{q.text}</BotBubble>
            <UserBubble>{formatAnswer(q, answers[q.id])}</UserBubble>
          </React.Fragment>
        ))}

        {!done && (typing ? <TypingBubble /> : <BotBubble>{current.text}</BotBubble>)}
        {done && <BotBubble>{FINAL_MESSAGE}</BotBubble>}
      </div>

      {/* Controls */}
      <div className="px-5 py-4 border-t" style={{ borderColor: 'var(--border-line)' }}>
        {!done && !typing && (
          <AnswerControls key={current.id} question={current} options={optionsFor(current, answers)} onAnswer={answer} />
        )}

        {done && (
          <div className="flex flex-wrap items-center gap-3">
            <PrimaryButton disabled={submitting} onClick={() => onSubmit(buildPayload(answers))}>
              {submitting ? 'Working it out…' : 'Show my recommendations'}
            </PrimaryButton>
            <button
              type="button"
              onClick={restart}
              disabled={submitting}
              className="text-xs text-[var(--text-secondary)] hover:text-[var(--text-main)] underline underline-offset-2"
            >
              Start over
            </button>
          </div>
        )}

        {step > 0 && !submitting && (
          <button
            type="button"
            onClick={undo}
            className="mt-3 inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)] hover:text-[var(--text-main)]"
          >
            <NavIcon name="refresh" size={11} /> Change my last answer
          </button>
        )}
      </div>
    </Panel>
  );
}