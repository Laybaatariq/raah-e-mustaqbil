import React, { useRef, useState, useCallback } from 'react';

const MagneticButton = ({ children, variant = 'primary', onClick, style = {}, className = '' }) => {
  const btnRef = useRef(null);
  const [ripples, setRipples] = useState([]);
  const [glow, setGlow] = useState(false);

  const handleMouseMove = useCallback((e) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    btn.style.setProperty('--mouse-x', `${x}px`);
    btn.style.setProperty('--mouse-y', `${y}px`);
    setGlow(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setGlow(false);
  }, []);

  const handleClick = useCallback((e) => {
    const btn = btnRef.current;
    if (!btn) return;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();
    setRipples((prev) => [...prev, { id, x, y }]);
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 700);
    if (onClick) onClick(e);
  }, [onClick]);

  return (
    <button
      ref={btnRef}
      className={`mag-btn mag-btn-${variant} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      style={style}
    >
      <span className={`mag-btn-glow ${glow ? 'visible' : ''}`} style={{ opacity: glow ? 1 : 0 }} />
      <span className="mag-btn-content">{children}</span>
      {ripples.map((r) => (
        <span
          key={r.id}
          className="mag-btn-ripple"
          style={{ left: r.x, top: r.y }}
        />
      ))}
    </button>
  );
};

export default MagneticButton;