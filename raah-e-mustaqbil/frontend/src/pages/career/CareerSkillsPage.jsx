import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/ui/PageHeader';
import ProgressBar from '../../components/ui/ProgressBar';
import { useApp } from '../../context/AppContext';
import { skillRequirements, skillRequirementMeta } from '../../data/skillRequirements';
import { skillGapService } from '../../services/skillGapService';
import { studentService } from '../../services/studentService';
import { studentAPI } from '../../services/api';
import { CONFIG } from '../../services/config';
import { TrendingUp, Check } from '../../components/ui/icons';

const sameName = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();

export default function CareerSkillsPage() {
  const { profile, reports, updateProfile } = useApp();

  const careerReport = reports.find((r) => r.type === 'Career Report');

  // No silent fallback: the target is the report's career, else the first goal, else Software Engineer.
  const targetKey = useMemo(() => {
    const fromReport = careerReport?.data?.top?.id;
    const goal = profile?.careerGoals?.[0]?.toLowerCase().replace(/\s+/g, '-');
    return fromReport || goal || 'software-engineer';
  }, [careerReport, profile]);

  const requirements = skillRequirements[targetKey];
  const meta = skillRequirementMeta[targetKey] || { title: targetKey.replace(/-/g, ' ') };
  const levels = profile?.skillLevels || [];

  const [gap, setGap] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [draft, setDraft] = useState({});
  const [saving, setSaving] = useState(false);
  const [note, setNote] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    skillGapService
      .getSkillGap(targetKey, levels)
      .then((res) => {
        if (active) setGap(res);
      })
      .catch((err) => {
        if (!active) return;
        setGap(null);
        setError(err?.response?.data?.error || err.message || 'Could not load your skill gap.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [targetKey, profile?.skillLevels]);

  useEffect(() => {
    if (!requirements) return;
    const map = {};
    requirements.forEach((r) => {
      map[r.name] = levels.find((l) => sameName(l.name, r.name))?.level ?? 0;
    });
    setDraft(map);
  }, [targetKey, profile?.skillLevels]);

  const saveLevels = async () => {
    setSaving(true);
    setNote('');
    const skillLevels = requirements.map((r) => ({ name: r.name, level: Number(draft[r.name]) || 0 }));

    try {
      if (!CONFIG.preferMock) {
        const { data } = await studentAPI.updateProfile({ skillLevels });
        updateProfile({ skillLevels: data.skillLevels || skillLevels });
      } else {
        await studentService.updateProfile({ skillLevels });
        updateProfile({ skillLevels });
      }
      setNote('Saved. Your readiness has been updated.');
    } catch (err) {
      const msg = err?.response?.data?.error || err?.message || 'Unknown error';
      console.error('[skill levels] save failed:', err);
      setNote(`Could not save: ${msg}`);
    } finally {
      setSaving(false);
    }
  };

  if (!requirements) {
    return (
      <AppLayout>
        <PageHeader
          kicker="Career Skill Gap"
          title="Skill gap not available"
          subtitle={`We do not have skill benchmarks for ${meta.title} yet.`}
          breadcrumb={[{ label: 'Career Discovery', to: '/career' }, { label: 'Skill Gap' }]}
        />
        <Link to="/career" className="text-sm font-semibold text-[var(--primary-green,#536B5B)] hover:underline">
          Back to Career Discovery
        </Link>
      </AppLayout>
    );
  }

  const developCount = gap?.developSkills?.length || 0;

  return (
    <AppLayout>
      <PageHeader
        kicker="Career Skill Gap"
        title="Career Skill Gap Analysis"
        subtitle={`Comparing your current capabilities against benchmarks for ${meta.title}.`}
        breadcrumb={[{ label: 'Career Discovery', to: '/career' }, { label: 'Skill Gap' }]}
      />

      {loading && <p className="text-sm text-[var(--text-muted)] mb-8">Loading your skill gap…</p>}

      {!loading && error && (
        <p className="text-sm text-[var(--danger,#B42318)] mb-8">{error}</p>
      )}

      {!loading && gap && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          <div className="lg:col-span-4 space-y-4">
            <div className="card p-6">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)] mb-2">
                Target Career
              </p>
              <h3 className="font-manrope font-extrabold text-xl text-[var(--text-main)]">{meta.title}</h3>
              {gap.match != null && (
                <div className="inline-flex items-center gap-1.5 mt-2 px-2.5 py-1 rounded-md bg-[var(--soft-green,#E7EEE8)] text-[var(--primary-green,#536B5B)] text-xs font-bold">
                  <TrendingUp size={13} /> {gap.match}% Profile Match
                </div>
              )}

              <div className="mt-6 pt-5 border-t border-[var(--border-line)]">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs font-semibold text-[var(--text-muted)]">Current Readiness</span>
                  <span className="text-sm font-extrabold text-[var(--primary-green,#536B5B)]">{gap.readiness}%</span>
                </div>
                <ProgressBar value={gap.readiness} color="sage" height={6} />
                <p className="text-[11px] text-[var(--text-secondary)] mt-2.5 leading-relaxed">
                  {developCount > 0
                    ? `Completing the ${developCount} skill${developCount > 1 ? 's' : ''} below will raise your readiness.`
                    : 'You have reached every benchmark. Keep your skills current.'}
                </p>
              </div>
            </div>

            <div className="card p-5">
              <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--text-muted)] mb-3">
                Action Priority
              </h4>
              <div className="space-y-2.5 text-xs">
                {gap.developSkills.slice(0, 3).map((s, idx) => (
                  <div
                    key={s.name}
                    className="flex items-center justify-between p-2 rounded-lg bg-[var(--bg-surface-elevated)] border border-[var(--border-line)]"
                  >
                    <span className="font-semibold text-[var(--text-main)] truncate mr-2">
                      {idx + 1}. {s.name.split(' ')[0]}
                    </span>
                    <Link to="/academic" className="text-[11px] font-bold text-[var(--primary-green,#536B5B)] hover:underline shrink-0">
                      Plan
                    </Link>
                  </div>
                ))}
                {developCount === 0 && <p className="text-[var(--text-secondary)]">No priority gaps right now.</p>}
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="card p-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">Strengths</p>
                  <h4 className="font-manrope font-bold text-base text-[var(--text-main)]">You already have</h4>
                </div>
                <span className="text-[11px] font-semibold px-2 py-1 rounded bg-[var(--bg-surface-elevated)] text-[var(--text-muted)]">
                  {gap.haveSkills.length} Verified Skills
                </span>
              </div>
              {gap.haveSkills.length === 0 && (
                <p className="text-sm text-[var(--text-secondary)]">
                  No skill has reached the strength level yet. Rate your skills below to see them here.
                </p>
              )}
              {gap.haveSkills.map((s) => (
                <div key={s.name} className="flex justify-between items-start gap-4 py-3 border-t border-[var(--border-line)] first:border-t-0">
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-main)] flex items-center gap-2">
                      <Check size={14} /> {s.name}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)] mt-0.5">{s.desc}</p>
                  </div>
                  <span className="text-sm font-bold text-[var(--text-main)] shrink-0">{s.level}%</span>
                </div>
              ))}
            </div>

            <div className="card p-6">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">Growth areas</p>
                  <h4 className="font-manrope font-bold text-base text-[var(--text-main)]">Develop next</h4>
                </div>
                <span className="text-[11px] font-semibold px-2 py-1 rounded bg-[var(--bg-surface-elevated)] text-[var(--text-muted)]">
                  {developCount} Skills to Learn
                </span>
              </div>
              <div className="space-y-4">
                {gap.developSkills.map((s) => (
                  <div key={s.name} className="rounded-lg border border-[var(--border-line)] p-4">
                    <div className="flex justify-between items-start gap-3">
                      <div>
                        <p className="text-sm font-semibold text-[var(--text-main)]">{s.name}</p>
                        <p className="text-xs text-[var(--text-secondary)] mt-0.5">{s.desc}</p>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[var(--bg-surface-elevated)] text-[var(--text-muted)] shrink-0">
                        GAP {s.gap}
                      </span>
                    </div>
                    <div className="flex justify-between text-[11px] text-[var(--text-muted)] mt-3 mb-1.5">
                      <span>Current: <strong>{s.level}%</strong></span>
                      <span>Target benchmark: <strong>{s.target}%</strong></span>
                    </div>
                    <ProgressBar value={(s.level / s.target) * 100} color="sage" height={5} />
                    <p className="text-[11px] text-[var(--text-secondary)] mt-3">
                      <strong>Why it matters:</strong> {s.why}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {gap.summary && (
              <div className="card p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)] mb-2">Summary</p>
                <p className="text-sm text-[var(--text-main)] leading-relaxed">{gap.summary}</p>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="card p-6" id="skill-levels">
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)] mb-1">Your skill levels</p>
        <h4 className="font-manrope font-bold text-base text-[var(--text-main)] mb-1">Rate yourself for {meta.title}</h4>
        <p className="text-xs text-[var(--text-secondary)] mb-5">
          Move each slider to your honest level from 0 to 100. Skills at 70 or above count as strengths.
        </p>

        <div className="space-y-5">
          {requirements.map((r) => (
            <div key={r.name}>
              <div className="flex justify-between text-xs mb-1.5">
                <span className="font-semibold text-[var(--text-main)]">{r.name}</span>
                <span className="text-[var(--text-muted)]">{draft[r.name] ?? 0}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={draft[r.name] ?? 0}
                onChange={(e) => setDraft((d) => ({ ...d, [r.name]: Number(e.target.value) }))}
                className="w-full accent-[var(--primary-green,#536B5B)]"
                aria-label={`Level for ${r.name}`}
              />
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4 mt-6">
          <button
            type="button"
            onClick={saveLevels}
            disabled={saving}
            className="px-4 py-2 rounded-md text-sm font-semibold bg-[var(--primary-green,#536B5B)] text-white disabled:opacity-60"
          >
            {saving ? 'Saving…' : 'Save skill levels'}
          </button>
          {note && <span className="text-xs text-[var(--text-secondary)] break-all">{note}</span>}
        </div>
      </div>
    </AppLayout>
  );
}