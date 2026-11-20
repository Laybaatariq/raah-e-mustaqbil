import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import { useApp } from '../../context/AppContext';
import { GraduationCap, Check, X, Star, ArrowRight, MapPin, Calendar, TrendingUp } from '../../components/ui/icons';

const defaultDemoUnis = [
  {
    id: 'fast-isb',
    name: 'FAST National University of Computer and Emerging Sciences',
    shortName: 'FAST NUCES (ISB)',
    city: 'Islamabad',
    match: 94,
    program: 'BS Computer Science',
    merit: '82.1%',
    userAggregate: '85.4%',
    eligibility: 'Eligible (Strong)',
    deadline: '30 Jun 2026',
    cost: 'PKR 175,000 / semester',
    careerAlignment: 'Direct pipeline to top Pakistani software houses & startups',
    highlights: ['Top CS reputation', 'Extensive alumni network in Islamabad & Lahore', 'Strong industry placement']
  },
  {
    id: 'nust-seecs',
    name: 'National University of Sciences & Technology',
    shortName: 'NUST (SEECS)',
    city: 'Islamabad',
    match: 91,
    program: 'BS Software Engineering',
    merit: '84.8%',
    userAggregate: '85.4%',
    eligibility: 'Eligible (Competitive)',
    deadline: '15 Jul 2026',
    cost: 'PKR 190,000 / semester',
    careerAlignment: 'Excellent global & domestic engineering prospects',
    highlights: ['#1 Engineering in Pakistan', 'NET Entry Test required', 'Modern research labs']
  },
  {
    id: 'giki-sw',
    name: 'Ghulam Ishaq Khan Institute of Engineering Sciences & Technology',
    shortName: 'GIKI (Topi)',
    city: 'Topi, KPK',
    match: 86,
    program: 'BS Computer Science',
    merit: '79.5%',
    userAggregate: '85.4%',
    eligibility: 'Eligible (High)',
    deadline: '20 Jul 2026',
    cost: 'PKR 420,000 / semester (Residential)',
    careerAlignment: 'Premium engineering and international placement record',
    highlights: ['Residential campus', 'Intensive practical engineering curriculum', 'Active student societies']
  },
  {
    id: 'pucit-lhr',
    name: 'Punjab University College of Information Technology',
    shortName: 'PUCIT (Lahore)',
    city: 'Lahore',
    match: 89,
    program: 'BS Software Engineering',
    merit: '83.2%',
    userAggregate: '85.4%',
    eligibility: 'Eligible (Strong)',
    deadline: '10 Aug 2026',
    cost: 'PKR 45,000 / semester (Public)',
    careerAlignment: 'High local industry recruitment across Lahore tech hub',
    highlights: ['Highly affordable public tuition', 'Oldest IT institution in Punjab', 'Established evening & morning shifts']
  }
];

