import React from 'react';
import { Link } from 'react-router-dom';

const variants = {
  primary: 'bg-[#6B7D66] dark:bg-[#8FAF9A] text-white dark:text-[#0D1713] hover:bg-[#566954] dark:hover:bg-[#A5BEAE] font-semibold shadow-btn transition-all',
  secondary: 'bg-[var(--bg-surface)] text-[var(--text-main)] border border-[var(--border-line)] hover:border-[var(--primary-green)] hover:bg-[var(--bg-surface-elevated)] transition-all',
  ghost: 'text-[var(--primary-green)] hover:bg-[var(--soft-green)] transition-all',
  gold: 'bg-[#C9A961] dark:bg-[#D6B96A] text-[#14211B] dark:text-[#0D1713] hover:bg-[#B99652] font-semibold shadow-btn transition-all',
  danger: 'bg-[var(--danger)] text-white hover:opacity-90 transition-all',
  'outline-sage': 'border border-[var(--primary-green)] text-[var(--primary-green)] hover:bg-[var(--soft-green)] transition-all',
};

const sizes = {
  xs: 'px-2.5 py-1.5 text-xs rounded-lg',
  sm: 'px-3.5 py-2 text-xs rounded-xl',
  md: 'px-5 py-2.5 text-sm rounded-xl',
  lg: 'px-7 py-3 text-sm rounded-xl',
};

export function Spinner({ className = '' }) {
  return (
    <svg className={`animate-spin ${className}`} width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.25" />
      <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Button — primary call-to-action component. Renders a <Link> when `to` is provided.
 */
export default function Button({
  variant = 'primary',
  size = 'md',
  to,
  onClick,
  type = 'button',
  disabled,
  loading,
  className = '',
  children,
  ariaLabel,
  ...props
}) {
  const cls = `inline-flex items-center justify-center gap-1.5 font-medium select-none cursor-pointer outline-none ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${disabled || loading ? 'opacity-55 cursor-not-allowed' : ''} ${className}`;
  const content = loading ? (<><Spinner /> {children}</>) : children;

  if (to) {
    return (
      <Link to={to} className={cls} onClick={onClick} aria-label={ariaLabel} {...props}>
        {content}
      </Link>
    );
  }
  return (
    <button type={type} className={cls} onClick={onClick} disabled={disabled || loading} aria-label={ariaLabel} {...props}>
      {content}
    </button>
  );
}
