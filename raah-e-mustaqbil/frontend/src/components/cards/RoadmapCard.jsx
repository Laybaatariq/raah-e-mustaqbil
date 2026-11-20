import React from 'react';
import { Check, Clock, ChevronDown } from '../ui/icons';

// Status node styles now applied via inline style for dark mode compatibility
function getNodeStyle(status) {
  if (status === 'done') return { background: 'var(--primary-green)', color: 'var(--bg-main)', borderColor: 'var(--primary-green)' };
  if (status === 'active') return { background: 'var(--bg-surface)', color: 'var(--primary-green)', borderColor: 'var(--primary-green)' };
  return { background: 'var(--bg-surface)', color: 'var(--text-muted)', borderColor: 'var(--border-line)' };
}

export default function RoadmapCard({ semester, onToggle, open = false }) {
  const status = semester.status || 'upcoming';
  const isDone = status === 'done';
  const isActive = status === 'active';

  return (
    <div className={`card ${isActive ? 'ring-2 ring-sage/30' : ''} overflow-hidden`}>
      <button
        onClick={onToggle}
        className="w-full flex items-center gap-4 p-5 text-left"
        aria-expanded={open}
      >
        <span className="path-node w-9 h-9 border-2 text-xs font-bold shrink-0" style={getNodeStyle(status)}>
          {isDone ? <Check size={15} /> : semester.number}
        </span>
        <div className="flex-1 min-w-0">
          <p className="font-manrope font-bold text-base text-forest">{semester.title}</p>
          <p className="text-xs text-muted">{semester.tagline}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className={`tag ${isDone ? 'tag-success' : isActive ? 'tag-gold' : 'tag-neutral'}`}>
            {isDone ? 'Completed' : isActive ? 'In progress' : `${semester.progress}%`}
          </span>
          <ChevronDown size={17} className={`text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
        </div>
      </button>

      {open && (
        <div className="px-5 pb-5 border-t border-line pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted mb-2">Courses</p>
              <ul className="space-y-1.5">
                {semester.courses.map((c) => (
                  <li key={c} className="text-sm text-forest flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-sage shrink-0" /> {c}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted mb-2">Skills to build</p>
                <div className="flex flex-wrap gap-1.5">
                  {semester.skills.map((s) => <span key={s} className="tag tag-sage">{s}</span>)}
                </div>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-muted mb-2">Projects & certifications</p>
                <ul className="space-y-1.5">
                  {semester.projects.map((p) => (
                    <li key={p} className="text-sm text-muted flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-gold shrink-0" /> {p}
                    </li>
                  ))}
                  {semester.certifications?.map((c) => (
                    <li key={c} className="text-sm text-muted flex items-center gap-2">
                      <Clock size={12} className="text-gold shrink-0" /> {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted bg-sage-pale/60 rounded-md p-3">
            <span className="font-semibold text-sage-dark">Career relevance: </span>
            {semester.careerRelevance}
          </p>
        </div>
      )}
    </div>
  );
}