import React, { useCallback, useEffect, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { getPrograms, getProgramOptions } from '../../services/programService';
import { saveResource } from '../../services/savedItemsService';
import { getLatest } from '../../services/careerService';
import NavIcon from '../../components/layout/NavIcon';
import { useToast } from '../../components/ui/Toast';
import './programs.css';

const STATUS = {
  verified: { label: 'Verified', note: 'Checked by our team.' },
  estimated: { label: 'Estimated', note: 'Career link estimated from the programme name. Not yet checked.' },
  unverified: { label: 'Unverified', note: 'Found on the university website. Not yet reviewed.' },
};

function StatusChip({ status }) {
  const s = STATUS[status] ?? STATUS.unverified;
  const className =
    status === 'verified' || status === 'estimated'
      ? status === 'verified'
        ? 'programs-badge programs-badge-source'
        : 'programs-badge programs-badge-estimate'
      : 'programs-badge programs-badge-cache';
  return (
    <span title={s.note} className={className}>
      {s.label}
    </span>
  );
}

function ProgramCard({ p, saved, onSave }) {
  return (
    <article className="program-card">
      <div className="program-card-top">
        <div>
          <p className="program-university">{p.university} · {p.city}</p>
          <h2>{p.name}</h2>
        </div>
        <StatusChip status={p.status} />
      </div>

      <div className="program-meta">
        {p.degree && <span>{p.degree}</span>}
        {p.sector && <span>{p.sector}</span>}
      </div>

      {p.careers.length > 0 && (
        <div className="program-careers">
          <span className="program-careers-label">Possible career paths</span>
          <div>
            {p.careers.map((career) => (
              <span key={career.id} className="program-career-chip">{career.title}</span>
            ))}
          </div>
        </div>
      )}

      <div className="program-card-footer">
        <span className="program-checked">
          {p.lastChecked ? `Read from website: ${new Date(p.lastChecked).toLocaleDateString('en-GB')}` : 'Read from university website'}
        </span>
        <div className="program-actions">
          <button
            type="button"
            className={`program-bookmark${saved ? ' is-saved' : ''}`}
            onClick={() => onSave(p)}
            disabled={saved}
            title={saved ? 'Saved' : 'Save programme'}
            aria-label={saved ? 'Saved' : 'Save programme'}
          >
            <NavIcon name="bookmark" size={14} />
          </button>
          <a
            href={p.sourceUrl || p.website}
            target="_blank"
            rel="noopener noreferrer"
            className="program-source-link"
          >
            Program information <NavIcon name="external" size={11} />
          </a>
          {p.website && (
            <a
              href={p.website}
              target="_blank"
              rel="noopener noreferrer"
              className="program-source-link"
            >
              University website <NavIcon name="external" size={11} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProgramsPage() {
  const toast = useToast();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [options, setOptions] = useState({ careers: [], cities: [], fields: [], sectors: [], universities: [] });
  const [careerMatches, setCareerMatches] = useState([]);
  const [careerError, setCareerError] = useState('');
  const [filters, setFilters] = useState(() => ({
    q: '',
    career: 'any',
    city: searchParams.get('city') || 'any',
    field: searchParams.get('field') || 'any',
    sector: searchParams.get('sector') || 'any',
    universities: searchParams.get('universities') || '',
  }));
  const [data, setData] = useState({ total: 0, count: 0, items: [] });
  const [savedIds, setSavedIds] = useState(new Set());
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [savedOnly, setSavedOnly] = useState(false);

  useEffect(() => {
    getProgramOptions().then(setOptions).catch((e) => setError(e.message));
  }, []);

  useEffect(() => {
    let active = true;
    getLatest()
      .then((result) => {
        if (active) setCareerMatches(result?.recommendations ?? []);
      })
      .catch((e) => {
        if (active) setCareerError(e.message);
      });
    return () => { active = false; };
  }, []);

  const loadPrograms = useCallback(async (nextFilters = filters) => {
    setLoading(true);
    try {
      const d = await getPrograms(nextFilters);
      setData(d);
      setError('');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const t = setTimeout(() => loadPrograms(filters), 300);
    return () => clearTimeout(t);
  }, [filters, loadPrograms]);

  const onSave = async (p) => {
    try {
      await saveResource({ title: p.name, url: p.website, source: p.university, note: `${p.degree ?? ''} programme at ${p.university}` });
      setSavedIds((s) => new Set(s).add(p.id));
      toast.success('Programme saved');
    } catch (e) {
      setError(e.message);
      toast.error('Could not save programme', e.message);
    }
  };

  const set = (k) => (e) => setFilters((f) => ({ ...f, [k]: e.target.value }));
  const visibleItems = savedOnly ? data.items.filter((p) => savedIds.has(p.id)) : data.items;
  const selectedUniversityIds = filters.universities.split(',').filter(Boolean);
  const selectedUniversityNames = selectedUniversityIds.map(
    (id) => options.universities.find((university) => university.id === id)?.shortName || id
  );
  const matchCriteria = location.state?.universityMatchCriteria;
  const selectedField = options.fields.find((field) => field.id === filters.field)?.label;
  const matchDetails = [
    matchCriteria && `Matric ${matchCriteria.matricMarks}/1100`,
    matchCriteria && `Inter ${matchCriteria.interMarks}/1100`,
    matchCriteria && `entry test ${matchCriteria.testPercent}%`,
    selectedField && `field ${selectedField}`,
    filters.city !== 'any' && `city ${filters.city}`,
    filters.sector !== 'any' && `${filters.sector} sector`,
  ].filter(Boolean);
  const clearMatchFilters = () => setFilters((current) => ({
    ...current,
    city: 'any',
    field: 'any',
    sector: 'any',
    universities: '',
  }));
  const noMatchingPrograms = !loading && data.count === 0;

  return (
    <div className="programs-page">
      <header className="programs-header">
        <div>
          <h1>University Programs</h1>
          <p>Explore degree programmes by career goal, university and city. Sources and verification status are shown for every result.</p>
        </div>
        <button type="button" className="programs-refresh" onClick={() => loadPrograms()} disabled={loading}>
          <NavIcon name="refresh" size={12} className={loading ? 'animate-spin' : ''} />
          {loading ? 'Refreshing…' : 'Refresh'}
        </button>
      </header>

      <div className="programs-source-note">
        <NavIcon name="info" size={13} />
        Career matches are estimates based on programme names unless separately verified. Always confirm admission requirements on the university website.
      </div>

      {selectedUniversityIds.length > 0 && (
        <section className="programs-match-context" aria-label="University Match comparison filters">
          <div>
            <strong>Programmes from your university comparison</strong>
            <p>
              {selectedUniversityNames.join(' · ')}
              {matchDetails.length ? ` · ${matchDetails.join(' · ')}` : ' · using your University Match preferences'}
            </p>
          </div>
          <button type="button" onClick={clearMatchFilters}>Clear comparison filters</button>
        </section>
      )}

      <section className="programs-personalized" aria-label="Your career matches">
        <div>
          <h2>Programmes for your career matches</h2>
          <p>Choose one of your Career Discovery matches to find related programmes and university links.</p>
        </div>
        {careerMatches.length > 0 ? (
          <div className="programs-career-choices">
            {careerMatches.map((career) => (
              <button
                key={career.careerId}
                type="button"
                className={`programs-career-choice${filters.career === career.careerId ? ' is-active' : ''}`}
                onClick={() => setFilters((current) => ({ ...current, career: career.careerId }))}
                aria-pressed={filters.career === career.careerId}
              >
                {career.title}
              </button>
            ))}
            {filters.career !== 'any' && (
              <button
                type="button"
                className="programs-career-choice"
                onClick={() => setFilters((current) => ({ ...current, career: 'any' }))}
              >
                Show all careers
              </button>
            )}
          </div>
        ) : (
          <p className="programs-career-empty">
            {careerError
              ? `Career matches could not be loaded: ${careerError}`
              : 'Complete Career Discovery to see your personal matches here.'}{' '}
            <Link to="/career">Open Career Discovery</Link>
          </p>
        )}
      </section>

      <div className="programs-legend">
        {Object.entries(STATUS).map(([k, s]) => <StatusChip key={k} status={k} />)}
      </div>

      <div className="programs-filters">
        <label className="programs-search">
          <NavIcon name="search" size={13} />
          <input value={filters.q} onChange={set('q')} placeholder="Search programme or university" />
        </label>
        <label className="programs-select">
          <select value={filters.career} onChange={set('career')}>
            <option value="any">All careers</option>
            {options.careers.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
        </label>
        <label className="programs-select">
          <select value={filters.city} onChange={set('city')}>
            <option value="any">All cities</option>
            {options.cities.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </label>
        <label className="programs-select">
          <select value={filters.field} onChange={set('field')}>
            <option value="any">All fields</option>
            {options.fields.map((field) => <option key={field.id} value={field.id}>{field.label}</option>)}
          </select>
        </label>
        <label className="programs-select">
          <select value={filters.sector} onChange={set('sector')}>
            <option value="any">Public & private</option>
            {options.sectors.map((sector) => (
              <option key={sector} value={sector}>{sector === 'public' ? 'Public' : 'Private'}</option>
            ))}
          </select>
        </label>
      </div>

      {error && (
        <div className="programs-error">
          <div>
            <strong>Could not load programmes</strong>
            <p>{error}</p>
          </div>
          <button type="button" onClick={() => loadPrograms()}>Try again</button>
        </div>
      )}

      <div className="programs-results-heading">
        <p>
          {loading
            ? 'Loading programmes…'
            : savedOnly
              ? `${visibleItems.length} saved of ${data.count} matching programmes`
              : `${data.count} programmes match your filters`}
        </p>
        <button
          type="button"
          className={`programs-saved-toggle${savedOnly ? ' is-active' : ''}`}
          onClick={() => setSavedOnly((value) => !value)}
        >
          <NavIcon name="bookmark" size={12} />
          Saved only
        </button>
      </div>

      {noMatchingPrograms && (
        <div className="programs-empty">
          <div className="programs-empty-icon"><NavIcon name="cap" size={18} /></div>
          <h2>No programmes found</h2>
          <p>No programmes match the current filters, or university programme data has not been read yet.</p>
          <button type="button" onClick={() => setFilters({
            q: '', career: 'any', city: 'any', field: 'any', sector: 'any', universities: '',
          })}>Clear filters</button>
        </div>
      )}

      {!noMatchingPrograms && !loading && savedOnly && visibleItems.length === 0 && (
        <div className="programs-empty">
          <div className="programs-empty-icon"><NavIcon name="bookmark" size={18} /></div>
          <h2>No saved programmes</h2>
          <p>Save a programme and it will appear here.</p>
        </div>
      )}

      <div className="programs-grid">
        {visibleItems.map((p) => (
          <ProgramCard key={p.id} p={p} saved={savedIds.has(p.id)} onSave={onSave} />
        ))}
      </div>
    </div>
  );
}