export default function UniversityComparePage() {
  const { saved } = useApp();
  
  const savedUnis = useMemo(() => {
    const list = saved.universities || [];
    if (list.length >= 2) return list;
    return defaultDemoUnis;
  }, [saved]);

  const [selectedIds, setSelectedIds] = useState(['fast-isb', 'nust-seecs']);

  const handleToggle = (id) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((x) => x !== id);
      }
      if (prev.length >= 3) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const selectedUnis = useMemo(() => {
    return savedUnis.filter((u) => selectedIds.includes(u.id));
  }, [savedUnis, selectedIds]);

  const bestFit = useMemo(() => {
    if (selectedUnis.length === 0) return null;
    return [...selectedUnis].sort((a, b) => (b.match || 0) - (a.match || 0))[0];
  }, [selectedUnis]);

  return (
    <AppLayout>
      <PageHeader
        kicker="Admissions & Eligibility"
        title="University Comparison Matrix"
        subtitle="Compare academic programs, merit cutoffs, tuition fees, and admission deadlines side-by-side."
        breadcrumb={[{ label: 'University Match', to: '/universities' }, { label: 'Compare' }]}
        actions={
          <Button variant="secondary" size="sm" to="/universities">
            Explore All Universities
          </Button>
        }
      />

      {/* ── Selection Bar ── */}
      <div className="card p-5 mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">
            Select up to 3 universities to compare
          </p>
          <span className="text-xs text-[var(--text-muted)]">
            {selectedIds.length} of 3 selected
          </span>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {savedUnis.map((uni) => {
            const isSelected = selectedIds.includes(uni.id);
            return (
              <button
                key={uni.id}
                type="button"
                onClick={() => handleToggle(uni.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                  isSelected
                    ? 'bg-[var(--primary-green,#536B5B)] text-white border-[var(--primary-green,#536B5B)] shadow-sm'
                    : 'bg-[var(--bg-surface)] text-[var(--text-main)] border-[var(--border-line)] hover:border-[var(--primary-green,#536B5B)]'
                }`}
              >
                {isSelected ? '✓ ' : '+ '}{uni.shortName || uni.name}
              </button>
            );
          })}
        </div>
      </div>

      {selectedUnis.length < 2 ? (
        <div className="card p-8 text-center text-[var(--text-muted)]">
          <p className="text-sm font-medium">Please select at least 2 universities above to view the comparison table.</p>
        </div>
      ) : (
        <div className="space-y-6">

          {/* ── Best Fit Highlight Banner ── */}
          {bestFit && (
            <div className="p-5 rounded-2xl bg-[var(--soft-green,#E7EEE8)] border border-[var(--primary-green,#536B5B)]/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <span className="w-9 h-9 rounded-xl bg-[var(--primary-green,#536B5B)] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Star size={16} />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded"
                      style={{ background: 'var(--gold-soft)', color: 'var(--gold)' }}
                    >
                      Best Fit Option
                    </span>
                  </div>
                  <h3 className="font-manrope font-bold text-base text-[var(--text-main)] mt-1">
                    {bestFit.name} ({bestFit.shortName})
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5 leading-relaxed max-w-2xl">
                    Based on your profile aggregate ({bestFit.userAggregate || '85.4%'}) and target career goals, this program offers the highest merit confidence.
                  </p>
                </div>
              </div>

              <div className="shrink-0 text-left sm:text-right">
                <span className="font-manrope font-extrabold text-2xl sm:text-3xl text-[var(--primary-green,#536B5B)] leading-none">
                  {bestFit.match}%
                </span>
                <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)] mt-0.5">
                  Match Score
                </p>
              </div>
            </div>
          )}

          {/* ── University Header Cards ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {selectedUnis.map((uni) => {
              const isTop = uni.id === bestFit?.id;
              return (
                <div
                  key={uni.id}
                  className={`card p-5 relative flex flex-col justify-between ${
                    isTop ? 'ring-2 ring-[var(--primary-green,#536B5B)]/40' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-xs font-bold text-[var(--primary-green,#536B5B)]">
                        {uni.city}
                      </span>
                      <span className="font-manrope font-extrabold text-lg text-[var(--text-main)]">
                        {uni.match}%
                      </span>
                    </div>

                    <h4 className="font-manrope font-bold text-sm sm:text-base text-[var(--text-main)] leading-snug">
                      {uni.shortName || uni.name}
                    </h4>
                    <p className="text-xs text-[var(--text-secondary)] mt-1 font-medium">
                      {uni.program || 'BS Computer Science'}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[var(--border-line)] flex items-center justify-between text-xs">
                    <span className="text-[var(--text-muted)]">Tuition: {uni.cost?.split('/')[0] || 'PKR 175,000'}</span>
                    <button
                      type="button"
                      onClick={() => handleToggle(uni.id)}
                      className="text-xs text-red-500 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ── Detailed Comparison Matrix Table ── */}
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-[var(--border-line)] bg-[var(--bg-surface-elevated)]">
                    <th className="p-4 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] w-1/4">
                      Comparison Criteria
                    </th>
                    {selectedUnis.map((uni) => (
                      <th key={uni.id} className="p-4 text-sm font-bold text-[var(--text-main)]">
                        {uni.shortName}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-line)] text-xs text-[var(--text-main)]">
                  
                  {/* Program */}
                  <tr>
                    <td className="p-4 font-semibold text-[var(--text-secondary)]">Program & Degree</td>
                    {selectedUnis.map((uni) => (
                      <td key={uni.id} className="p-4 font-medium">{uni.program || 'BS Computer Science'}</td>
                    ))}
                  </tr>

                  {/* Location */}
                  <tr>
                    <td className="p-4 font-semibold text-[var(--text-secondary)]">Location / Campus</td>
                    {selectedUnis.map((uni) => (
                      <td key={uni.id} className="p-4">{uni.city}</td>
                    ))}
                  </tr>

                  {/* Merit Cutoff */}
                  <tr>
                    <td className="p-4 font-semibold text-[var(--text-secondary)]">Estimated Closing Merit</td>
                    {selectedUnis.map((uni) => (
                      <td key={uni.id} className="p-4 font-bold text-[var(--primary-green,#536B5B)]">{uni.merit || '82.1%'}</td>
                    ))}
                  </tr>

                  {/* Your Aggregate */}
                  <tr>
                    <td className="p-4 font-semibold text-[var(--text-secondary)]">Your Aggregate</td>
                    {selectedUnis.map((uni) => (
                      <td key={uni.id} className="p-4 font-bold">{uni.userAggregate || '85.4%'}</td>
                    ))}
                  </tr>

                  {/* Eligibility */}
                  <tr>
                    <td className="p-4 font-semibold text-[var(--text-secondary)]">Eligibility Status</td>
                    {selectedUnis.map((uni) => (
                      <td key={uni.id} className="p-4 font-semibold text-[var(--primary-green,#536B5B)]">
                        ✓ {uni.eligibility || 'Eligible'}
                      </td>
                    ))}
                  </tr>

                  {/* Application Deadline */}
                  <tr>
                    <td className="p-4 font-semibold text-[var(--text-secondary)]">Application Deadline</td>
                    {selectedUnis.map((uni) => (
                      <td key={uni.id} className="p-4">{uni.deadline || '30 Jun 2026'}</td>
                    ))}
                  </tr>

                  {/* Estimated Cost */}
                  <tr>
                    <td className="p-4 font-semibold text-[var(--text-secondary)]">Estimated Cost / Fees</td>
                    {selectedUnis.map((uni) => (
                      <td key={uni.id} className="p-4">{uni.cost || 'PKR 175,000 / semester'}</td>
                    ))}
                  </tr>

                  {/* Career Alignment */}
                  <tr>
                    <td className="p-4 font-semibold text-[var(--text-secondary)]">Career Alignment</td>
                    {selectedUnis.map((uni) => (
                      <td key={uni.id} className="p-4 text-[var(--text-secondary)] leading-relaxed">
                        {uni.careerAlignment || 'Strong software house placement'}
                      </td>
                    ))}
                  </tr>

                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}
    </AppLayout>
  );
}
