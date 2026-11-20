import React from 'react';
import PathProgress from '../path/PathProgress';
import Avatar from '../ui/Avatar';
import { useApp } from '../../context/AppContext';

/**
 * CounselorLayout — a guided counseling interface rather than a generic chat.
 * Left contextual panel (title, path progress, profile summary) + conversation area.
 */
export default function CounselorLayout({ title, subtitle, steps, currentStep, profileSummary, children, footer }) {
  const { profile, completion } = useApp();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6">
      {/* Contextual panel */}
      <aside className="lg:sticky lg:top-20 self-start">
        <div className="card p-5 space-y-5">
          <div>
            <p className="kicker">{title}</p>
            {subtitle && <p className="text-xs text-muted mt-1.5">{subtitle}</p>}
          </div>

          {steps && (
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-muted mb-3">
                Your path
              </p>
              <PathProgress steps={steps} currentIndex={currentStep} />
            </div>
          )}

          {profileSummary !== false && (
            <div className="pt-5 border-t border-line">
              <p className="text-[11px] font-bold uppercase tracking-wider text-muted mb-3">Profile summary</p>
              <div className="flex items-center gap-2.5 mb-3">
                <Avatar name={profile?.name || 'Student'} size="sm" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-forest truncate">{profile?.name || 'Student'}</p>
                  <p className="text-[11px] text-muted">{profile?.educationLevel || 'Not set'} · {completion}% complete</p>
                </div>
              </div>
              <dl className="space-y-2 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-muted">Studying</dt>
                  <dd className="text-forest font-medium text-right">{profile?.currentStudy || '—'}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-muted">Interests</dt>
                  <dd className="text-forest font-medium text-right">{profile?.interests?.slice(0, 2).join(', ') || '—'}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-muted">Goal</dt>
                  <dd className="text-forest font-medium text-right">{profile?.careerGoals?.[0] || '—'}</dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      </aside>

      {/* Conversation area */}
      <div>
        <div className="bg-white/70 border border-line rounded-lg shadow-card min-h-[540px] flex flex-col">
          <div className="flex-1 p-4 sm:p-6 space-y-5 overflow-y-auto max-h-[70vh]">
            {children}
          </div>
          {footer && <div className="border-t border-line p-4 bg-white/80 rounded-b-lg">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
