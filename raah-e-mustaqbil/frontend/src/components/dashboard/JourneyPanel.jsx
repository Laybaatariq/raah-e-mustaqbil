import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check } from '../ui/icons';

const journeySteps = [
  { key: 'profile',    label: 'Profile',       to: '/profile' },
  { key: 'career',     label: 'Career',         to: '/career' },
  { key: 'university', label: 'University',     to: '/universities' },
  { key: 'academic',   label: 'Academic Plan',  to: '/academic' },
  { key: 'fyp',        label: 'FYP',            to: '/fyp' },
  { key: 'future',     label: 'Future',         to: '/jobs' },
];

/**
 * JourneyPanel — vertical path progress visualization for the dashboard.
 * Accepts a `statusMap` object: { profile: 'done'|'active'|'pending', career: ..., ... }
 */
export default function JourneyPanel({ statusMap = {} }) {
  return (
    <div>
      <p
        className="text-xs font-bold uppercase tracking-[0.12em] mb-4"
        style={{ color: 'var(--text-muted)' }}
      >
        Your Journey
      </p>
      <ol className="relative space-y-0">
        {journeySteps.map((step, i) => {
          const state = statusMap[step.key] || 'pending';
          const isDone = state === 'done';
          const isActive = state === 'active';

          return (
            <li key={step.key} className="relative flex items-center gap-3 group">
              {/* connector line */}
              {i < journeySteps.length - 1 && (
                <span
                  className="absolute left-[15px] top-[30px] w-px h-[calc(100%-4px)]"
                  style={{ background: isDone ? 'var(--primary-green)' : 'var(--border-line)' }}
                  aria-hidden="true"
                />
              )}

              <motion.span
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: i * 0.06, duration: 0.25 }}
                className="relative z-10 flex items-center justify-center w-[30px] h-[30px] rounded-full border-2 shrink-0 transition-all"
                style={
                  isDone
                    ? {
                        background: 'var(--primary-green)',
                        borderColor: 'var(--primary-green)',
                        color: 'var(--bg-main)',
                      }
                    : isActive
                    ? {
                        background: 'var(--bg-surface)',
                        borderColor: 'var(--primary-green)',
                        color: 'var(--primary-green)',
                        boxShadow: '0 0 0 4px color-mix(in srgb, var(--primary-green) 12%, transparent)',
                      }
                    : {
                        background: 'var(--bg-surface)',
                        borderColor: 'var(--border-line)',
                        color: 'var(--text-muted)',
                      }
                }
              >
                {isDone ? (
                  <Check size={12} />
                ) : (
                  <span
                    className="text-[10px] font-bold"
                    style={{ color: isActive ? 'var(--primary-green)' : 'var(--text-muted)' }}
                  >
                    {i + 1}
                  </span>
                )}
              </motion.span>

              <Link
                to={step.to}
                className="py-2 text-sm font-medium leading-tight transition-colors"
                style={{
                  color: isDone
                    ? 'var(--primary-green)'
                    : isActive
                    ? 'var(--text-main)'
                    : 'var(--text-muted)',
                  fontWeight: isActive ? '600' : '500',
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.color = 'var(--text-main)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = isDone
                    ? 'var(--primary-green)'
                    : isActive
                    ? 'var(--text-main)'
                    : 'var(--text-muted)';
                }}
              >
                {step.label}
                {isActive && (
                  <span
                    className="ml-2 inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide"
                    style={{ background: 'var(--soft-green)', color: 'var(--primary-green)' }}
                  >
                    In progress
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ol>

      <Link
        to="/journey"
        className="mt-4 inline-block text-xs font-medium transition-colors"
        style={{ color: 'var(--primary-green)' }}
        onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.8'; }}
        onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
      >
        View full journey →
      </Link>
    </div>
  );
}
