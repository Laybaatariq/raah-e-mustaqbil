import React from 'react';
import { motion } from 'framer-motion';

/**
 * Card — standard surface. Use `hover` for interactive cards.
 */
export default function Card({ children, className = '', hover = false, onClick, as = 'div', ...props }) {
  const Tag = as;
  const classes = `card ${hover ? 'card-hover' : ''} ${onClick ? 'cursor-pointer' : ''} ${className}`;
  return (
    <Tag className={classes} onClick={onClick} {...props}>
      {children}
    </Tag>
  );
}

export function CardHeader({ title, subtitle, action, icon, className = '' }) {
  return (
    <div className={`flex items-start justify-between gap-4 mb-4 ${className}`}>
      <div className="flex items-start gap-3 min-w-0">
        {icon && (
          <span
            className="w-10 h-10 rounded-md flex items-center justify-center shrink-0"
            style={{ background: 'var(--soft-green)', color: 'var(--primary-green)' }}
          >
            {icon}
          </span>
        )}
        <div className="min-w-0">
          <h3
            className="font-manrope font-bold text-base leading-snug"
            style={{ color: 'var(--text-main)' }}
          >
            {title}
          </h3>
          {subtitle && (
            <p className="text-sm mt-0.5" style={{ color: 'var(--text-muted)' }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export const MotionCard = motion(Card);
