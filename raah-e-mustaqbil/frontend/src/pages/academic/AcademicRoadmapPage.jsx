import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import RoadmapCard from '../../components/cards/RoadmapCard';
import { LoadingState } from '../../components/ui/LoadingState';
import EmptyState from '../../components/ui/EmptyState';
import { academicService } from '../../services/academicService';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../components/ui/Toast';
import { RefreshCw, Download } from '../../components/ui/icons';

export default function AcademicRoadmapPage() {
  const location = useLocation();
  const toast = useToast();
  const { addReport } = useApp();
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [open, setOpen] = useState({});

  const load = () => {
    setLoading(true);
    setError(false);
    academicService
      .buildRoadmap(location.state?.prefs || { degree: 'BS Computer Science', currentSemester: 1 })
      .then((p) => {
        setPlan(p);
        setLoading(false);
      })
      .catch(() => { setError(true); setLoading(false); });
  };

  useEffect(load, []);

  useEffect(() => {
    if (plan) {
      addReport({ title: `Academic Plan — ${plan.degree}`, type: 'Academic Plan', date: new Date().toISOString(), data: plan });
    }
  }, [plan]);

  const toggle = (n) => setOpen((o) => ({ ...o, [n]: !o[n] }));

  if (loading) return <AppLayout><LoadingState label="Mapping your degree…" /></AppLayout>;

  if (error) {
    return (
      <AppLayout>
        <EmptyState icon={<RefreshCw size={24} />} title="We couldn't build your roadmap." description="Check your connection and try again." actionLabel="Retry" onAction={load} />
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <PageHeader
        kicker="Job Hunter"
        title={`Your ${plan.degree} roadmap`}
        subtitle={plan.degree ? 'A semester-by-semester plan toward your goal.' : null}
        breadcrumb={[{ label: 'Job Hunter', to: '/jobs' }, { label: 'Roadmap' }]}
        actions={
          <>
            <Button variant="secondary" size="sm" to="/academic/setup">Edit plan</Button>
            <Button variant="primary" size="sm" onClick={() => toast.info('Download', 'PDF export will be available with the backend service.')}><Download size={15} /> Export</Button>
          </>
        }
      />

      <div className="flex flex-wrap gap-2 mb-6">
        <Badge tone="sage">{plan.degree}</Badge>
        {plan.careerGoal && <Badge tone="gold">Goal: {plan.careerGoal}</Badge>}
        <Badge tone="neutral">Current: Semester {plan.currentSemester}</Badge>
        <Badge tone="neutral">{plan.totalCredits} credit hours</Badge>
      </div>

      <div className="relative max-w-3xl">
        <span className="absolute left-[17px] top-2 bottom-2 w-px bg-line hidden sm:block" aria-hidden="true" />
        <div className="space-y-3">
          {plan.semesters.map((sem) => (
            <div key={sem.number} className="sm:pl-12 relative">
              <RoadmapCard semester={sem} open={!!open[sem.number]} onToggle={() => toggle(sem.number)} />
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}