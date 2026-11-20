import React from 'react';

/**
 * GlassCard - Premium minimal card with soft depth
 */
const GlassCard = ({ children, className = '', glowOnHover = true }) => {
  return (
    <div className={`relative group ${className}`}>
      <div
        className="relative rounded-card p-6 transition-all duration-500"
        style={{
          background: '#141414',
          border: '1px solid rgba(255, 255, 255, 0.04)',
          borderRadius: '24px',
        }}
        onMouseEnter={(e) => {
          if (glowOnHover) {
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
            e.currentTarget.style.boxShadow = '0 20px 40px -12px rgba(0, 0, 0, 0.5)';
            e.currentTarget.style.transform = 'translateY(-4px)';
          }
        }}
        onMouseLeave={(e) => {
          if (glowOnHover) {
            e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.04)';
            e.currentTarget.style.boxShadow = 'none';
            e.currentTarget.style.transform = 'translateY(0)';
          }
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default GlassCard;