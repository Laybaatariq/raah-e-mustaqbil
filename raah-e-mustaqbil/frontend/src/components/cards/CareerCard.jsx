import React from 'react';
import { Link } from 'react-router-dom';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { ArrowRight, Bookmark } from '../ui/icons';

export default function CareerCard({ career, saved, onSave }) {
  return (
    <div className="card card-hover p-5 flex flex-col h-full">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <h3 className="font-manrope font-bold text-lg text-forest leading-snug">{career.title}</h3>
          <p className="text-xs text-muted mt-0.5">{career.field}</p>
        </div>
        <Badge tone="gold">{career.match}% match</Badge>
      </div>
      <p className="text-sm text-muted leading-relaxed flex-1">{career.short || career.description}</p>
      <div className="flex flex-wrap gap-1.5 mt-4">
        {career.skills?.slice(0, 3).map((s) => (
          <span key={s} className="tag tag-neutral">{s}</span>
        ))}
      </div>
      <div className="flex items-center gap-2 mt-5 pt-4 border-t border-line">
        <Button variant="secondary" size="sm" className="flex-1" to={`/career/${career.id}`}>
          View <ArrowRight size={14} />
        </Button>
        <Button variant={saved ? 'outline-sage' : 'ghost'} size="sm" onClick={() => onSave?.(career)} aria-label={saved ? 'Remove from saved' : 'Save career'}>
          <Bookmark size={15} />
        </Button>
      </div>
    </div>
  );
}