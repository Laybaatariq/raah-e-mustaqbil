import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '../ui/icons';

/**
 * DailyGuidanceCard — a small contextual counselor card at the bottom of the dashboard.
 * Makes the product feel like a real advisor, not just a collection of tools.
 */
export default function DailyGuidanceCard({ message, ctaLabel, to }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-lg border border-sage-soft bg-sage-soft/30 px-5 py-4">
      <div className="flex items-start gap-3 min-w-0">
        <span className="mt-0.5 w-2 h-2 rounded-full bg-sage shrink-0" aria-hidden="true" />
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.1em] text-sage mb-1">A useful next step</p>
          <p className="text-sm text-forest leading-relaxed">{message}</p>
        </div>
      </div>
      {to && ctaLabel && (
        <Link
          to={to}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sage hover:text-sage-dark transition-colors shrink-0 whitespace-nowrap"
        >
          {ctaLabel} <ArrowRight size={12} />
        </Link>
      )}
    </div>
  );
}
