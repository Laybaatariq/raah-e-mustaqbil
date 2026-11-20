import React from 'react';
import { Check } from './icons';

/**
 * ChoiceGroup — chip-based single or multi select used across questionnaires.
 */
export default function ChoiceGroup({
  options,
  value,
  onChange,
  multi = false,
  columns = 2,
  size = 'md',
  name,
}) {
  const isSelected = (val) => (multi ? Array.isArray(value) && value.includes(val) : value === val);

  const toggle = (val) => {
    if (multi) {
      const next = Array.isArray(value) ? [...value] : [];
      const idx = next.indexOf(val);
      if (idx >= 0) next.splice(idx, 1);
      else next.push(val);
      onChange(next);
    } else {
      onChange(val);
    }
  };

  return (
    <div
      role="group"
      className={`grid gap-2.5 ${
        columns === 1
          ? 'grid-cols-1'
          : columns === 3
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
          : 'grid-cols-1 sm:grid-cols-2'
      }`}
    >
      {options.map((opt) => {
        const active = isSelected(opt.value);
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => toggle(opt.value)}
            className={`flex items-center justify-between gap-3 text-left rounded-md px-4 py-3 text-sm font-medium transition-all duration-150 ${
              size === 'lg' ? 'px-5 py-4 text-base' : ''
            }`}
            style={
              active
                ? {
                    border: '1px solid var(--primary-green)',
                    background: 'var(--soft-green)',
                    color: 'var(--primary-green)',
                    boxShadow: '0 0 0 1px color-mix(in srgb, var(--primary-green) 30%, transparent)',
                  }
                : {
                    border: '1px solid var(--border-line)',
                    background: 'var(--bg-surface)',
                    color: 'var(--text-main)',
                  }
            }
            onMouseEnter={(e) => {
              if (!active) {
                e.currentTarget.style.borderColor = 'var(--primary-green)';
                e.currentTarget.style.background = 'var(--bg-surface-elevated)';
              }
            }}
            onMouseLeave={(e) => {
              if (!active) {
                e.currentTarget.style.borderColor = 'var(--border-line)';
                e.currentTarget.style.background = 'var(--bg-surface)';
              }
            }}
          >
            <span>{opt.label}</span>
            {active && (
              <span
                className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 text-white"
                style={{ background: 'var(--primary-green)' }}
              >
                <Check size={12} />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
