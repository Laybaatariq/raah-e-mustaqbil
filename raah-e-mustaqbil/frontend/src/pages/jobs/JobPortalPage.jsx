import React, { useEffect, useState } from 'react';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import JobCard from '../../components/cards/JobCard';
import EmptyState from '../../components/ui/EmptyState';
import { SkeletonRow } from '../../components/ui/LoadingState';
import { Input, Select } from '../../components/ui/Input';
import { jobService } from '../../services/jobService';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../components/ui/Toast';
import { Search, Briefcase, Info } from '../../components/ui/icons';

export default function JobPortalPage() {
  const toast = useToast();
  const { isSaved, notifySaved } = useApp();
  const [filters, setFilters] = useState(null);
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('');
  const [type, setType] = useState('');
  const [experience, setExperience] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    jobService.getFilters().then(setFilters);
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    jobService
      .getJobs({ query, city: city || undefined, type: type || undefined, experience: experience || undefined })
      .then(({ results: r }) => {
        if (active) { setResults(r); setLoading(false); }
      });
    return () => { active = false; };
  }, [query, city, type, experience]);

  return (
    <AppLayout>
      <PageHeader
        kicker="Job Portal"
        title="Your first opportunity could be closer than you think."
        subtitle="Search by job title or skill and see how well each role matches your profile."
        breadcrumb={[{ label: 'Jobs' }]}
      />

      <div className="flex items-start gap-2.5 bg-gold-soft/60 border border-gold/20 rounded-md p-3 mb-6 text-xs text-warning">
        <Info size={15} className="shrink-0 mt-0.5" />
        <span>These are demonstration listings for the matching experience. They are not live job openings.</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-soft" />
          <Input placeholder="Job title / skill" value={query} onChange={(e) => setQuery(e.target.value)} className="pl-9" />
        </div>
        {filters && (
          <>
            <Select value={city} onChange={(e) => setCity(e.target.value)}>
              <option value="">All cities</option>
              {filters.cities.map((c) => <option key={c} value={c}>{c}</option>)}
            </Select>
            <Select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="">All types</option>
              {filters.types.map((c) => <option key={c} value={c}>{c}</option>)}
            </Select>
            <Select value={experience} onChange={(e) => setExperience(e.target.value)}>
              <option value="">Any experience</option>
              {filters.experience.map((c) => <option key={c} value={c}>{c}</option>)}
            </Select>
          </>
        )}
      </div>

      {loading && <SkeletonRow count={3} />}

      {!loading && results.length === 0 && (
        <EmptyState icon={<Briefcase size={24} />} title="No matching listings." description="Try a different search or clear your filters." actionLabel="Clear filters" onAction={() => { setQuery(''); setCity(''); setType(''); setExperience(''); }} />
      )}

      {!loading && results.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {results.map((j) => (
            <JobCard
              key={j.id}
              job={j}
              saved={isSaved('jobs', j.id)}
              onSave={() => { notifySaved('jobs', { id: j.id, title: j.title, company: j.company }); toast.success('Saved', 'Listing added to your shortlist.'); }}
            />
          ))}
        </div>
      )}
    </AppLayout>
  );
}