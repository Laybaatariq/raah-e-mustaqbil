import React from 'react';
import { Panel, formatDate } from './careerUi';

export default function HistoryTab({ items, onOpen, currentId, onStart }) {
  if (!items.length) {
    return (
      <Panel className="p-8 text-center">
        <p className="text-sm font-semibold text-[var(--text-main)]">No interviews yet</p>
        <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
          Each interview you complete is saved here, so you can look back at earlier results.
        </p>
        <button
          type="button"
          onClick={onStart}
          className="mt-4 inline-flex items-center h-9 px-4 rounded-md text-xs font-semibold text-white"
          style={{ background: 'var(--primary-green)' }}
        >
          Start interview
        </button>
      </Panel>
    );
  }

  return (
    <Panel>
      <ul>
        {items.map((it) => (
          <li
            key={it.id}
            className="flex items-center justify-between gap-4 px-5 py-3.5 border-t first:border-t-0"
            style={{ borderColor: 'var(--border-line)' }}
          >
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[var(--text-main)] truncate">
                {it.top ? it.top.title : 'Interview'}
                {it.top && <span className="ml-2 font-normal text-[var(--text-muted)]">{it.top.score}</span>}
              </p>
              <p className="mt-0.5 text-[10px] text-[var(--text-muted)]">{formatDate(it.createdAt)}</p>
            </div>
            <button
              type="button"
              onClick={() => onOpen(it.id)}
              className="h-8 px-3 rounded-md border text-xs font-medium text-[var(--text-main)] hover:bg-[var(--bg-surface-elevated)]"
              style={{ borderColor: 'var(--border-line)' }}
            >
              {currentId === it.id ? 'Viewing' : 'View'}
            </button>
          </li>
        ))}
      </ul>
    </Panel>
  );
}