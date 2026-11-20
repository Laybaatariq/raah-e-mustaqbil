import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { ArrowLeft } from '../ui/icons';

/**
 * AuthLayout — split screen for login / register / forgot password.
 * Left: brand statement panel (deep forest). Right: the form card (theme-aware).
 */
export default function AuthLayout({ title, statement, children, backTo = '/' }) {
  return (
    <div
      className="min-h-screen grid grid-cols-1 lg:grid-cols-2"
      style={{ background: 'var(--bg-main)', transition: 'background-color 300ms ease' }}
    >
      {/* ── Brand panel (always deep forest) ── */}
      <div className="hidden lg:flex flex-col justify-between bg-[#17221D] text-white p-12 relative overflow-hidden">
        <div className="absolute -right-24 -bottom-24 w-96 h-96 rounded-full bg-[#536B5B]/20 blur-3xl" aria-hidden="true" />
        <div>
          <Logo tone="light" size={34} />
        </div>
        <div className="relative">
          <p className="kicker mb-4 text-[#6F8D79]">Raah-e-Mustaqbil AI</p>
          <h1 className="font-manrope font-extrabold text-4xl leading-tight text-white text-balance">
            {statement || 'Your next step starts here.'}
          </h1>
          <p className="mt-4 text-white/70 max-w-md">
            Personalized academic and career guidance designed around the realities
            of Pakistani students — from Matric to graduation and your first job.
          </p>
        </div>
        <p className="text-xs text-white/40">Har Pakistani Student Ka Haq Hai Guidance</p>
      </div>

      {/* ── Form panel (theme-aware) ── */}
      <div
        className="flex items-center justify-center px-4 sm:px-8 py-12"
        style={{ background: 'var(--bg-main)', transition: 'background-color 300ms ease' }}
      >
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8">
            <Logo size={32} />
          </div>
          <Link
            to={backTo}
            className="inline-flex items-center gap-1.5 text-sm mb-6 transition-colors"
            style={{ color: 'var(--text-muted)' }}
            onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--primary-green)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-muted)'; }}
          >
            <ArrowLeft size={15} /> Back to home
          </Link>
          {title && (
            <h2
              className="font-manrope font-extrabold text-2xl mb-1"
              style={{ color: 'var(--text-main)' }}
            >
              {title}
            </h2>
          )}
          {children}
        </div>
      </div>
    </div>
  );
}