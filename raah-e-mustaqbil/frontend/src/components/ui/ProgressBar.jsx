import React from 'react';
import { motion } from 'framer-motion';

/**
 * ProgressBar — animated fill. Colors: sage (default), gold, success, warning, danger.
 */
export default function ProgressBar({ value, max = 100, color = 'sage', showLabel = false, height = 8, label }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const palette = {
    sage: 'bg-sage',
    gold: 'bg-gold',
    success: 'bg-success',
    warning: 'bg-warning',
    danger: 'bg-danger',
  };

  return (
    <div>
      {showLabel && (
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-medium text-muted">{label || ''}</span>
          <span className="text-xs font-semibold text-forest">{Math.round(pct)}%</span>
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={Math.round(pct)}
        aria-valuemin="0"
        aria-valuemax={max}
        className="w-full bg-sage-soft/60 rounded-full overflow-hidden"
        style={{ height }}
      >
        <motion.div
          className={`h-full rounded-full ${palette[color] || palette.sage}`}
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}
