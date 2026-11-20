import React from 'react';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { MapPin, Bookmark, ArrowRight } from '../ui/icons';

export default function JobCard({ job, saved, onSave }) {
  return (
    <div className="card card-hover p-5 flex flex-col h-full">
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="min-w-0">
          <h3 className="font-manrope font-bold text-lg text-forest leading-snug">{job.title}</h3>
          <p className="text-sm text-muted mt-0.5">{job.company}</p>
        </div>
        <Badge tone="gold">{job.match}% match</Badge>
      </div>

      <p className="text-xs text-muted flex items-center gap-1 mb-3">
        <MapPin size={12} /> {job.location} · {job.type} · {job.experience}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {job.skills.slice(0, 4).map((s) => (
          <span key={s} className="tag tag-neutral">{s}</span>
        ))}
      </div>

      <div className="flex items-center gap-2 mt-auto pt-4 border-t border-line">
        <Button variant="secondary" size="sm" className="flex-1" to={`/jobs/${job.id}`}>
          View Details <ArrowRight size={14} />
        </Button>
        <Button variant={saved ? 'outline-sage' : 'ghost'} size="sm" onClick={() => onSave?.(job)} aria-label={saved ? 'Remove from saved' : 'Save job'}>
          <Bookmark size={15} />
        </Button>
      </div>
    </div>
  );
}