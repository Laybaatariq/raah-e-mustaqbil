import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import Card, { CardHeader } from '../../components/ui/Card';
import ProgressBar from '../../components/ui/ProgressBar';
import { LoadingState } from '../../components/ui/LoadingState';
import { jobService } from '../../services/jobService';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../components/ui/Toast';
import { Bookmark, ArrowRight, TrendingUp } from '../../components/ui/icons';

export default function JobMatchAnalysisPage() {
  const { id } = useParams();
  const toast = useToast();
  const { profile, isSaved, notifySaved } = useApp();
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    jobService.getMatchAnalysis(id, profile).then((a) => {
      if (active) { setAnalysis(a); setLoading(false); }
    });
    return () => { active = false; };
  }, [id]);

  if (loading) return <AppLayout><LoadingState label="Analyzing the match…" /></AppLayout>;
  if (!analysis) return <AppLayout><div className="text-center py-20 text-muted">Match analysis unavailable.</div></AppLayout>;

  const { job, match, breakdown, missingSkills, recommendedImprovements } = analysis;
  const saved = isSaved('jobs', job.id);

  return (
    <AppLayout>
      <PageHeader
        kicker="Job Match Analysis"
        title={`${job.title} at ${job.company}`}
        subtitle="How well this role fits your profile today — and how to close the gap."
        breadcrumb={[{ label: 'Jobs', to: '/jobs' }, { label: job.title, to: `/jobs/${job.id}` }, { label: 'Match' }]}
        actions={<Button variant="secondary" size="sm" to={`/jobs/${job.id}`}><ArrowRight size={15} /> View listing</Button>}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="p-6 text-center lg:col-span-1">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="font-manrope font-extrabold text-6xl text-gold">{match}%</motion.div>
          <p className="text-xs text-muted mt-1">Match</p>
          <div className="mt-4"><ProgressBar value={match} color="gold" height={8} /></div>
        </Card>
        <Card className="p-6 lg:col-span-2">
          <CardHeader title="Why this job fits" subtitle="Based on your profile" />
          <div className="space-y-4">
            {breakdown.map((b) => (
              <div key={b.key}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-semibold text-forest">{b.label}</span>
                  <span className="text-sm font-bold text-sage">{b.score}%</span>
                </div>
                <ProgressBar value={b.score} color={b.score >= 70 ? 'sage' : b.score >= 50 ? 'warning' : 'danger'} height={7} />
                <p className="text-xs text-muted mt-1">{b.detail}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card className="p-6">
          <CardHeader title="Missing skills" subtitle="What to build next" />
          {missingSkills.length === 0 ? (
            <p className="text-sm text-success">You already cover every listed skill. Strong match!</p>
          ) : (
            <ul className="space-y-2">
              {missingSkills.map((s) => (
                <li key={s} className="flex items-center gap-2.5 text-sm text-forest">
                  <span className="w-5 h-5 rounded-full bg-danger-soft text-danger flex items-center justify-center text-[10px] font-bold shrink-0">!</span>
                  {s}
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card className="p-6">
          <CardHeader title="Recommended improvements" icon={<TrendingUp size={18} />} />
          <ul className="space-y-2.5">
            {recommendedImprovements.map((r, i) => (
              <li key={r} className="text-sm text-forest flex items-start gap-2.5">
                <span className="path-node w-5 h-5 border border-line text-muted-soft text-[10px] font-bold shrink-0 mt-0.5">{i + 1}</span>
                {r}
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button variant="primary" size="md" onClick={() => toast.success('Application noted', 'This is a demo — apply once live listings are connected.')}>Apply</Button>
        <Button variant={saved ? 'outline-sage' : 'secondary'} size="md" onClick={() => notifySaved('jobs', { id: job.id, title: job.title, company: job.company })}>
          <Bookmark size={15} /> {saved ? 'Saved' : 'Save'}
        </Button>
      </div>
    </AppLayout>
  );
}