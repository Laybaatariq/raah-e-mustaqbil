import React from 'react';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import PathProgress from '../../components/path/PathProgress';
import { ArrowRight, GraduationCap } from '../../components/ui/icons';

const steps = ['Profile', 'Eligibility', 'Match', 'Application'];

const inputs = [
  'Your marks and aggregate',
  'Field of study',
  'Annual budget',
  'Preferred location',
  'Entry test score (if applicable)',
];

export default function UniversityMatchPage() {
  return (
    <AppLayout>
      <PageHeader
        kicker="University Match"
        title="Find universities that fit you."
        subtitle="Shortlist institutions by your marks, field, budget and location — with merit context and application deadlines."
        breadcrumb={[{ label: 'University Match' }]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6 sm:p-8">
            <p className="kicker mb-4">A quick questionnaire</p>
            <h2 className="font-manrope font-bold text-2xl text-forest">Built around your real numbers.</h2>
            <p className="text-muted mt-3 leading-relaxed">
              Tell us your aggregate, program interest and preferences, and we'll estimate
              how you compare — including previous merit and deadlines.
            </p>
            <ul className="mt-6 space-y-2.5">
              {inputs.map((q, i) => (
                <li key={q} className="flex items-center gap-3 text-sm text-forest">
                  <span className="path-node w-6 h-6 border border-line text-muted-soft text-[10px] font-bold shrink-0">{i + 1}</span>
                  {q}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-warning">
              Merit and deadline figures shown are demonstration data until a live admissions source is connected.
            </p>
            <div className="mt-8">
              <Button variant="primary" size="lg" to="/universities/questionnaire">
                Start matching <ArrowRight size={16} />
              </Button>
            </div>
          </Card>
        </div>

        <div>
          <Card className="p-5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-muted mb-4">Your path</p>
            <PathProgress steps={steps} currentIndex={0} />
            <div className="mt-6 pt-5 border-t border-line">
              <p className="flex items-center gap-2 text-xs text-muted">
                <GraduationCap size={14} className="text-sage shrink-0" />
                Compare your shortlist before you apply.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}