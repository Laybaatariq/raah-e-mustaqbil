import React from 'react';

const tones = {
  sage: 'tag-sage',
  gold: 'tag-gold',
  neutral: 'tag-neutral',
  success: 'tag-success',
  warning: 'tag-warning',
  danger: 'tag-danger',
};

export default function Badge({ children, tone = 'neutral', className = '', ...props }) {
  return (
    <span className={`tag ${tones[tone] || tones.neutral} ${className}`} {...props}>
      {children}
    </span>
  );
}
