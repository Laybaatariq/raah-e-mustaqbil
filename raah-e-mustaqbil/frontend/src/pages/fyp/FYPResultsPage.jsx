import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import FYPCard from '../../components/cards/FYPCard';
import EmptyState from '../../components/ui/EmptyState';
import { SkeletonRow } from '../../components/ui/LoadingState';
import { fypService } from '../../services/fypService';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../components/ui/Toast';
import { FileText, RefreshCw, Sparkles } from '../../components/ui/icons';

export default function FYPResultsPage() {
  const location = useLocation();
  const toast = useToast();
  const { isSaved, notifySaved } = useApp();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [topics, setTopics] = useState([]);

  const load = () => {
    setLoading(true);
    setError(false);
    fypService
      .generateIdeas(location.state?.prefs || {})
      .then(({ results }) => { setTopics(results); setLoading(false); })
      .catch(() => { setError(true); setLoading(false); });
  };

  useEffect(load, []);

  return (
    <AppLayout>
      <PageHeader
        kicker="FYP Guide"
        title="Project ideas for you"
        subtitle="Ranked by how well they fit your interests and preferences."
        breadcrumb={[{ label: 'FYP Guide', to: '/fyp' }, { label: 'Results' }]}
        actions={<Button variant="secondary" size="sm" to="/fyp/questionnaire">Adjust answers</Button>}
      />

      {!loading && !error && topics.length > 0 && (
        <p className="text-xs text-warning mb-4 flex items-center gap-1.5"><Sparkles size={13} /> Demonstration project ideas.</p>
      )}

      {loading && <SkeletonRow count={3} />}

      {error && (
        <EmptyState icon={<RefreshCw size={24} />} title="We couldn't load project ideas." description="Check your connection and try again." actionLabel="Retry" onAction={load} />
      )}

      {!loading && !error && topics.length === 0 && (
        <EmptyState icon={<FileText size={24} />} title="No ideas match those filters." description="Try different interests or difficulty." actionLabel="Adjust" actionTo="/fyp/questionnaire" />
      )}

      {!loading && !error && topics.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {topics.map((t) => (
            <FYPCard
              key={t.id}
              topic={t}
              saved={isSaved('fyp', t.id)}
              onSave={() => { notifySaved('fyp', { id: t.id, title: t.title, major: t.major, difficulty: t.difficulty }); toast.success('Saved', 'Topic added to your library.'); }}
            />
          ))}
        </div>
      )}

      {!loading && !error && topics.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-3">
          <Button variant="primary" size="md" onClick={() => toast.success('Proposal queued', 'A proposal outline will be generated from your saved topics.')}>
            <FileText size={15} /> Generate Proposal
          </Button>
          <Button variant="secondary" size="md" to="/fyp/questionnaire">Explore another direction</Button>
        </div>
      )}
    </AppLayout>
  );
}