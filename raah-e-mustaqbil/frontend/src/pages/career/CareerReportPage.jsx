import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import ProgressBar from '../../components/ui/ProgressBar';
import Card, { CardHeader } from '../../components/ui/Card';
import PathProgress from '../../components/path/PathProgress';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../components/ui/Toast';
import { Bookmark, Download, ArrowRight, Sparkles } from '../../components/ui/icons';
import { careers } from '../../data/mockCareers';

const CountUp = ({ value }) => {
  const [n, setN] = useState(0);
  useEffect(() => {
    let start;
    const step = (t) => {
      if (!start) start = t;
      const p = Math.min((t - start) / 900, 1);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * value));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [value]);
  return <>{n}%</>;
};

export default function CareerReportPage() {
  const location = useLocation();
  const { reports, addReport, notifySaved, isSaved } = useApp();
  const toast = useToast();

  const [report, setReport] = useState(null);

  useEffect(() => {
    const fromState = location.state?.report;
    if (fromState) { setReport(fromState); return; }
    const saved = reports.find((r) => r.type === 'Career Report');
    if (saved?.data) { setReport(saved.data); return; }
    const fallback = { top: careers[0], alternatives: careers.slice(0, 4), source: 'demo' };
    setReport(fallback);
    addReport({ title: `Career Map — ${fallback.top?.title}`, type: 'Career Report', date: new Date().toISOString(), data: fallback });
  }, []);

  if (!report) {
    return <AppLayout><div className="text-center py-20 text-muted">Loading your report…</div></AppLayout>;
  }

  const top = report.top;
  const saved = isSaved('careers', top?.id);
  const save = () => notifySaved('careers', top);

  return (
    <AppLayout>
      <PageHeader
        kicker="Career Discovery"
        title="Your Career Map"
        subtitle="A direction shaped by your answers — not a generic list."
        breadcrumb={[{ label: 'Career Discovery', to: '/career' }, { label: 'Report' }]}
        actions={
          <>
            <Button variant="secondary" size="sm" to="/career">Retake</Button>
            <Button variant="primary" size="sm" onClick={save}>{saved ? 'Saved' : 'Save Career Report'}</Button>
          </>
        }
      />

      {report.source === 'demo' && (
        <p className="text-xs text-warning mb-5 flex items-center gap-1.5"><Sparkles size={13} /> Demonstration result based on sample guidance data.</p>
      )}

      <Card className="p-6 sm:p-8 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="kicker mb-2">Top career match</p>
            <h2 className="font-manrope font-extrabold text-3xl text-forest">{top?.title}</h2>
            <p className="text-muted mt-2 max-w-xl">{top?.short}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              <Badge tone="sage">{top?.field}</Badge>
              <Badge tone="gold">Demand: {top?.demand}</Badge>
              <Badge tone="neutral">{top?.salaryRange}</Badge>
            </div>
          </div>
          <div className="text-center">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="font-manrope font-extrabold text-6xl text-gold">
              <CountUp value={top?.match || 0} />
            </motion.div>
            <p className="text-xs text-muted mt-1">match</p>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card className="p-6">
          <CardHeader title="Why this fits you" subtitle="Based on your profile" />
          <div className="space-y-4">
            {[
              { label: 'Academic fit', value: top?.match + 1, detail: top?.academic },
              { label: 'Interest fit', value: top?.match - 3, detail: top?.interest },
              { label: 'Skill fit', value: top?.match - 5, detail: top?.skill },
            ].map((f) => (
              <div key={f.label}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-sm font-semibold text-forest">{f.label}</span>
                  <span className="text-sm font-bold text-sage">{Math.min(99, Math.max(55, f.value))}%</span>
                </div>
                <ProgressBar value={Math.min(99, Math.max(55, f.value))} color="sage" height={7} />
                <p className="text-xs text-muted mt-1.5">{f.detail}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <CardHeader title="Career alternatives" subtitle="Worth exploring too" />
          <div className="space-y-4">
            {report.alternatives?.map((c, i) => (
              <div key={c.id} className={`flex items-center justify-between gap-4 ${i === 0 ? '' : 'pt-4 border-t border-line'}`}>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-forest truncate">{c.title}</p>
                  <p className="text-xs text-muted">{c.field}</p>
                </div>
                <div className="w-32 shrink-0">
                  <ProgressBar value={c.match} color={i === 0 ? 'gold' : 'sage'} height={6} showLabel />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-6 sm:p-8 mb-8">
        <CardHeader title="Your recommended path" subtitle="Step by step toward this career" />
        <div className="mt-2 mb-6">
          <PathProgress
            steps={top?.pathway?.map((p) => p.title) || ['Matric', 'Subjects', 'Degree', 'Skills', 'Internship', 'Career']}
            currentIndex={0}
            size="lg"
          />
        </div>
        <ul className="space-y-2.5">
          {top?.pathway?.map((p, i) => (
            <li key={p.title} className="flex items-start gap-3 text-sm">
              <span className="path-node w-6 h-6 border border-line text-muted-soft text-[10px] font-bold shrink-0">{i + 1}</span>
              <span className="font-semibold text-forest">{p.title}</span>
              <span className="text-muted">— {p.note}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-3 mt-8 pt-5 border-t border-line">
          <Button variant="primary" size="md" onClick={save}><Bookmark size={15} /> {saved ? 'Saved' : 'Save Career Map'}</Button>
          <Button variant="secondary" size="md" to="/career/skills">Analyze Skill Gap</Button>
          <Button variant="secondary" size="md" to="/future-simulator">Simulate Futures</Button>
          <Button variant="secondary" size="md" to="/universities">Explore Universities <ArrowRight size={15} /></Button>
        </div>
      </Card>
    </AppLayout>
  );
}