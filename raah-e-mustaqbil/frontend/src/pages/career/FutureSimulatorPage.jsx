import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import { futureSimulatorService } from '../../services/futureSimulatorService';
import { CONFIG } from '../../services/config';
import { TrendingUp } from '../../components/ui/icons';

const numberClass =
  'absolute -left-6 sm:-left-8 top-0.5 w-6 h-6 rounded-full bg-[var(--primary-green,#536B5B)] text-white flex items-center justify-center text-xs font-bold';

function Chips({ items }) {
  return (
    <div className="flex flex-wrap gap-1.5 mt-1.5">
      {items.map((item) => (
        <span
          key={item}
          className="px-2.5 py-1 rounded-lg bg-[var(--soft-green,#E7EEE8)] text-[var(--primary-green,#536B5B)] text-xs font-semibold"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function PathSummary({ option, details }) {
  if (!option) return null;
  return (
    <div className="p-5 rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-line)] space-y-3 text-xs">
      <div className="flex items-center justify-between pb-2 border-b border-[var(--border-line)]">
        <h4 className="font-manrope font-bold text-sm text-[var(--text-main)]">{option.title}</h4>
        <span className="font-bold text-[var(--primary-green,#536B5B)]">{option.match}% Match</span>
      </div>
      <p className="text-[var(--text-secondary)] leading-relaxed">
        <strong>Why this fits:</strong> {option.why}
      </p>
      {details ? (
        <>
          <p className="text-[var(--text-secondary)]"><strong>Degree:</strong> {details.degree}</p>
          <p className="text-[var(--text-secondary)]"><strong>Key Skills:</strong> {details.skills.join(', ')}</p>
          <p className="text-[var(--text-secondary)]"><strong>FYP Direction:</strong> {details.fyp}</p>
          <p className="text-[var(--text-secondary)]"><strong>Potential Roles:</strong> {details.roles.join(', ')}</p>
        </>
      ) : (
        <p className="text-[var(--text-muted)]">Full details are available in live mode.</p>
      )}
    </div>
  );
}

export default function FutureSimulatorPage() {
  const [options, setOptions] = useState([]);
  const [answersSaved, setAnswersSaved] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [selectedId, setSelectedId] = useState('');
  const [compareId, setCompareId] = useState('');
  const [isComparing, setIsComparing] = useState(false);

  const [detail, setDetail] = useState(null);
  const [compareDetail, setCompareDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  // 1. Option cards
  useEffect(() => {
    futureSimulatorService
      .getOptions()
      .then((res) => {
        setOptions(res.options || []);
        setAnswersSaved(res.answersSaved !== false);
        if (res.options?.length) {
          setSelectedId(res.options[0].careerId);
          setCompareId(res.options[1]?.careerId || res.options[0].careerId);
        }
      })
      .catch((err) => setError(err?.response?.data?.error || err.message || 'Could not load the simulator.'))
      .finally(() => setLoading(false));
  }, []);

  // 2. Journey for the selected card
  useEffect(() => {
    if (!selectedId) return;
    let active = true;
    setDetailLoading(true);
    futureSimulatorService
      .getDetail(selectedId)
      .then((d) => {
        if (active) setDetail(d);
      })
      .catch((err) => {
        if (!active) return;
        setDetail(null);
        setError(err?.response?.data?.error || err.message || 'Could not load this journey.');
      })
      .finally(() => {
        if (active) setDetailLoading(false);
      });
    return () => {
      active = false;
    };
  }, [selectedId]);

  // 3. Comparison journey, only while comparing
  useEffect(() => {
    if (!isComparing || !compareId) return;
    let active = true;
    setCompareDetail(null);
    futureSimulatorService
      .getDetail(compareId)
      .then((d) => {
        if (active) setCompareDetail(d);
      })
      .catch(() => {
        if (active) setCompareDetail(null);
      });
    return () => {
      active = false;
    };
  }, [isComparing, compareId]);

  const selectedOption = options.find((o) => o.careerId === selectedId);
  const compareOption = options.find((o) => o.careerId === compareId);
  const canCompare = options.length >= 2;

  return (
    <AppLayout>
      <PageHeader
        kicker="Career Path Projection"
        title="Future Career Simulator"
        subtitle="Simulate the sequential academic milestones, skills, FYP topics, and job roles required for target careers in Pakistan."
        breadcrumb={[{ label: 'Career Discovery', to: '/career' }, { label: 'Future Simulator' }]}
        actions={
          canCompare ? (
            <Button variant="secondary" size="sm" onClick={() => setIsComparing((c) => !c)}>
              {isComparing ? 'Close Comparison' : 'Compare 2 Pathways'}
            </Button>
          ) : null
        }
      />

      {error && <p className="text-sm text-[var(--danger,#B42318)] mb-5">{error}</p>}

      {!loading && !answersSaved && (
        <div className="mb-6 p-4 rounded-xl border border-[var(--border-line)] bg-[var(--bg-surface-elevated)] text-sm flex flex-wrap items-center justify-between gap-3">
          <span className="text-[var(--text-main)]">
            Complete the career interview first, so your matches reflect your answers.
          </span>
          <Link to="/career/interview" className="text-sm font-semibold text-[var(--primary-green,#536B5B)] hover:underline">
            Start the interview
          </Link>
        </div>
      )}

      {loading && <p className="text-sm text-[var(--text-muted)] mb-6">Loading your options…</p>}

      {/* Option cards */}
      {!loading && options.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">
          {options.map((p) => {
            const isSelected = selectedId === p.careerId;
            return (
              <button
                key={p.careerId}
                type="button"
                onClick={() => setSelectedId(p.careerId)}
                className={`card p-5 text-left transition-all ${
                  isSelected
                    ? 'ring-2 ring-[var(--primary-green,#536B5B)] bg-[var(--soft-green,#E7EEE8)]/40 shadow-sm'
                    : 'hover:border-[var(--primary-green,#536B5B)]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-bold text-[var(--primary-green,#536B5B)]">{p.match}% Match</span>
                  {isSelected && (
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[var(--primary-green,#536B5B)] text-white">
                      Selected
                    </span>
                  )}
                </div>
                <h3 className="font-manrope font-bold text-base text-[var(--text-main)]">{p.title}</h3>
                <p className="text-xs text-[var(--text-secondary)] mt-1.5 line-clamp-2 leading-relaxed">{p.why}</p>
              </button>
            );
          })}
        </div>
      )}

      {/* Comparison */}
      {isComparing && canCompare && (
        <div className="card p-6 mb-7">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-[var(--border-line)]">
            <h3 className="font-manrope font-bold text-base text-[var(--text-main)]">
              Direct Pathway Comparison: {selectedOption?.title} ({selectedOption?.match}%) vs {compareOption?.title} ({compareOption?.match}%)
            </h3>
            <select
              value={compareId}
              onChange={(e) => setCompareId(e.target.value)}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-[var(--border-line)] bg-[var(--bg-surface)] text-[var(--text-main)] outline-none"
            >
              {options.map((p) => (
                <option key={p.careerId} value={p.careerId} disabled={p.careerId === selectedId}>
                  Compare with: {p.title} ({p.match}%)
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <PathSummary option={selectedOption} details={detail?.details} />
            <PathSummary option={compareOption} details={compareDetail?.details} />
          </div>
        </div>
      )}

      {/* Journey */}
      <div className="card p-6 sm:p-8">
        <div className="pb-4 mb-6 border-b border-[var(--border-line)] flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--primary-green,#536B5B)]">
              Sequential Milestone Progression
            </span>
            <h3 className="font-manrope font-extrabold text-xl text-[var(--text-main)] mt-0.5">
              Simulated Journey for {selectedOption?.title || '…'}
            </h3>
          </div>
          {selectedOption && (
            <div className="px-3 py-1.5 rounded-xl bg-[var(--soft-green,#E7EEE8)] text-[var(--primary-green,#536B5B)] text-xs font-bold flex items-center gap-1.5">
              <TrendingUp size={14} /> {selectedOption.match}% Academic Fit
            </div>
          )}
        </div>

        {detailLoading && <p className="text-sm text-[var(--text-muted)]">Loading your journey…</p>}

        {!detailLoading && !detail && CONFIG.preferMock && (
          <p className="text-sm text-[var(--text-secondary)]">
            Demo mode is on, so the full journey is not available. Set VITE_USE_MOCK=false and run the backend to see it.
          </p>
        )}

        {!detailLoading && detail && (
          <>
            <div className="mb-8 p-4 rounded-xl bg-[var(--soft-green,#E7EEE8)]/50 border border-[var(--primary-green,#536B5B)]/20 text-xs text-[var(--text-main)] leading-relaxed">
              <strong>Why this path matches you:</strong> {detail.why}
              {detail.reasons?.length > 0 && (
                <ul className="mt-2 space-y-1 list-disc pl-4">
                  {detail.reasons.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              )}
            </div>

            {detail.narrative && (
              <div className="mb-6 p-4 rounded-xl border border-[var(--border-line)] text-sm text-[var(--text-main)] leading-relaxed">
                {detail.narrative}
                {detail.aiNarrated && (
                  <span className="block mt-2 text-[10px] font-bold uppercase tracking-wider text-[var(--primary-green,#536B5B)]">
                    Personalised with AI
                  </span>
                )}
              </div>
            )}

            <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-[11px] sm:before:left-[15px] before:top-3 before:bottom-3 before:w-0.5 before:bg-[var(--primary-green,#536B5B)]/30">
              {detail.milestones.map((m, i) => (
                <div key={m.label} className="relative">
                  <span className={numberClass}>{i + 1}</span>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">{m.label}</p>
                    <h4 className="font-manrope font-bold text-sm text-[var(--text-main)] mt-0.5">{m.title}</h4>
                    {m.label === 'Core skills' ? (
                      <Chips items={m.detail.split(', ')} />
                    ) : m.label === 'Career roles' ? (
                      <Chips items={m.detail.split('→').map((s) => s.trim())} />
                    ) : (
                      <p className="text-xs text-[var(--text-secondary)] mt-1">{m.detail}</p>
                    )}
                    {m.note && (
                      <p className="text-xs text-[var(--primary-green,#536B5B)] mt-1.5 italic">{m.note}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </AppLayout>
  );
}