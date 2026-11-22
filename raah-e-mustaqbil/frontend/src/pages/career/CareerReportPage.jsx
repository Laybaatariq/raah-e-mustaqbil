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
import { Bookmark, ArrowRight, Sparkles, Check } from '../../components/ui/icons';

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
  const { reports, notifySaved, isSaved, ready } = useApp();

  const [report, setReport] = useState(null);

  // Use the report from navigation, else the last saved one. Never invent a report here.
  useEffect(() => {
    if (!ready) return;
    const fromState = location.state?.report;
    if (fromState) {
      setReport(fromState);
      return;
    }
    const saved = reports.find((r) => r.type === 'Career Report');
    if (saved?.data) setReport(saved.data);
  }, [ready]);

  if (!ready) {
    return <AppLayout><div className="text-center py-20 text-muted">Loading your report…</div></AppLayout>;
  }

  if (!report) {
    return (
      <AppLayout>
        <PageHeader
          kicker="Career Discovery"
          title="No career report yet"
          subtitle="Answer five quick questions and we will build your career map."
          breadcrumb={[{ label: 'Career Discovery', to: '/career' }, { label: 'Report' }]}
        />
        <Button variant="primary" size="md" to="/career/interview">Start the interview</Button>
      </AppLayout>
    );
  }

  const top = report.top;
  const saved = isSaved('careers', top?.id);
  const save = () => notifySaved('careers', top);
  const reasons = top?.why || [];
  const roadmap = top?.roadmap || [];
  const isAi = top?.explainedBy === 'ai';

  return (
    <AppLayout>
      <PageHeader
        kicker="Career Discovery"
        title="Your Career Map"
        subtitle="A direction shaped by your answers, not a generic list."
        breadcrumb={[{ label: 'Career Discovery', to: '/career' }, { label: 'Report' }]}
        actions={
          <>
            <Button variant="secondary" size="sm" to="/career">Retake</Button>
            <Button variant="primary" size="sm" onClick={save}>{saved ? 'Saved' : 'Save Career Report'}</Button>
          </>
        }
      />

      {report.source === 'demo' && (
        <p className="text-xs text-warning mb-5 flex items-center gap-1.5">
          <Sparkles size={13} /> Demonstration result based on sample guidance data.
        </p>
      )}

      <Card className="p-6 sm:p-8 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="kicker mb-2">Top career match</p>
            <h2 className="font-manrope font-extrabold text-3xl text-forest">{top?.title}</h2>
            <p className="text-muted mt-2 max-w-xl">{top?.short}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              {top?.field && <Badge tone="sage">{top.field}</Badge>}
              {top?.demand && <Badge tone="gold">Demand: {top.demand}</Badge>}
              {top?.salaryRange && <Badge tone="neutral">{top.salaryRange}</Badge>}
            </div>
          </div>
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="font-manrope font-extrabold text-6xl text-gold"
            >
              <CountUp value={top?.match || 0} />
            </motion.div>
            <p className="text-xs text-muted mt-1">match</p>
          </div>
        </div>
        {report.understanding && (
          <p className="text-sm text-forest mt-6 pt-5 border-t border-line italic">{report.understanding}</p>
        )}
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card className="p-6">
          <div className="flex items-start justify-between gap-3">
            <CardHeader title="Why this fits you" subtitle="Based on your answers and profile" />
            <Badge tone={isAi ? 'sage' : 'neutral'}>{isAi ? 'AI explanation' : 'Rule-based'}</Badge>
          </div>
          {reasons.length > 0 ? (
            <ul className="space-y-3 mt-4">
              {reasons.map((r, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-forest">
                  <Check size={15} className="text-sage shrink-0 mt-0.5" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="space-y-3 mt-4 text-sm text-muted">
              {top?.academic && <li>Academic: {top.academic}</li>}
              {top?.interest && <li>Interests: {top.interest}</li>}
              {top?.skill && <li>Skills: {top.skill}</li>}
            </ul>
          )}
        </Card>

        <Card className="p-6">
          <CardHeader title="Career alternatives" subtitle="Worth exploring too" />
          <div className="space-y-4 mt-4">
            {report.alternatives?.map((c, i) => (
              <div
                key={c.id}
                className={`flex items-center justify-between gap-4 ${i === 0 ? '' : 'pt-4 border-t border-line'}`}
              >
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

        {roadmap.length > 0 ? (
          <ol className="space-y-2.5 mt-6">
            {roadmap.map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-sm">
                <span className="path-node w-6 h-6 border border-line text-muted-soft text-[10px] font-bold shrink-0">
                  {i + 1}
                </span>
                <span className="text-forest">{step}</span>
              </li>
            ))}
          </ol>
        ) : (
          <>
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
          </>
        )}

        <div className="flex flex-wrap gap-3 mt-8 pt-5 border-t border-line">
          <Button variant="primary" size="md" onClick={save}>
            <Bookmark size={15} /> {saved ? 'Saved' : 'Save Career Map'}
          </Button>
          <Button variant="secondary" size="md" to="/career/skills">Analyze Skill Gap</Button>
          <Button variant="secondary" size="md" to="/future-simulator">Simulate Futures</Button>
          <Button variant="secondary" size="md" to="/universities">
            Explore Universities <ArrowRight size={15} />
          </Button>
        </div>
      </Card>
    </AppLayout>
  );
}