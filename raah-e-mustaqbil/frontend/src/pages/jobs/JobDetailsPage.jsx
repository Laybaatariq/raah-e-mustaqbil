import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Card, { CardHeader } from '../../components/ui/Card';
import { LoadingState } from '../../components/ui/LoadingState';
import { jobService } from '../../services/jobService';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../components/ui/Toast';
import { MapPin, Bookmark, Check, ArrowRight, Info } from '../../components/ui/icons';

export default function JobDetailsPage() {
  const { id } = useParams();
  const toast = useToast();
  const { isSaved, notifySaved } = useApp();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    jobService.getJobById(id).then((j) => {
      if (active) { setJob(j); setLoading(false); }
    });
    return () => { active = false; };
  }, [id]);

  if (loading) return <AppLayout><LoadingState label="Loading listing…" /></AppLayout>;
  if (!job) return <AppLayout><div className="text-center py-20 text-muted">Listing not found.</div></AppLayout>;

  const saved = isSaved('jobs', job.id);

  return (
    <AppLayout>
      <PageHeader
        kicker={job.company}
        title={job.title}
        subtitle={<span className="flex items-center gap-1.5"><MapPin size={14} /> {job.location} · {job.type} · {job.experience} · {job.salaryRange}</span>}
        breadcrumb={[{ label: 'Jobs', to: '/jobs' }, { label: job.title }]}
        actions={
          <>
            <Button variant={saved ? 'outline-sage' : 'secondary'} size="sm" onClick={() => notifySaved('jobs', { id: job.id, title: job.title, company: job.company })}>
              <Bookmark size={15} /> {saved ? 'Saved' : 'Save'}
            </Button>
            <Button variant="primary" size="sm" to={`/jobs/${job.id}/match`}>Match Analysis <ArrowRight size={15} /></Button>
          </>
        }
      />

      <div className="flex items-start gap-2.5 bg-gold-soft/60 border border-gold/20 rounded-md p-3 mb-6 text-xs text-warning">
        <Info size={15} className="shrink-0 mt-0.5" />
        <span>Demonstration listing — not a live job opening.</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <CardHeader title="About this role" />
            <p className="text-muted leading-relaxed">{job.description}</p>
          </Card>

          <Card className="p-6">
            <CardHeader title="What you'll do" />
            <ul className="space-y-2">
              {job.responsibilities.map((r) => (
                <li key={r} className="text-sm text-forest flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-sage-pale text-sage flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5"><Check size={11} /></span>
                  {r}
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-6">
            <CardHeader title="Requirements" />
            <ul className="space-y-2">
              {job.requirements.map((r) => (
                <li key={r} className="text-sm text-forest flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-sage-pale text-sage flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5"><Check size={11} /></span>
                  {r}
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <CardHeader title="Skills" />
            <div className="flex flex-wrap gap-2">
              {job.skills.map((s) => <span key={s} className="tag tag-sage">{s}</span>)}
            </div>
          </Card>

          <Card className="p-6">
            <CardHeader title="Career path" />
            <ul className="space-y-2">
              {job.growthPath.map((g, i) => (
                <li key={g} className="text-sm text-forest flex items-center gap-2">
                  <span className="path-node w-5 h-5 border border-line text-muted-soft text-[10px] font-bold shrink-0">{i + 1}</span>
                  {g}
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-forest">Match</span>
              <Badge tone="gold">{job.match}%</Badge>
            </div>
            <Button variant="primary" className="w-full" onClick={() => toast.success('Application noted', 'This is a demo — apply once the portal connects to live listings.')}>Apply</Button>
            <Button variant="secondary" className="w-full mt-3" to={`/jobs/${job.id}/match`}>See why this fits</Button>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}