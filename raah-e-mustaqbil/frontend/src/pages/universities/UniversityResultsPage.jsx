import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import UniversityCard from '../../components/cards/UniversityCard';
import EmptyState from '../../components/ui/EmptyState';
import { SkeletonRow } from '../../components/ui/LoadingState';
import { Select } from '../../components/ui/Input';
import { universityService } from '../../services/universityService';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../components/ui/Toast';
import { Compass, RefreshCw, Sparkles } from '../../components/ui/icons';

const cities = ['All cities', 'Islamabad', 'Lahore', 'Karachi', 'Rawalpindi'];

export default function UniversityResultsPage() {
  const location = useLocation();
  const toast = useToast();
  const { isSaved, notifySaved } = useApp();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [results, setResults] = useState([]);
  const [city, setCity] = useState('All cities');
  const [sort, setSort] = useState('match');

  const load = () => {
    setLoading(true);
    setError(false);
    universityService
      .getResults(location.state?.prefs || { field: 'Computer Science' })
      .then(({ results: r }) => {
        setResults(r);
        setLoading(false);
      })
      .catch(() => {
        setError(true);
        setLoading(false);
      });
  };

  useEffect(load, []);

  let display = results;
  if (city !== 'All cities') display = display.filter((u) => u.city === city);
  if (sort === 'match') display = [...display].sort((a, b) => b.match - a.match);
  if (sort === 'merit') display = [...display].sort((a, b) => b.previousMerit - a.previousMerit);
  if (sort === 'deadline') display = [...display].sort((a, b) => a.deadline.localeCompare(b.deadline));

  return (
    <AppLayout>
      <PageHeader
        kicker="University Match"
        title="Your University Matches"
        subtitle="Ranked by how well they fit your profile."
        breadcrumb={[{ label: 'University Match', to: '/universities' }, { label: 'Results' }]}
        actions={
          <div className="flex gap-2">
            <Button variant="secondary" size="sm" to="/universities/compare">Compare Shortlist</Button>
            <Button variant="secondary" size="sm" to="/universities/questionnaire">Adjust answers</Button>
          </div>
        }
      />

      {!loading && !error && results.length > 0 && (
        <p className="text-xs text-warning mb-4 flex items-center gap-1.5">
          <Sparkles size={13} /> Demonstration matches based on sample admission data.
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 mb-6">
        <Select label="" value={city} onChange={(e) => setCity(e.target.value)} className="!w-44">
          {cities.map((c) => <option key={c} value={c}>{c}</option>)}
        </Select>
        <Select label="" value={sort} onChange={(e) => setSort(e.target.value)} className="!w-44">
          <option value="match">Sort: Best match</option>
          <option value="merit">Sort: Previous merit</option>
          <option value="deadline">Sort: Nearest deadline</option>
        </Select>
      </div>

      {loading && <SkeletonRow count={4} />}

      {error && (
        <EmptyState
          icon={<RefreshCw size={24} />}
          title="We couldn't load your matches."
          description="Check your connection and try again."
          actionLabel="Retry"
          onAction={load}
        />
      )}

      {!loading && !error && display.length === 0 && (
        <EmptyState
          icon={<Compass size={24} />}
          title="No universities match those filters yet."
          description="Try widening your location or budget to see more options."
          actionLabel="Retry"
          onAction={load}
        />
      )}

      {!loading && !error && display.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {display.map((u) => (
            <UniversityCard
              key={u.id}
              uni={u}
              saved={isSaved('universities', u.id)}
              onSave={() => {
                notifySaved('universities', u);
                toast.success('Saved', `${u.shortName} added to your shortlist.`);
              }}
            />
          ))}
        </div>
      )}
    </AppLayout>
  );
}