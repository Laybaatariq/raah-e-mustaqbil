import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import NavIcon from '../../components/layout/NavIcon';
import { useToast } from '../../components/ui/Toast';
import {
  getProgramOptions,
  getSavedPrograms,
  removeSavedProgram,
  saveProgram,
  searchPrograms,
} from '../../services/programService';
import './programs.css';

const DEFAULT_FILTERS = { q: '', career: 'All careers', city: 'All cities' };

function formatCheckedAt(date) {
  if (!date) return 'Not checked yet';
  return new Date(date).toLocaleString(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export default function ProgramsPage() {
  const toast = useToast();
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [options, setOptions] = useState({ careers: [], cities: [] });
  const [results, setResults] = useState([]);
  const [savedPrograms, setSavedPrograms] = useState([]);
  const [savedOnly, setSavedOnly] = useState(false);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [checkedAt, setCheckedAt] = useState(null);
  const [cached, setCached] = useState(false);
  const [stale, setStale] = useState(false);
  const requestId = useRef(0);

  const loadResults = useCallback(async (refresh = false) => {
    const currentRequestId = ++requestId.current;
    setError('');
    if (refresh) setRefreshing(true);
    else setLoading(true);
    try {
      const response = await searchPrograms(filters, refresh);
      if (currentRequestId !== requestId.current) return;
      setResults(response.results);
      setCheckedAt(response.checkedAt);
      setCached(response.cached);
      setStale(response.stale);
      if (response.warning) toast.warning('Showing cached results', response.warning);
    } catch (err) {
      if (currentRequestId === requestId.current) setError(err.message);
    } finally {
      if (currentRequestId === requestId.current) {
        setLoading(false);
        setRefreshing(false);
      }
    }
  }, [filters, toast]);

  useEffect(() => {
    let active = true;
    Promise.all([getProgramOptions(), getSavedPrograms()])
      .then(([nextOptions, saved]) => {
        if (!active) return;
        setOptions(nextOptions);
        setSavedPrograms(saved);
      })
      .catch((err) => {
        if (active) toast.error('Could not load program tools', err.message);
      });
    return () => { active = false; };
  }, [toast]);

  useEffect(() => {
    const timer = window.setTimeout(() => loadResults(), filters.q ? 500 : 0);
    return () => window.clearTimeout(timer);
  }, [filters, loadResults]);

  const savedIds = useMemo(() => new Set(savedPrograms.map((program) => program.id)), [savedPrograms]);
  const visiblePrograms = useMemo(() => {
    if (savedOnly) return savedPrograms;
    return results;
  }, [results, savedOnly, savedPrograms]);

  const updateFilter = (event) => {
    const { name, value } = event.target;
    setFilters((current) => ({ ...current, [name]: value }));
  };

  const toggleSaved = async (program) => {
    const wasSaved = savedIds.has(program.id);
    try {
      if (wasSaved) {
        await removeSavedProgram(program.id);
        setSavedPrograms((current) => current.filter((saved) => saved.id !== program.id));
        toast.success('Removed from saved programs', program.program);
      } else {
        await saveProgram(program);
        setSavedPrograms((current) => [...current, program]);
        toast.success('Program saved', program.program);
      }
    } catch (err) {
      toast.error('Could not update saved programs', err.message);
    }
  };

  return (
    <div className="programs-page">
      <header className="programs-header">
        <div>
          <div className="programs-breadcrumb">
            <span>Discover</span><span aria-hidden="true">›</span><strong>University Programs</strong>
          </div>
          <h1>University Programs</h1>
          <p>Explore degree programs by career goal. Program details link to university sources; career directions are suggestions, not guarantees.</p>
        </div>
        <button className="programs-refresh" type="button" onClick={() => loadResults(true)} disabled={loading || refreshing}>
          <NavIcon name="refresh" size={14} />
          {refreshing ? 'Refreshing…' : 'Refresh sources'}
        </button>
      </header>

      <div className="programs-source-note" role="note">
        <NavIcon name="info" size={14} />
        <span>Results are searched with Tavily and cached for 24 hours. Only search results from the listed universities’ official domains are shown.</span>
      </div>

      <div className="programs-legend" aria-label="Program data labels">
        <span className="programs-badge programs-badge-source"><NavIcon name="check" size={11} /> Official source</span>
        <span className="programs-badge programs-badge-estimate">Career match: estimated</span>
        {cached && <span className={`programs-badge ${stale ? 'programs-badge-stale' : 'programs-badge-cache'}`}>{stale ? 'Cached · refresh failed' : 'Cached result'}</span>}
      </div>

      <section className="programs-filters" aria-label="Search programs">
        <label className="programs-search">
          <NavIcon name="search" size={15} />
          <input
            type="search"
            name="q"
            value={filters.q}
            onChange={updateFilter}
            placeholder="Search programme or university"
            aria-label="Search programme or university"
          />
        </label>
        <label className="programs-select">
          <span className="sr-only">Career goal</span>
          <select name="career" value={filters.career} onChange={updateFilter}>
            <option>All careers</option>
            {options.careers.map((career) => <option key={career}>{career}</option>)}
          </select>
        </label>
        <label className="programs-select">
          <span className="sr-only">City</span>
          <select name="city" value={filters.city} onChange={updateFilter}>
            <option>All cities</option>
            {options.cities.map((city) => <option key={city}>{city}</option>)}
          </select>
        </label>
      </section>

      <div className="programs-results-heading">
        <p>{loading ? 'Searching official university pages…' : `${visiblePrograms.length} ${visiblePrograms.length === 1 ? 'program' : 'programs'}${savedOnly ? ' saved' : ' found'}`}</p>
        <button type="button" className={`programs-saved-toggle ${savedOnly ? 'is-active' : ''}`} onClick={() => setSavedOnly((current) => !current)}>
          <NavIcon name="bookmark" size={13} />
          {savedOnly ? 'All results' : `Saved (${savedPrograms.length})`}
        </button>
      </div>

      {stale && <p className="programs-stale-banner" role="status">Search service could not refresh. These results are cached and may be out of date; use the source links to confirm current details.</p>}

      {error && (
        <div className="programs-error" role="alert">
          <div><strong>Could not search university programs.</strong><p>{error}</p></div>
          <button type="button" onClick={() => loadResults(true)} disabled={refreshing}>Try again</button>
        </div>
      )}

      {!loading && !error && visiblePrograms.length > 0 && (
        <section className="programs-grid" aria-label="University programs">
          {visiblePrograms.map((program) => (
            <article className="program-card" key={program.id}>
              <div className="program-card-top">
                <div>
                  <p className="program-university">{program.university}{program.campus ? ` · ${program.campus}` : ' · Campus not confirmed'}</p>
                  <h2>{program.program}</h2>
                </div>
                <span className="programs-badge programs-badge-source"><NavIcon name="check" size={11} /> Official source</span>
              </div>

              <div className="program-meta">
                {program.degree && <span>{program.degree}</span>}
                {program.duration && <span>{program.duration}</span>}
              </div>

              {program.description && <p className="program-description">{program.description}</p>}

              {program.careers.length > 0 && (
                <div className="program-careers">
                  <span className="program-careers-label">Suggested career paths · estimated</span>
                  <div>{program.careers.map((career) => <span className="program-career-chip" key={career}>Leads to: {career}</span>)}</div>
                </div>
              )}

              <div className="program-card-footer">
                <span className="program-checked">Source checked: {formatCheckedAt(program.checkedAt || checkedAt)}</span>
                <div className="program-actions">
                  <button
                    className={`program-bookmark ${savedIds.has(program.id) ? 'is-saved' : ''}`}
                    type="button"
                    aria-label={`${savedIds.has(program.id) ? 'Remove' : 'Save'} ${program.program}`}
                    onClick={() => toggleSaved(program)}
                  >
                    <NavIcon name="bookmark" size={15} />
                  </button>
                  <a className="program-source-link" href={program.sourceUrl} target="_blank" rel="noreferrer">
                    Official source page <NavIcon name="arrowRight" size={12} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      {!loading && !error && visiblePrograms.length === 0 && (
        <div className="programs-empty">
          <span className="programs-empty-icon"><NavIcon name={savedOnly ? 'bookmark' : 'search'} size={19} /></span>
          <h2>{savedOnly ? 'No saved programs yet' : 'No official program pages found'}</h2>
          <p>{savedOnly
            ? 'Save a program from the results to keep it here.'
            : 'Try a broader search or another city. We only show search results from the listed universities’ official domains.'}</p>
          {savedOnly && <button type="button" onClick={() => setSavedOnly(false)}>Browse programs</button>}
        </div>
      )}
    </div>
  );
}
