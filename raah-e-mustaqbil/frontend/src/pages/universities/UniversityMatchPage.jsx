import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import NavIcon from '../../components/layout/NavIcon';
import { useToast } from '../../components/ui/Toast';
import { isDemoMode } from '../../services/careerService';
import * as universityService from '../../services/universityService';
import { Panel } from '../career/careerUi';
import CriteriaForm from './CriteriaForm';
import ResultsTable from './ResultsTable';
import CompareTable from './CompareTable';
import { formatCheckedDate } from './uniUi';

const EMPTY_FORM = { matricMarks: '', interMarks: '', testPercent: '', field: 'any', city: 'any', sector: 'any', maxFee: '' };
const MAX_COMPARE = 3;
const MAX_POLLS = 8;

const SORTS = [
  { id: 'gap', label: 'Merit gap (best first)', compare: (a, b) => (b.gap ?? -999) - (a.gap ?? -999) },
  { id: 'fee', label: 'Fee (lowest first)', compare: (a, b) => (a.feePerSemester ?? Infinity) - (b.feePerSemester ?? Infinity) },
  { id: 'deadline', label: 'Deadline (earliest first)', compare: (a, b) => (a.deadline ?? '').localeCompare(b.deadline ?? '') },
  { id: 'name', label: 'Name (A–Z)', compare: (a, b) => a.shortName.localeCompare(b.shortName) },
];

const cleanFee = (v) => String(v ?? '').replace(/[,\s]/g, '');

const toForm = (c) => ({
  matricMarks: String(c.matricMarks),
  interMarks: String(c.interMarks),
  testPercent: String(c.testPercent),
  field: c.field,
  city: c.city,
  sector: c.sector,
  maxFee: c.maxFee == null ? '' : String(c.maxFee),
});

const toCriteria = (f) => ({
  matricMarks: Number(f.matricMarks),
  interMarks: Number(f.interMarks),
  testPercent: Number(f.testPercent),
  field: f.field,
  city: f.city,
  sector: f.sector,
  maxFee: cleanFee(f.maxFee) === '' ? null : Number(cleanFee(f.maxFee)),
});

function validate(f) {
  const errors = {};
  const check = (key, label, max) => {
    if (f[key] === '') errors[key] = `Enter your ${label}.`;
    else if (!Number.isFinite(Number(f[key])) || Number(f[key]) < 0) errors[key] = 'Enter a number, 0 or more.';
    else if (Number(f[key]) > max) errors[key] = `This cannot be more than ${max}.`;
  };
  check('matricMarks', 'Matric marks', 1100);
  check('interMarks', 'Inter marks', 1100);
  check('testPercent', 'expected test %', 100);

  const fee = cleanFee(f.maxFee);
  if (fee !== '' && (!/^\d+(\.\d+)?$/.test(fee) || Number(fee) <= 0)) {
    errors.maxFee = 'Enter an amount above 0 (for example 180000), or leave it empty.';
  }
  return { errors, ok: Object.keys(errors).length === 0 };
}

function bannerText(meta) {
  const status = meta?.status ?? 'sample';
  const when = formatCheckedDate(meta?.lastFetchedAt);
  if (status === 'verified') return 'Merit, fees and deadlines were checked against official sources';
  if (status === 'live') return `Merit, fees and deadlines were read from university websites${when ? ` on ${when}` : ''}. Please confirm with the admissions office`;
  if (status === 'partial') return 'Some merit, fee and deadline values were read from university websites; the rest are not yet available';
  return 'Official merit, fee and deadline values have not been read yet';
}

