import React from 'react';

/**
 * Timeline — vertical list of stages connected by a line.
 */
export default function Timeline({ items = [], currentIndex }) {
  return (
    <ol className="relative">
      {items.map((item, i) => {
        const isCurrent = i === currentIndex;
        const isDone = typeof currentIndex === 'number' ? i < currentIndex : item.done;
        return (
          <li key={i} className="relative flex gap-4 pb-8 last:pb-0">
            {i < items.length - 1 && (
              <span className="absolute left-[13px] top-7 bottom-0 w-px bg-line" aria-hidden="true" />
            )}
            <span
              className={`path-node w-7 h-7 mt-0.5 shrink-0 border-2 text-xs font-semibold ${
                isDone
                  ? 'bg-sage border-sage text-white'
                  : isCurrent
                    ? 'bg-white border-sage text-sage'
                    : 'bg-white border-line text-muted'
              }`}
            >
              {isDone ? '✓' : i + 1}
            </span>
            <div className="min-w-0 pt-0.5">
              <p className={`font-semibold text-sm ${isCurrent ? 'text-forest' : isDone ? 'text-forest' : 'text-muted'}`}>
                {item.title}
              </p>
              {item.description && <p className="text-sm text-muted mt-0.5">{item.description}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}