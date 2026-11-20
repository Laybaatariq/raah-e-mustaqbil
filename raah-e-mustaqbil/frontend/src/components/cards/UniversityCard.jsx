import React from 'react';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { MapPin, Bookmark, ArrowRight } from '../ui/icons';

export default function UniversityCard({ uni, saved, onSave }) {
  return (
    <div className="card card-hover p-5 flex flex-col h-full">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="min-w-0">
          <h3 className="font-manrope font-bold text-lg text-forest leading-snug">{uni.shortName}</h3>
          <p className="text-xs text-muted mt-0.5 flex items-center gap-1">
            <MapPin size={12} /> {uni.city}, {uni.province}
          </p>
        </div>
        <Badge tone="gold">{uni.match}% match</Badge>
      </div>

      <div className="mb-4">
        <p className="text-sm font-medium text-forest">{uni.program}</p>
        <p className="text-xs text-muted mt-0.5">{uni.type} · {uni.tier}</p>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-4 text-center">
        <div className="bg-sage-pale/60 rounded-md py-2">
          <p className="text-xs text-muted">Your agg.</p>
          <p className="text-sm font-bold text-forest">{uni.aggregate}%</p>
        </div>
        <div className="bg-sage-pale/60 rounded-md py-2">
          <p className="text-xs text-muted">Prev. merit</p>
          <p className="text-sm font-bold text-forest">{uni.previousMerit}%</p>
        </div>
        <div className="bg-sage-pale/60 rounded-md py-2">
          <p className="text-xs text-muted">Deadline</p>
          <p className="text-xs font-bold text-forest">{uni.deadline}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-auto pt-4 border-t border-line">
        <Button variant="secondary" size="sm" className="flex-1" to={`/universities/${uni.id}`}>
          View Details <ArrowRight size={14} />
        </Button>
        <Button variant={saved ? 'outline-sage' : 'ghost'} size="sm" onClick={() => onSave?.(uni)} aria-label={saved ? 'Remove from saved' : 'Save university'}>
          <Bookmark size={15} />
        </Button>
      </div>
    </div>
  );
}