export default function UniversityMatchPage() {
  const toast = useToast();
  const [options, setOptions] = useState({ fields: [], cities: [], sectors: [] });
  const [form, setForm] = useState(EMPTY_FORM);
  const [dirty, setDirty] = useState(false);
  const [errors, setErrors] = useState({});
  const [results, setResults] = useState(null);
  const [resultCriteria, setResultCriteria] = useState(null);
  const [meta, setMeta] = useState(null);
  const [saved, setSaved] = useState(() => new Set());
  const [selected, setSelected] = useState(() => new Set());
  const [comparing, setComparing] = useState(false);
  const [sortId, setSortId] = useState('gap');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');

  const criteriaRef = useRef(null);
  const pollsLeft = useRef(0);

  const run = useCallback(async (criteria, { silent = false } = {}) => {
    criteriaRef.current = criteria;
    if (silent) setUpdating(true);
    else {
      setSubmitting(true);
      pollsLeft.current = MAX_POLLS;
    }
    try {
      const data = await universityService.runMatch(criteria);
      setResults(data.results);
      setResultCriteria(criteria);
      setMeta(data.meta);
      setSelected((prev) => new Set([...prev].filter((id) => data.results.some((r) => r.id === id))));
      setError('');
    } catch (err) {
      setError(err.message);
      if (!silent) toast.error('Could not update results', err.message);
    } finally {
      setSubmitting(false);
      setUpdating(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    (async () => {
      try {
        if (isDemoMode()) throw new Error(universityService.DEMO_MESSAGE);
        const [opts, criteria, savedIds] = await Promise.all([
          universityService.getOptions(),
          universityService.getCriteria(),
          universityService.getSaved(),
        ]);
        setOptions(opts);
        setSaved(new Set(savedIds));
        if (criteria) {
          setForm(toForm(criteria));
          await run(criteria);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    })();
  }, [run]);

  useEffect(() => {
    if (!dirty) return undefined;
    const { ok } = validate(form);
    if (!ok) return undefined;
    const t = setTimeout(() => run(toCriteria(form), { silent: true }), 700);
    return () => clearTimeout(t);
  }, [form, dirty, run]);

  useEffect(() => {
    if (!meta?.refreshing || pollsLeft.current <= 0 || !criteriaRef.current) return undefined;
    const t = setTimeout(() => {
      pollsLeft.current -= 1;
      run(criteriaRef.current, { silent: true });
    }, 15000);
    return () => clearTimeout(t);
  }, [meta, run]);

  const onChange = (next) => {
    setForm(next);
    setDirty(true);
    if (Object.keys(errors).length) setErrors(validate(next).errors);
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const v = validate(form);
    setErrors(v.errors);
    if (v.ok) run(toCriteria(form));
  };

  const toggleSave = async (id) => {
    const was = saved.has(id);
    setSaved((prev) => {
      const next = new Set(prev);
      if (was) next.delete(id);
      else next.add(id);
      return next;
    });
    try {
      if (was) await universityService.unsaveUniversity(id);
      else await universityService.saveUniversity(id);
    } catch (err) {
      setSaved((prev) => {
        const next = new Set(prev);
        if (was) next.add(id);
        else next.delete(id);
        return next;
      });
      toast.error('Could not update saved items', err.message);
    }
  };

  const toggleSelect = (id) =>
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else if (next.size < MAX_COMPARE) next.add(id);
      return next;
    });

  useEffect(() => {
    if (selected.size < 2) setComparing(false);
  }, [selected.size]);

  const sorted = useMemo(() => {
    if (!results) return [];
    const cmp = SORTS.find((s) => s.id === sortId).compare;
    return [...results].sort(cmp);
  }, [results, sortId]);

  const compareRows = sorted.filter((r) => selected.has(r.id));
  const programParams = new URLSearchParams({
    universities: compareRows.map((university) => university.id).join(','),
    city: resultCriteria?.city ?? 'any',
    field: resultCriteria?.field ?? 'any',
    sector: resultCriteria?.sector ?? 'any',
  });
  const programsHref = `/programs?${programParams.toString()}`;
  const anySample = results?.some((r) => r.dataStatus !== 'live' && r.dataStatus !== 'verified');

  if (loading) return <p className="text-xs text-[var(--text-muted)]">Loading University Match…</p>;

  if (error && !results) {
    return (
      <div className="max-w-5xl mx-auto">
        <h1 className="text-xl font-bold text-[var(--text-main)]">University Match</h1>
        <Panel className="mt-4 p-6">
          <p className="text-sm font-semibold text-[var(--text-main)]">Results could not be loaded</p>
          <p className="mt-1.5 text-xs text-[var(--text-secondary)]">{error}</p>
          <button
            type="button"
            onClick={() => run(toCriteria(form))}
            className="mt-4 h-8 px-4 rounded-md text-xs font-semibold text-white"
            style={{ background: 'var(--primary-green)' }}
          >
            Try again
          </button>
        </Panel>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-xl font-bold text-[var(--text-main)]">University Match</h1>
      <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[var(--text-secondary)]">
        Estimate eligibility across universities from your marks, budget and preferences.{' '}
        {meta?.status === 'live' || meta?.status === 'verified'
          ? 'Aggregates use the weightings published by each university.'
          : 'Aggregates appear only for universities whose published weightings have been read.'}
      </p>
      <Panel className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 text-[11px] text-[var(--text-secondary)]">
        <NavIcon name="info" size={13} className="text-[var(--text-muted)] shrink-0" />
        {bannerText(meta)}
      </Panel>
      {meta?.refreshing && (
        <p className="mt-2 flex items-center gap-1.5 text-[11px] text-[var(--text-muted)]">
          <NavIcon name="refresh" size={11} className="animate-spin" /> Updating live data from university websites…
        </p>
      )}

      {error && results && <p className="mt-2 text-[11px] text-[#C0524A]" role="alert">{error}</p>}

      <div className="mt-6 border-t" style={{ borderColor: 'var(--border-line)' }} />

      <div className="mt-6">
        <CriteriaForm form={form} errors={errors} options={options} submitting={submitting} onChange={onChange} onSubmit={onSubmit} />
      </div>

      <div className="mt-6">
        {!results ? (
          <Panel className="p-8 text-center">
            <p className="text-sm font-semibold text-[var(--text-main)]">Enter your marks to see matches</p>
            <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
              Fill in your Matric and Inter marks and your expected entry test score. Results update as you type.
            </p>
          </Panel>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <p className="text-[11px] text-[var(--text-secondary)]">
                <span className="font-semibold text-[var(--text-main)]">{results.length}</span>{' '}
                {results.length === 1 ? 'university matches' : 'universities match'} your criteria
                {updating && <span className="ml-2 text-[var(--text-muted)]">Updating…</span>}
              </p>
              <label className="flex items-center gap-2 text-[11px] text-[var(--text-secondary)]">
                <NavIcon name="sort" size={12} />
                Sort
                <select
                  value={sortId}
                  onChange={(e) => setSortId(e.target.value)}
                  className="h-8 rounded-md border px-2 text-[11px] outline-none text-[var(--text-main)]"
                  style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-line)' }}
                >
                  {SORTS.map((s) => (
                    <option key={s.id} value={s.id}>{s.label}</option>
                  ))}
                </select>
              </label>
            </div>

            {results.length === 0 ? (
              <Panel className="p-8 text-center">
                <p className="text-sm font-semibold text-[var(--text-main)]">No universities match these filters</p>
                <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                  Try a higher maximum fee, another city, or “All fields”.
                </p>
              </Panel>
            ) : (
              <>
                <div className="mb-4 flex flex-col gap-3 rounded-lg border p-3 sm:flex-row sm:items-center sm:justify-between sm:px-4" style={{ borderColor: 'var(--border-line)', background: 'var(--bg-surface)' }}>
                  <div>
                    <p className="text-xs font-semibold text-[var(--text-main)]">
                      Compare universities <span className="ml-1 font-normal text-[var(--text-muted)]">{selected.size}/{MAX_COMPARE} selected</span>
                    </p>
                    <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                      Select at least 2 universities to compare them side by side.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {selected.size > 0 && (
                      <button
                        type="button"
                        onClick={() => { setSelected(new Set()); setComparing(false); }}
                        className="h-9 rounded-md px-3 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)]"
                      >
                        Clear selection
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setComparing((current) => !current)}
                      disabled={selected.size < 2}
                      aria-expanded={comparing}
                      aria-controls="university-comparison"
                      className="h-9 rounded-md px-3.5 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-45"
                      style={{ background: 'var(--primary-green)' }}
                    >
                      {comparing ? 'Hide comparison' : `Compare selected (${selected.size})`}
                    </button>
                  </div>
                </div>

                {comparing && compareRows.length >= 2 && (
                  <div id="university-comparison" className="mt-4">
                    <CompareTable
                      rows={compareRows}
                      programsHref={programsHref}
                      matchCriteria={resultCriteria}
                      onClear={() => { setSelected(new Set()); setComparing(false); }}
                    />
                  </div>
                )}

                <ResultsTable
                  rows={sorted}
                  saved={saved}
                  selected={selected}
                  onToggleSave={toggleSave}
                  onToggleSelect={toggleSelect}
                  maxSelected={MAX_COMPARE}
                />
              </>
            )}

            <p className="mt-4 max-w-3xl text-[10px] leading-relaxed text-[var(--text-muted)]">
              Eligibility is an estimate: aggregate = matric × weight + inter × weight + test × weight, using{' '}
              {anySample ? 'the weights read so far' : 'the published weights'} per university. A marker shows last year’s
              closing merit. Always confirm with the official admissions office.
            </p>
          </>
        )}
      </div>
    </div>
  );
}