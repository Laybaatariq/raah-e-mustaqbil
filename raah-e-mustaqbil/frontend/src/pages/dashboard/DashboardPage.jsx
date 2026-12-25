import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import NavIcon from '../../components/layout/NavIcon';
import * as careerService from '../../services/careerService';
import * as universityService from '../../services/universityService';
import { getSavedItems } from '../../services/savedItemsService';
import { listApplications } from '../../services/practicalService';
import { Panel } from '../career/careerUi';
import { fmtDate, daysLeft } from '../practical/practicalUi';

const toPercent = (marks) => ((Number(marks) / 1100) * 100).toFixed(1);
const ELIGIBILITY_LABEL = {
  likely: 'Likely eligible',
  borderline: 'Borderline',
  unlikely: 'Unlikely',
};

const shortDate = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
};

const Eyebrow = ({ children }) => (
  <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--text-muted)]">{children}</p>
);

const CardHeader = ({ title, hint, to, linkLabel }) => (
  <div className="flex items-start justify-between gap-3">
    <div>
      <h2 className="text-[14px] font-semibold text-[var(--text-main)]">{title}</h2>
      {hint && <p className="mt-0.5 text-[12px] text-[var(--text-muted)]">{hint}</p>}
    </div>
    {to && (
      <Link to={to} className="text-[12px] font-medium text-[var(--primary-green)] hover:underline whitespace-nowrap">
        {linkLabel}
      </Link>
    )}
  </div>
);

const Empty = ({ children }) => <p className="mt-4 text-[13px] text-[var(--text-secondary)]">{children}</p>;
const LoadError = ({ children }) => <p className="mt-4 text-[12px] text-[var(--danger)]" role="alert">{children}</p>;

const Row = ({ children, last }) => (
  <li className={`py-2.5 ${last ? '' : 'border-b'}`} style={{ borderColor: 'var(--border-line)' }}>
    {children}
  </li>
);

