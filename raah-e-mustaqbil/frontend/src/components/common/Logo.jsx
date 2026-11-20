import React from 'react';

const Logo = ({ variant = 'default', className = '' }) => {
  if (variant === 'icon') {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <div className="relative w-10 h-10">
          <svg viewBox="0 0 64 64" className="w-full h-full">
            <defs>
              <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#EC4899" />
              </linearGradient>
            </defs>
            <circle cx="32" cy="32" r="30" fill="url(#logoGrad)" />
            <text x="32" y="42" textAnchor="middle" fill="#FFFFFF" fontFamily="Space Grotesk,sans-serif" fontWeight="800" fontSize="28">RM</text>
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="relative w-10 h-10 flex-shrink-0">
        <svg viewBox="0 0 64 64" className="w-full h-full">
          <defs>
            <linearGradient id="logoGradFull" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6366F1" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="30" fill="url(#logoGradFull)" />
          <text x="32" y="42" textAnchor="middle" fill="#FFFFFF" fontFamily="Space Grotesk,sans-serif" fontWeight="800" fontSize="28">RM</text>
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="font-heading font-extrabold text-lg leading-tight" style={{ color: '#1E293B', letterSpacing: '-0.02em' }}>
          Raah-e-Mustaqbil
        </span>
        <span className="text-[10px] font-medium tracking-wider uppercase" style={{ color: '#64748B' }}>
          AI Career Counselor
        </span>
      </div>
    </div>
  );
};

export default Logo;