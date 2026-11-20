import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '../ui/icons';
import { motion } from 'framer-motion';

/**
 * NextStepCard — the primary call-to-action on the student dashboard.
 * Shows the single most important thing the student should do next.
 */
export default function NextStepCard({ title, subtitle, detail, progress, progressMax, to, ctaLabel = 'Continue' }) {
  const pct = progressMax ? Math.round((progress / progressMax) * 100) : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="bg-forest rounded-lg p-6 sm:p-7 relative overflow-hidden"
    >
      {/* subtle background texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        aria-hidden="true"
        style={{
          backgroundImage:
            'radial-gradient(circle at 80% 20%, #DCE6DE 0%, transparent 60%), radial-gradient(circle at 20% 80%, #B99652 0%, transparent 50%)',
        }}
      />

      <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
        <div className="flex-1 min-w-0">
          <p className="text-sage-soft/70 text-xs font-semibold uppercase tracking-[0.12em] mb-2">
            Your next step
          </p>
          <h2 className="font-manrope font-extrabold text-xl sm:text-2xl text-white leading-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-1 text-white/60 text-sm font-medium">{subtitle}</p>
          )}
          {detail && (
            <p className="mt-3 text-white/50 text-sm leading-relaxed max-w-lg">{detail}</p>
          )}
          {pct !== null && (
            <div className="mt-4 flex items-center gap-3">
              <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden max-w-[200px]">
                <motion.div
                  className="h-full bg-gold rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ delay: 0.3, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              <span className="text-white/50 text-xs font-medium shrink-0">
                {progress} of {progressMax} complete
              </span>
            </div>
          )}
        </div>

        <Link
          to={to}
          className="inline-flex items-center gap-2 px-5 py-2.5 font-semibold text-sm rounded-md transition-colors shrink-0 self-start sm:self-center"
          style={{ background: 'var(--bg-main)', color: 'var(--text-main)' }}
        >
          {ctaLabel}
          <ArrowRight size={14} />
        </Link>
      </div>
    </motion.div>
  );
}
