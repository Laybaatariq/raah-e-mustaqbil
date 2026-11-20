import React from 'react';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import PathProgress from '../../components/path/PathProgress';
import { ArrowRight, Calendar } from '../../components/ui/icons';

const steps = ['Semester 1', 'Semester 2', 'Semester 3', '…', 'Graduation'];

export default function AcademicPlannerPage() {
  return (
    <AppLayout>
      <PageHeader
        kicker="Job Hunter"
        title="Your degree, mapped."
        subtitle="A semester-by-semester roadmap toward your career goal — courses, skills, projects and certifications."
        breadcrumb={[{ label: 'Job Hunter' }]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6 sm:p-8">
            <p className="kicker mb-4">Semester by semester</p>
            <h2 className="font-manrope font-bold text-2xl text-forest">See the whole degree before it happens.</h2>
            <p className="text-muted mt-3 leading-relaxed">
              We map your degree into semesters, each with the courses, skills and projects
              that keep you moving toward your career goal — including what each semester is
              worth to your future employer.
            </p>
            <div className="mt-8">
              <Button variant="primary" size="lg" to="/academic/setup">
                Build my roadmap <ArrowRight size={16} />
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
                <Calendar size={14} className="text-sage shrink-0" />
                Expand each semester to see its full plan.
              </p>
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}