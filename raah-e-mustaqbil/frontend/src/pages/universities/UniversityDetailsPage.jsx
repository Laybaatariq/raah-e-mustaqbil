import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Tabs from '../../components/ui/Tabs';
import ProgressBar from '../../components/ui/ProgressBar';
import Timeline from '../../components/ui/Timeline';
import { LoadingState } from '../../components/ui/LoadingState';
import { universityService } from '../../services/universityService';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../components/ui/Toast';
import { Bookmark, MapPin, Calendar, ExternalLink } from '../../components/ui/icons';

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'programs', label: 'Programs' },
  { id: 'merit', label: 'Merit' },
  { id: 'admissions', label: 'Admissions' },
  { id: 'deadlines', label: 'Deadlines' },
  { id: 'requirements', label: 'Requirements' },
];

export default function UniversityDetailsPage() {
  const { id } = useParams();
  const toast = useToast();
  const { isSaved, notifySaved } = useApp();
  const [uni, setUni] = useState(null);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('overview');

  useEffect(() => {
    let active = true;
    universityService.getUniversityById(id).then((u) => {
      if (active) { setUni(u); setLoading(false); }
    });
    return () => { active = false; };
  }, [id]);

  if (loading) return <AppLayout><LoadingState label="Loading university…" /></AppLayout>;
  if (!uni) return <AppLayout><div className="text-center py-20 text-muted">University not found.</div></AppLayout>;

  const saved = isSaved('universities', uni.id);
  const diff = (uni.aggregate - uni.previousMerit).toFixed(1);

  return (
    <AppLayout>
      <PageHeader
        kicker={`${uni.city}, ${uni.province}`}
        title={uni.name}
        subtitle={<span className="flex items-center gap-1.5"><MapPin size={14} /> {uni.shortName} · {uni.type} · {uni.tier}</span>}
        breadcrumb={[{ label: 'University Match', to: '/universities' }, { label: uni.shortName }]}
        actions={
          <>
            <Button variant={saved ? 'outline-sage' : 'secondary'} size="sm" onClick={() => notifySaved('universities', uni)}>
              <Bookmark size={15} /> {saved ? 'Saved' : 'Save'}
            </Button>
            <Button variant="primary" size="sm" to="/universities/results">Back to matches</Button>
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <Card className="p-6 text-center lg:col-span-1">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="font-manrope font-extrabold text-6xl text-gold">{uni.match}%</motion.div>
          <p className="text-xs text-muted mt-1">Your Match</p>
          <div className="mt-4"><ProgressBar value={uni.match} color="gold" height={8} /></div>
        </Card>
        <Card className="p-6 lg:col-span-2">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div><p className="text-xs text-muted mb-1">Your aggregate</p><p className="font-manrope font-bold text-2xl text-forest">{uni.aggregate}%</p></div>
            <div><p className="text-xs text-muted mb-1">Previous merit</p><p className="font-manrope font-bold text-2xl text-forest">{uni.previousMerit}%</p></div>
            <div><p className="text-xs text-muted mb-1">Difference</p><p className={`font-manrope font-bold text-2xl ${diff >= 0 ? 'text-success' : 'text-danger'}`}>{diff >= 0 ? '+' : ''}{diff}%</p></div>
          </div>
          <p className="text-xs text-muted mt-4 text-center">
            You are {diff >= 0 ? 'above' : 'slightly below'} the previous closing merit.{' '}
            {diff >= 0 ? 'This is a realistic target.' : 'Consider it a reach with a backup choice.'}
          </p>
        </Card>
      </div>

      <Card className="p-6">
        <Tabs items={tabs} active={tab} onChange={setTab} className="mb-6" />

        {tab === 'overview' && (
          <div className="space-y-4">
            <p className="text-muted leading-relaxed">{uni.blurb}</p>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-muted mb-2">Highlights</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {uni.highlights.map((h) => (
                  <li key={h} className="text-sm text-forest flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-gold shrink-0" /> {h}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {tab === 'programs' && (
          <ul className="space-y-2">
            {uni.programs.map((p) => (
              <li key={p} className="text-sm text-forest flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-sage-pale text-sage flex items-center justify-center text-[10px] font-bold">✓</span> {p}</li>
            ))}
          </ul>
        )}

        {tab === 'merit' && (
          <div className="max-w-md space-y-4">
            <div className="flex items-center justify-between text-sm"><span className="text-muted">Your aggregate</span><span className="font-bold text-forest">{uni.aggregate}%</span></div>
            <ProgressBar value={uni.aggregate} color="sage" height={8} />
            <div className="flex items-center justify-between text-sm"><span className="text-muted">Previous merit</span><span className="font-bold text-forest">{uni.previousMerit}%</span></div>
            <ProgressBar value={uni.previousMerit} color="gold" height={8} />
            <p className="text-xs text-muted">Merit figures are demonstration data.</p>
          </div>
        )}

        {tab === 'admissions' && (
          <div className="max-w-md">
            <p className="text-xs font-bold uppercase tracking-wider text-muted mb-4">Admission timeline</p>
            <Timeline items={uni.admissionTimeline} />
          </div>
        )}

        {tab === 'deadlines' && (
          <div className="flex items-center gap-3 text-sm">
            <Calendar size={16} className="text-sage" />
            <span className="text-muted">Application deadline:</span>
            <span className="font-bold text-forest">{uni.deadline}</span>
          </div>
        )}

        {tab === 'requirements' && (
          <ul className="space-y-2">
            {uni.requirements.map((r) => (
              <li key={r} className="text-sm text-forest flex items-center gap-2"><span className="w-5 h-5 rounded-full bg-sage-pale text-sage flex items-center justify-center text-[10px] font-bold">✓</span> {r}</li>
            ))}
          </ul>
        )}
      </Card>

      <div className="mt-6 flex flex-wrap gap-3">
        <Button variant="primary" size="md"><ExternalLink size={15} /> Apply / Visit</Button>
        <Button variant="secondary" size="md" onClick={() => toast.info('Saved', 'We\u2019ll notify you before the deadline.')}><Calendar size={15} /> Set deadline reminder</Button>
      </div>
    </AppLayout>
  );
}