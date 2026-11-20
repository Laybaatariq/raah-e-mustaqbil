import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import Badge from '../../components/ui/Badge';
import Card, { CardHeader } from '../../components/ui/Card';
import PathProgress from '../../components/path/PathProgress';
import { LoadingState } from '../../components/ui/LoadingState';
import EmptyState from '../../components/ui/EmptyState';
import { careerService } from '../../services/careerService';
import { useApp } from '../../context/AppContext';
import { Bookmark, GraduationCap, ArrowRight } from '../../components/ui/icons';

export default function CareerDetailsPage() {
  const { id } = useParams();
  const { isSaved, notifySaved } = useApp();
  const [career, setCareer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    careerService.getCareerById(id).then((c) => {
      if (active) { setCareer(c); setLoading(false); }
    });
    return () => { active = false; };
  }, [id]);

  if (loading) return <AppLayout><LoadingState label="Loading career…" /></AppLayout>;

  if (!career) {
    return (
      <AppLayout>
        <EmptyState title="Career not found" description="This career path isn't available right now." actionLabel="Back to Career Discovery" actionTo="/career" />
      </AppLayout>
    );
  }

  const saved = isSaved('careers', career.id);

  return (
    <AppLayout>
      <PageHeader
        kicker={career.field}
        title={career.title}
        subtitle={career.short}
        breadcrumb={[{ label: 'Career Discovery', to: '/career' }, { label: career.title }]}
        actions={
          <>
            <Button variant={saved ? 'outline-sage' : 'secondary'} size="sm" onClick={() => notifySaved('careers', career)}>
              <Bookmark size={15} /> {saved ? 'Saved' : 'Save'}
            </Button>
            <Button variant="primary" size="sm" to="/career/interview">Retake interview</Button>
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <CardHeader title="About this career" />
            <p className="text-muted leading-relaxed">{career.description}</p>
            <div className="flex flex-wrap gap-2 mt-4">
              <Badge tone="gold">Match {career.match}%</Badge>
              <Badge tone="sage">Demand: {career.demand}</Badge>
              <Badge tone="neutral">{career.salaryRange}</Badge>
            </div>
          </Card>

          <Card className="p-6">
            <CardHeader title="Why this fits you" />
            {[
              { label: 'Academic fit', detail: career.academic },
              { label: 'Interest fit', detail: career.interest },
              { label: 'Skill fit', detail: career.skill },
            ].map((f) => (
              <div key={f.label} className="py-2.5">
                <p className="text-sm font-semibold text-forest">{f.label}</p>
                <p className="text-sm text-muted mt-0.5">{f.detail}</p>
              </div>
            ))}
          </Card>

          <Card className="p-6">
            <CardHeader title="Your recommended path" />
            <div className="mt-2 mb-6">
              <PathProgress steps={career.pathway.map((p) => p.title)} currentIndex={0} size="lg" />
            </div>
            <ul className="space-y-2.5">
              {career.pathway.map((p, i) => (
                <li key={p.title} className="flex items-start gap-3 text-sm">
                  <span className="path-node w-6 h-6 border border-line text-muted-soft text-[10px] font-bold shrink-0">{i + 1}</span>
                  <span className="font-semibold text-forest">{p.title}</span>
                  <span className="text-muted">— {p.note}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <CardHeader title="Skills to build" />
            <div className="flex flex-wrap gap-2">
              {career.skills.map((s) => <span key={s} className="tag tag-sage">{s}</span>)}
            </div>
          </Card>
          <Card className="p-6">
            <CardHeader title="Helpful subjects" />
            <div className="flex flex-wrap gap-2">
              {career.subjects.map((s) => <span key={s} className="tag tag-neutral">{s}</span>)}
            </div>
          </Card>
          <Card className="p-6">
            <CardHeader title="Where to study" icon={<GraduationCap size={18} />} />
            <ul className="space-y-2">
              {career.universities.map((u) => (
                <li key={u} className="text-sm text-forest flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-gold shrink-0" /> {u}</li>
              ))}
            </ul>
            <Button variant="secondary" size="sm" className="mt-4 w-full" to="/universities">Match universities <ArrowRight size={14} /></Button>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}