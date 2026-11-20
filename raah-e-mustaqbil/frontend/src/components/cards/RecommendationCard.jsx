import React from 'react';
import ProgressBar from '../ui/ProgressBar';
import { Sparkles } from '../ui/icons';

/**
 * RecommendationCard — generic match recommendation with animated progress.
 */
export default function RecommendationCard({ title, subtitle, match, detail, color = 'sage', onClick, to, icon }) {
  const Wrapper = to ? 'a' : onClick ? 'button' : 'div';
  const href = to ? to : undefined;
  return (
    <Wrapper
      href={href}
      onClick={onClick}
      className={`card p-5 text-left w-full ${onClick || to ? 'card-hover card-interactive block' : 'block'}`}
    >
      <div className="flex items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-2 min-w-0">
          {icon && <span className="text-sage shrink-0">{icon}</span>}
          <h3 className="font-manrope font-bold text-base text-forest truncate">{title}</h3>
        </div>
        <span className="font-manrope font-extrabold text-xl text-gold shrink-0">{match}%</span>
      </div>
      {subtitle && <p className="text-sm text-muted mb-3">{subtitle}</p>}
      <ProgressBar value={match} color={color} height={7} />
      {detail && <p className="text-xs text-muted mt-2.5 flex items-center gap-1.5"><Sparkles size={12} className="text-gold shrink-0" /> {detail}</p>}
    </Wrapper>
  );
}