import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Card, { CardHeader } from '../../components/ui/Card';
import PathProgress from '../../components/path/PathProgress';
import { LoadingState } from '../../components/ui/LoadingState';
import { fypService } from '../../services/fypService';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../components/ui/Toast';
import { Bookmark, FileText, FlaskConical, Timer, Layers } from '../../components/ui/icons';

export default function FYPTopicDetailsPage() {
  const { id } = useParams();
  const toast = useToast();
  const { isSaved, notifySaved } = useApp();
  const [topic, setTopic] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fypService.getTopicById(id).then((t) => {
      if (active) { setTopic(t); setLoading(false); }
    });
    return () => { active = false; };
  }, [id]);

  if (loading) return <AppLayout><LoadingState label="Loading project idea…" /></AppLayout>;
  if (!topic) return <AppLayout><div className="text-center py-20 text-muted">Project not found.</div></AppLayout>;

  const saved = isSaved('fyp', topic.id);

  return (
    <AppLayout>
      <PageHeader
        kicker={topic.major}
        title={topic.title}
        subtitle={topic.description}
        breadcrumb={[{ label: 'FYP Guide', to: '/fyp' }, { label: topic.title }]}
        actions={
          <>
            <Button variant={saved ? 'outline-sage' : 'secondary'} size="sm" onClick={() => notifySaved('fyp', { id: topic.id, title: topic.title, major: topic.major, difficulty: topic.difficulty })}>
              <Bookmark size={15} /> {saved ? 'Saved' : 'Save Topic'}
            </Button>
            <Button variant="primary" size="sm" onClick={() => toast.success('Proposal queued', 'A proposal outline will be generated.')}>
              <FileText size={15} /> Generate Proposal
            </Button>
          </>
        }
      />

      <div className="flex flex-wrap gap-2 mb-6">
        <Badge tone="gold">Match {topic.match}%</Badge>
        <Badge tone="sage"><Layers size={12} /> {topic.difficulty}</Badge>
        <Badge tone="neutral"><Timer size={12} /> {topic.duration}</Badge>
        <Badge tone="warning">Research potential: {topic.researchPotential}</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <CardHeader title="Problem Statement" icon={<FlaskConical size={18} />} />
            <p className="text-muted leading-relaxed">{topic.problemStatement}</p>
          </Card>

          <Card className="p-6">
            <CardHeader title="Core Modules" />
            <ul className="space-y-2.5">
              {topic.modules.map((m, i) => (
                <li key={m} className="text-sm text-forest flex items-start gap-2.5">
                  <span className="path-node w-5 h-5 border border-line text-muted-soft text-[10px] font-bold shrink-0 mt-0.5">{i + 1}</span>
                  {m}
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-6">
            <CardHeader title="Development Roadmap" />
            <div className="mt-2 mb-6">
              <PathProgress steps={topic.roadmap.map((r) => r.title)} currentIndex={0} />
            </div>
            <ul className="space-y-2.5">
              {topic.roadmap.map((r, i) => (
                <li key={r.title} className="flex items-start gap-3 text-sm">
                  <span className="path-node w-6 h-6 border border-line text-muted-soft text-[10px] font-bold shrink-0">{i + 1}</span>
                  <span className="font-semibold text-forest">{r.title}</span>
                  <span className="text-muted">— {r.note}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <CardHeader title="Recommended Tech Stack" />
            <div className="flex flex-wrap gap-2">
              {topic.techStack.map((t) => <span key={t} className="tag tag-sage">{t}</span>)}
            </div>
          </Card>

          <Card className="p-6">
            <CardHeader title="Research Opportunities" />
            <p className="text-sm text-muted mb-3">Potential datasets and starting papers.</p>
            <ul className="space-y-2">
              {topic.datasets.map((d) => (
                <li key={d} className="text-sm text-forest flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-gold shrink-0" /> {d}</li>
              ))}
            </ul>
            {topic.papers.length > 0 && (
              <div className="mt-3 pt-3 border-t border-line space-y-2">
                {topic.papers.map((p) => (
                  <li key={p} className="text-sm text-sage flex items-center gap-2 list-none"><span className="w-1 h-1 rounded-full bg-sage shrink-0" /> {p}</li>
                ))}
              </div>
            )}
          </Card>

          <Card className="p-6">
            <Button variant="primary" className="w-full" onClick={() => notifySaved('fyp', { id: topic.id, title: topic.title, major: topic.major })}>
              <Bookmark size={15} /> {saved ? 'Saved' : 'Save Topic'}
            </Button>
            <Button variant="secondary" className="w-full mt-3" onClick={() => toast.info('Explore', 'Try another direction to compare ideas.')} to="/fyp/questionnaire">
              Explore Another
            </Button>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}