export default function DashboardPage() {
  const { user } = useAuth();
  const firstName = String(user?.name || 'Student').trim().split(/\s+/)[0];

  const [career, setCareer] = useState(null);
  const [universityMatch, setUniversityMatch] = useState(null);
  const [saved, setSaved] = useState([]);
  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadErrors, setLoadErrors] = useState({});
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let alive = true;
    (async () => {
      setLoading(true);
      setLoadErrors({});
      const [careerResult, universityResult, savedResult, applicationsResult] = await Promise.allSettled([
        careerService.getLatest(),
        universityService.getLatestMatch(),
        getSavedItems(),
        listApplications(),
      ]);
      if (!alive) return;
      const errors = {};

      if (careerResult.status === 'fulfilled') setCareer(careerResult.value);
      else {
        setCareer(null);
        errors.career = careerResult.reason?.message || 'Could not load your career results.';
      }

      if (universityResult.status === 'fulfilled') setUniversityMatch(universityResult.value);
      else {
        setUniversityMatch(null);
        errors.universities = universityResult.reason?.message || 'Could not load your university matches.';
      }

      if (savedResult.status === 'fulfilled') setSaved(savedResult.value);
      else {
        setSaved([]);
        errors.saved = savedResult.reason?.message || 'Could not load your saved items.';
      }

      if (applicationsResult.status === 'fulfilled') setApps(applicationsResult.value.items);
      else {
        setApps([]);
        errors.applications = applicationsResult.reason?.message || 'Could not load your admission tracker.';
      }

      setLoadErrors(errors);
      setLoading(false);
    })();
    return () => {
      alive = false;
    };
  }, [retry]);

  if (loading) return <p className="text-[13px] text-[var(--text-muted)]">Loading your dashboard…</p>;

  const recs = career?.recommendations ?? [];
  const topCareer = recs[0] ?? null;
  const otherCareers = recs.slice(1, 4);
  const matchResults = universityMatch?.results ?? [];
  const topUniversities = matchResults.slice(0, 3);
  const criteria = universityMatch?.criteria;

  const upcoming = apps
    .filter((a) => a.deadline && daysLeft(a.deadline) >= 0)
    .sort((x, y) => x.deadline.localeCompare(y.deadline));
  const nextApp = upcoming[0] ?? null;

  const shortlist = saved.filter((i) => i.type === 'university').slice(0, 4);
  const recent = saved.slice(0, 5);
  const hasLoadErrors = Object.keys(loadErrors).length > 0;

  return (
    <div className="max-w-6xl mx-auto space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-[var(--text-main)]">Welcome back, {firstName}</h1>
          <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
            Your academic and career overview, based on your own answers and saved activity.
          </p>
        </div>
        <Link
          to="/humraahi"
          className="h-9 inline-flex items-center gap-2 rounded-md border px-3.5 text-[13px] font-medium text-[var(--text-main)] hover:bg-[var(--bg-surface-elevated)]"
          style={{ borderColor: 'var(--border-line)', background: 'var(--bg-surface)' }}
        >
          <NavIcon name="message" size={14} /> Ask Humraahi
        </Link>
      </div>

      {hasLoadErrors && (
        <div className="flex flex-col gap-3 rounded-lg border p-4 sm:flex-row sm:items-center sm:justify-between" style={{ borderColor: 'var(--border-line)', background: 'var(--bg-surface)' }} role="status">
          <p className="text-[13px] text-[var(--text-secondary)]">Some of your personal results could not be loaded. Try again to refresh the dashboard.</p>
          <button
            type="button"
            onClick={() => setRetry((value) => value + 1)}
            className="h-9 shrink-0 rounded-md px-3 text-xs font-semibold text-white"
            style={{ background: 'var(--primary-green)' }}
          >
            Retry
          </button>
        </div>
      )}

      {/* Next step */}
      <div
        className="rounded-lg p-6 flex flex-col md:flex-row md:items-center justify-between gap-5"
        style={{
          background: 'color-mix(in srgb, var(--primary-green) 30%, var(--bg-surface))',
          color: 'var(--text-main)',
        }}
      >
        {nextApp ? (
          <>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--text-main)]">Your next deadline</p>
              <h2 className="mt-1.5 text-[17px] font-semibold">
                {nextApp.university} — {nextApp.programName}
              </h2>
              <p className="mt-1 text-[13px] opacity-90">
                Deadline {fmtDate(nextApp.deadline)} · Stage: {nextApp.stage.replace(/_/g, ' ')}
              </p>
            </div>
            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-3xl font-semibold tabular-nums">{daysLeft(nextApp.deadline)}</p>
                <p className="text-[12px] opacity-80">days left</p>
              </div>
              <Link
                to="/admissions"
                className="h-9 inline-flex items-center rounded-md px-3.5 text-[13px] font-medium"
                style={{ background: 'var(--bg-surface)', color: 'var(--primary-green)' }}
              >
                Open tracker
              </Link>
            </div>
          </>
        ) : loadErrors.applications || loadErrors.career ? (
          <>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--text-main)]">Dashboard update</p>
              <h2 className="mt-1.5 text-[17px] font-semibold">Some results are unavailable</h2>
              <p className="mt-1 text-[13px] opacity-90">Your saved results are still available in their modules.</p>
            </div>
            <Link
              to={loadErrors.career ? '/career' : '/admissions'}
              className="h-9 inline-flex items-center rounded-md px-3.5 text-[13px] font-medium"
              style={{ background: 'var(--bg-surface)', color: 'var(--primary-green)' }}
            >
              {loadErrors.career ? 'Open Career Discovery' : 'Open admission tracker'}
            </Link>
          </>
        ) : (
          <>
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--text-main)]">Your next step</p>
              <h2 className="mt-1.5 text-[17px] font-semibold">
                {topCareer ? 'Check your university options' : 'Discover careers that fit you'}
              </h2>
              <p className="mt-1 text-[13px] opacity-90">
                {topCareer
                  ? 'Enter your marks in University Match to see which universities fit you.'
                  : 'Start with a short career interview to get personal recommendations.'}
              </p>
            </div>
            <Link
              to={topCareer ? '/universities' : '/career'}
              className="h-9 inline-flex items-center rounded-md px-3.5 text-[13px] font-medium"
              style={{ background: 'var(--bg-surface)', color: 'var(--primary-green)' }}
            >
              {topCareer ? 'Open University Match' : 'Start career interview'}
            </Link>
          </>
        )}
      </div>

      {/* Career and academic profile */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Panel className="p-5">
          <CardHeader
            title="Career exploration"
            hint={career?.generatedAt ? 'From your last interview' : 'No interview yet'}
            to="/career"
            linkLabel="Open"
          />
          {loadErrors.career ? (
            <LoadError>{loadErrors.career}</LoadError>
          ) : topCareer ? (
            <>
              <div className="mt-4 flex items-end justify-between">
                <div>
                  <Eyebrow>Top indicative match</Eyebrow>
                  <p className="mt-0.5 text-[15px] font-semibold text-[var(--text-main)]">{topCareer.title}</p>
                  {topCareer.summary && <p className="mt-1 max-w-md text-[12px] leading-relaxed text-[var(--text-secondary)]">{topCareer.summary}</p>}
                </div>
                <p className="text-2xl font-semibold tabular-nums text-[var(--text-main)]">
                  {topCareer.score}
                  <span className="text-[12px] font-normal text-[var(--text-muted)]">/100</span>
                </p>
              </div>
              <div className="mt-3 h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--bg-surface-elevated)' }}>
                <div className="h-full rounded-full" style={{ width: `${topCareer.score}%`, background: 'var(--primary-green)' }} />
              </div>
              <ul className="mt-4">
                {otherCareers.map((c, i) => (
                  <Row key={c.careerId} last={i === otherCareers.length - 1}>
                    <div className="flex justify-between text-[13px]">
                      <span className="text-[var(--text-secondary)]">{c.title}</span>
                      <span className="tabular-nums text-[var(--text-main)]">{c.score}</span>
                    </div>
                  </Row>
                ))}
              </ul>
              <p className="mt-3 text-[11px] text-[var(--text-muted)]">
                Scores show how closely a career fits your answers, not a prediction of success.
              </p>
            </>
          ) : (
            <Empty>Complete the career interview to see your matches here.</Empty>
          )}
        </Panel>

        <Panel className="p-5">
          <CardHeader title="Academic profile" hint="From your University Match marks" to="/universities" linkLabel="Edit" />
          {loadErrors.universities ? (
            <LoadError>{loadErrors.universities}</LoadError>
          ) : criteria ? (
            <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-4 text-[13px]">
              <div>
                <dt className="text-[11px] text-[var(--text-muted)]">Matric</dt>
                <dd className="mt-0.5 font-medium tabular-nums text-[var(--text-main)]">
                  {criteria.matricMarks} / 1100 · {toPercent(criteria.matricMarks)}%
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-[var(--text-muted)]">Intermediate</dt>
                <dd className="mt-0.5 font-medium tabular-nums text-[var(--text-main)]">
                  {criteria.interMarks} / 1100 · {toPercent(criteria.interMarks)}%
                </dd>
              </div>
              <div>
                <dt className="text-[11px] text-[var(--text-muted)]">Expected entry test</dt>
                <dd className="mt-0.5 font-medium tabular-nums text-[var(--text-main)]">{criteria.testPercent}%</dd>
              </div>
              <div>
                <dt className="text-[11px] text-[var(--text-muted)]">Preferred city</dt>
                <dd className="mt-0.5 font-medium text-[var(--text-main)]">
                  {criteria.city === 'any' ? 'Any city' : criteria.city}
                </dd>
              </div>
            </dl>
          ) : (
            <Empty>Enter your marks in University Match and they will appear here.</Empty>
          )}
        </Panel>
      </div>

      {/* Latest university results */}
      <Panel className="p-5">
        <CardHeader
          title="Your university matches"
          hint={criteria ? 'Calculated from your saved marks and preferences' : 'Based on your University Match search'}
          to="/universities"
          linkLabel="All matches"
        />
        {loadErrors.universities ? (
          <LoadError>{loadErrors.universities}</LoadError>
        ) : !criteria ? (
          <Empty>
            Search with your marks in University Match to see your personal university results here.
            {' '}
            <Link to="/universities" className="font-medium text-[var(--primary-green)] hover:underline">Enter your details</Link>
          </Empty>
        ) : topUniversities.length ? (
          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
            {topUniversities.map((university) => (
              <Link
                key={university.id}
                to={`/universities/${university.id}`}
                className="rounded-lg border p-4 transition-colors hover:border-[var(--primary-green)]"
                style={{ borderColor: 'var(--border-line)', background: 'var(--bg-surface-elevated)' }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-semibold text-[var(--text-main)]">{university.shortName}</p>
                    <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">{university.city}</p>
                  </div>
                  <span className="shrink-0 rounded-full px-2 py-1 text-[10px] font-medium" style={{
                    color: university.eligibility === 'likely' ? 'var(--primary-green)' : university.eligibility === 'borderline' ? '#8A6420' : '#A5453E',
                    background: university.eligibility === 'likely' ? 'var(--soft-green)' : university.eligibility === 'borderline' ? 'rgba(185,135,59,0.14)' : 'rgba(192,82,74,0.12)',
                  }}>
                    {ELIGIBILITY_LABEL[university.eligibility] || 'Estimate'}
                  </span>
                </div>
                <div className="mt-4 flex items-end justify-between gap-2 border-t pt-3" style={{ borderColor: 'var(--border-line)' }}>
                  <div>
                    <p className="text-[10px] text-[var(--text-muted)]">Your estimated aggregate</p>
                    <p className="mt-0.5 text-lg font-semibold tabular-nums text-[var(--text-main)]">
                      {university.aggregate == null ? '—' : `${university.aggregate}%`}
                    </p>
                  </div>
                  <span className="text-[11px] text-[var(--primary-green)]">View details →</span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <Empty>No universities match your saved search criteria. Adjust them in University Match to see more results.</Empty>
        )}
      </Panel>

      {/* Deadlines, shortlist, activity */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <Panel className="p-5">
          <CardHeader title="Upcoming deadlines" hint="From your admission tracker" to="/admissions" linkLabel="All" />
          {loadErrors.applications ? (
            <LoadError>{loadErrors.applications}</LoadError>
          ) : upcoming.length ? (
            <ul className="mt-4">
              {upcoming.slice(0, 5).map((a, i, arr) => (
                <Row key={a.id} last={i === arr.length - 1}>
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[13px] font-medium text-[var(--text-main)] truncate">{a.university}</p>
                      <p className="text-[12px] text-[var(--text-secondary)] truncate">{a.programName}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="text-[12px] tabular-nums text-[var(--text-main)]">{shortDate(a.deadline)}</p>
                      <p className="text-[11px] text-[var(--text-muted)]">{daysLeft(a.deadline)} days</p>
                    </div>
                  </div>
                </Row>
              ))}
            </ul>
          ) : (
            <Empty>No deadlines yet. Add an application in the admission tracker.</Empty>
          )}
        </Panel>

        <Panel className="p-5">
          <CardHeader title="University shortlist" hint="Saved from University Match" to="/universities" linkLabel="Find more" />
          {loadErrors.saved ? (
            <LoadError>{loadErrors.saved}</LoadError>
          ) : shortlist.length ? (
            <ul className="mt-4">
              {shortlist.map((u, i, arr) => (
                <Row key={u.id} last={i === arr.length - 1}>
                  <Link to={u.path} className="text-[13px] font-medium text-[var(--text-main)] hover:underline">
                    {u.title}
                  </Link>
                  <p className="text-[12px] text-[var(--text-secondary)]">{u.subtitle}</p>
                </Row>
              ))}
            </ul>
          ) : (
            <Empty>Save universities from University Match to build your shortlist.</Empty>
          )}
        </Panel>

        <Panel className="p-5">
          <CardHeader title="Recent activity" hint="Saved items" to="/saved" linkLabel="Saved" />
          {loadErrors.saved ? (
            <LoadError>{loadErrors.saved}</LoadError>
          ) : recent.length ? (
            <ul className="mt-4">
              {recent.map((i, idx, arr) => (
                <Row key={`${i.type}-${i.id}`} last={idx === arr.length - 1}>
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[13px] text-[var(--text-main)] truncate">{i.title}</p>
                      <p className="text-[11px] text-[var(--text-muted)]">{i.subtitle}</p>
                    </div>
                    <span className="text-[11px] text-[var(--text-muted)] shrink-0">{shortDate(i.savedAt)}</span>
                  </div>
                </Row>
              ))}
            </ul>
          ) : (
            <Empty>Nothing saved yet.</Empty>
          )}
        </Panel>
      </div>
    </div>
  );
}