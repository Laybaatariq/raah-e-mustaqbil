import React, { useState, useEffect, useRef } from 'react';

/* ── Word Reveal ───────────────────────────────────────────────────────── */
export const WordReveal = ({ text, className = '', tag = 'div', delay = 0, stagger = 0.08, gradient = false }) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const words = text.split(' ');
  const Tag = tag;

  return (
    <Tag ref={ref} className={`word-reveal ${className}`} style={gradient ? {
      background: 'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)',
      backgroundSize: '200% 200%',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    } : {}}>
      {words.map((word, i) => (
        <span
          key={i}
          className="word-reveal-item"
          style={{
            animationDelay: visible ? `${delay + i * stagger}s` : undefined,
            animationPlayState: visible ? 'running' : 'paused',
            opacity: visible ? undefined : 0,
            marginRight: '0.3em',
          }}
        >
          {word}
        </span>
      ))}
    </Tag>
  );
};

/* ── Character Reveal ─────────────────────────────────────────────────── */
export const CharReveal = ({ text, className = '', delay = 0, stagger = 0.03 }) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <span ref={ref} className={`char-reveal ${className}`}>
      {text.split('').map((char, i) => (
        <span
          key={i}
          className="char-reveal-item"
          style={{
            animationDelay: visible ? `${delay + i * stagger}s` : undefined,
            animationPlayState: visible ? 'running' : 'paused',
            opacity: visible ? undefined : 0,
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
};

/* ── Typing Text ──────────────────────────────────────────────────────── */
export const TypingText = ({ text, speed = 50, className = '' }) => {
  const [displayed, setDisplayed] = useState('');
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let i = 0;
    setDisplayed('');
    setShowCursor(true);
    const interval = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => setShowCursor(false), 2000);
      }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);

  return (
    <span className={`typing-text ${className}`}>
      {displayed}
      {showCursor && <span className="typing-cursor">|</span>}
    </span>
  );
};

/* ── Gradient Text ────────────────────────────────────────────────────── */
export const GradientText = ({ children, className = '', gradient = 'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)' }) => (
  <span
    className={`gradient-text-animated ${className}`}
    style={{
      background: gradient,
      backgroundSize: '200% 200%',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
      display: 'inline',
    }}
  >
    {children}
  </span>
);

/* ── Line Reveal ──────────────────────────────────────────────────────── */
export const LineReveal = ({ children, delay = 0, className = '' }) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      const observer = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setVisible(true); },
        { threshold: 0.1 }
      );
      if (ref.current) observer.observe(ref.current);
      return () => observer.disconnect();
    }, 100);

    // Fallback: show after delay regardless
    const fallback = setTimeout(() => setVisible(true), (delay + 1) * 1000);

    return () => { clearTimeout(timer); clearTimeout(fallback); };
  }, [delay]);

  return (
    <div
      ref={ref}
      className={`line-reveal ${visible ? 'line-reveal-visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
};