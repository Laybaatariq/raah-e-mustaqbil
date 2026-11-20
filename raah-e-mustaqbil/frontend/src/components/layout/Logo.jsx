import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Brand logo with the signature transparent cutout emblem.
 */
export default function Logo({ size = 36, showText = true, tone = 'dark', to = '/' }) {
  const textColor = tone === 'light' ? 'text-[#F2F5EF]' : 'text-[var(--text-main)]';
  const subColor = tone === 'light' ? 'text-[#B7C3BC]' : 'text-[var(--text-muted)]';

  const mark = (
    <span
      className="flex items-center justify-center shrink-0"
      style={{ height: size, width: size }}
      aria-hidden="true"
    >
      <img 
        src="/favicon.svg" 
        alt="Raah-e-Mustaqbil" 
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </span>
  );

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {to ? <Link to={to} className="flex items-center gap-2.5">{mark}</Link> : mark}
      {showText && (
        <span className="flex flex-col leading-none">
          <span className={`font-manrope font-extrabold tracking-tight ${textColor}`} style={{ fontSize: size * 0.42 }}>
            Raah-e-Mustaqbil <span className="text-[#C9A961] dark:text-[#D6B96A]">AI</span>
          </span>
          <span className={`text-[9px] tracking-[0.16em] uppercase mt-1 font-medium ${subColor}`}>
            Path to the Future
          </span>
        </span>
      )}
    </span>
  );
}