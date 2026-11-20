import React from 'react';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { FileText, Download, ArrowRight } from '../ui/icons';

const toneByType = {
  'Career Report': 'sage',
  'University Match': 'gold',
  'Academic Plan': 'success',
  'FYP Proposal': 'warning',
};

export default function ReportCard({ report }) {
  return (
    <div className="card card-hover p-5 flex items-start gap-4">
      <span className="w-11 h-11 rounded-md bg-sage-pale text-sage flex items-center justify-center shrink-0">
        <FileText size={19} />
      </span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1 flex-wrap">
          <h3 className="font-manrope font-bold text-base text-forest">{report.title}</h3>
          <Badge tone={toneByType[report.type] || 'neutral'}>{report.type}</Badge>
        </div>
        <p className="text-xs text-muted">{new Date(report.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
      </div>
      <div className="flex gap-2 shrink-0">
        <Button variant="ghost" size="sm" onClick={() => report.onView?.()}>
          <ArrowRight size={15} /> View
        </Button>
        <Button variant="ghost" size="sm" aria-label="Download report">
          <Download size={15} />
        </Button>
      </div>
    </div>
  );
}