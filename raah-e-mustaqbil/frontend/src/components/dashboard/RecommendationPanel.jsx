import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '../ui/icons';
import { motion } from 'framer-motion';

/**
 * RecommendationPanel — shows top career/university/fyp/job recommendations
 * from the student's reports and saved items.
 */
export default function RecommendationPanel({ items = [] }) {
  if (!items.length) {
    return (
      <div>
        <p
          className="text-xs font-bold uppercase tracking-[0.12em] mb-4"
          style={{ color: 'var(--text-muted)' }}
        >
          Recommended for you
        </p>
        <div
          className="rounded-md border border-dashed p-5 text-center"
          style={{ borderColor: 'var(--border-line)' }}
        >
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            We haven't built your recommendations yet.
          </p>
          <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>
            Complete Career Discovery to start.
          </p>
          <Link
            to="/career"
            className="inline-flex items-center gap-1.5 mt-3 text-xs font-semibold transition-colors"
            style={{ color: 'var(--primary-green)' }}
          >
            Start Career Discovery <ArrowRight size={11} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <p
        className="text-xs font-bold uppercase tracking-[0.12em] mb-4"
        style={{ color: 'var(--text-muted)' }}
      >
        Recommended for you
      </p>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <motion.li
            key={item.id || i}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + i * 0.07, duration: 0.3 }}
          >
            <Link
              to={item.to || '#'}
              className="flex items-center justify-between gap-3 p-3 rounded-md transition-all group"
              style={{
                border: '1px solid var(--border-line)',
                background: 'var(--bg-surface)',
                transition: 'border-color 200ms ease, box-shadow 200ms ease, background-color 300ms ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--primary-green)';
                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                e.currentTarget.style.background = 'var(--bg-surface-elevated)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-line)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.background = 'var(--bg-surface)';
              }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className="w-8 h-8 rounded-md flex items-center justify-center shrink-0 text-xs font-bold"
                  style={{ background: 'var(--soft-green)', color: 'var(--primary-green)' }}
                >
                  {item.typeLabel || item.type?.slice(0, 2).toUpperCase() || '—'}
                </span>
                <div className="min-w-0">
                  <p
                    className="text-sm font-semibold truncate"
                    style={{ color: 'var(--text-main)' }}
                  >
                    {item.title}
                  </p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    {item.subtitle}
                  </p>
                </div>
              </div>
              {item.match && (
                <span
                  className="font-extrabold text-sm shrink-0 font-manrope"
                  style={{ color: 'var(--gold)' }}
                >
                  {item.match}%
                </span>
              )}
            </Link>
          </motion.li>
        ))}
      </ul>
      <Link
        to="/career/report"
        className="mt-3 inline-block text-xs font-medium transition-colors"
        style={{ color: 'var(--primary-green)' }}
        onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.8'; }}
        onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
      >
        Explore all recommendations →
      </Link>
    </div>
  );
}
