import React from 'react';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import PathProgress from '../../components/path/PathProgress';
import { ArrowRight, FlaskConical } from '../../components/ui/icons';

const steps = ['Interest', 'Idea', 'Technology', 'Research', 'Development', 'Final Project'];

export default function FYPGuidancePage() {
  return (
    <AppLayout>
      <PageHeader
        kicker="FYP Guide"
        title="Turn your interests into a project."
        subtitle="Get practical final-year project and thesis ideas with problem statements, tech stacks and a development roadmap."
        breadcrumb={[{ label: 'FYP Guide' }]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6 sm:p-8">
            <p className="kicker mb-4">From interest to idea</p>
            <h2 className="font-manrope font-bold text-2xl text-forest">A project you can defend with confidence.</h2>
            <p className="text-muted mt-3 leading-relaxed">
              Tell us your major, interests and technology preferences, and we'll suggest
              project ideas with research potential, suggested datasets and a clear roadmap.
            </p>
            <ul className="mt-6 space-y-2.5">
              {['Your major', 'Interests that excite you', 'Technology preferences', 'Difficulty and available duration'].map((q, i) => (
                <li key={q} className="flex items-center gap-3 text-sm text-forest">
                  <span className="path-node w-6 h-6 border border-line text-muted-soft text-[10px] font-bold shrink-0">{i + 1}</span>
                  {q}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Button variant="primary" size="lg" to="/fyp/questionnaire">
                Find project ideas <ArrowRight size={16} />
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
                <FlaskConical size={14} className="text-sage shrink-0" />
                Save ideas you like and compare them later.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}