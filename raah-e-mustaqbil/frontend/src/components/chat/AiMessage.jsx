import React from 'react';
import { Sparkles } from '../ui/icons';

/**
 * AiMessage — structured counselor response. Sections render as
 * "What I understood / Why this matters / Recommendation" blocks.
 */
export default function AiMessage({ title, sections = [], children, typing = false }) {
  return (
    <div className="flex gap-3 max-w-3xl">
      <span className="w-8 h-8 rounded-md bg-sage text-white flex items-center justify-center shrink-0 mt-0.5" aria-hidden="true">
        <Sparkles size={15} />
      </span>
      <div
        className="rounded-md rounded-tl-none p-4 sm:p-5 flex-1"
        style={{
          background: 'var(--bg-surface)',
          border: '1px solid var(--border-line)',
          boxShadow: 'var(--shadow-card)',
          transition: 'background-color 300ms ease, border-color 300ms ease',
        }}
      >
        {title && <p className="font-manrope font-bold mb-2" style={{ color: 'var(--text-main)' }}>{title}</p>}
        {children && <div className="text-sm leading-relaxed" style={{ color: 'var(--text-main)' }}>{children}</div>}
        {sections.map((s, i) => (
          <div
            key={i}
            className={i > 0 ? 'mt-3 pt-3' : 'mt-3'}
            style={i > 0 ? { borderTop: '1px solid var(--border-line)' } : {}}
          >
            <p className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--primary-green)' }}>{s.title}</p>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{s.content}</p>
          </div>
        ))}
        {typing && (
          <div className="flex gap-1.5 mt-3 items-center" aria-label="Counselor is typing">
            <span className="w-2 h-2 rounded-full bg-sage-2 animate-bounce" style={{ animationDelay: '0ms' }} />
            <span className="w-2 h-2 rounded-full bg-sage-2 animate-bounce" style={{ animationDelay: '120ms' }} />
            <span className="w-2 h-2 rounded-full bg-sage-2 animate-bounce" style={{ animationDelay: '240ms' }} />
          </div>
        )}
      </div>
    </div>
  );
}
