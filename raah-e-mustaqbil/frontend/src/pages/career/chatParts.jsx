import React from 'react';
import NavIcon from '../../components/layout/NavIcon';

/* Chat bubbles shared by the quick-question interview and the AI chat. */

export function BotAvatar() {
  return (
    <span
      className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 text-white"
      style={{ background: 'var(--primary-green)' }}
      aria-hidden="true"
    >
      <NavIcon name="message" size={12} />
    </span>
  );
}

export function BotBubble({ children }) {
  return (
    <div className="flex items-end gap-2">
      <BotAvatar />
      <div
        className="max-w-[85%] rounded-lg rounded-bl-sm border px-3 py-2 text-xs leading-relaxed text-[var(--text-main)]"
        style={{ background: 'var(--bg-surface-elevated)', borderColor: 'var(--border-line)' }}
      >
        {children}
      </div>
    </div>
  );
}

export function UserBubble({ children }) {
  return (
    <div className="flex justify-end">
      <div
        className="max-w-[85%] rounded-lg rounded-br-sm px-3 py-2 text-xs leading-relaxed text-white"
        style={{ background: 'var(--primary-green)' }}
      >
        {children}
      </div>
    </div>
  );
}

export function TypingBubble() {
  return (
    <div className="flex items-end gap-2" aria-label="Humraahi is typing">
      <BotAvatar />
      <div
        className="rounded-lg rounded-bl-sm border px-3 py-2.5 flex gap-1"
        style={{ background: 'var(--bg-surface-elevated)', borderColor: 'var(--border-line)' }}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-1.5 h-1.5 rounded-full animate-pulse"
            style={{ background: 'var(--text-muted)', animationDelay: `${i * 150}ms` }}
          />
        ))}
      </div>
    </div>
  );
}