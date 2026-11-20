import React from 'react';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { ArrowRight, Bookmark, Timer, Layers } from '../ui/icons';

export default function FYPCard({ topic, saved, onSave }) {
  return (
    <div className="card card-hover p-5 flex flex-col h-full">
      <div className="flex items-start justify-between gap-3 mb-3">
        <Badge tone="sage">{topic.major}</Badge>
        <Badge tone="gold">{topic.match}% match</Badge>
      </div>
      <h3 className="font-manrope font-bold text-lg text-forest leading-snug mb-2">{topic.title}</h3>
      <p className="text-sm text-muted leading-relaxed flex-1">{topic.description}</p>

      <div className="flex flex-wrap gap-3 mt-4 text-xs text-muted">
        <span className="flex items-center gap-1.5"><Layers size={13} /> {topic.difficulty}</span>
        <span className="flex items-center gap-1.5"><Timer size={13} /> {topic.duration}</span>
      </div>

      <div className="flex flex-wrap gap-1.5 mt-3">
        {topic.techStack?.slice(0, 3).map((t) => (
          <span key={t} className="tag tag-neutral">{t}</span>
        ))}
      </div>

      <div className="flex items-center gap-2 mt-5 pt-4 border-t border-line">
        <Button variant="secondary" size="sm" className="flex-1" to={`/fyp/${topic.id}`}>
          View Details <ArrowRight size={14} />
        </Button>
        <Button variant={saved ? 'outline-sage' : 'ghost'} size="sm" onClick={() => onSave?.(topic)} aria-label={saved ? 'Remove from saved' : 'Save topic'}>
          <Bookmark size={15} />
        </Button>
      </div>
    </div>
  );
}