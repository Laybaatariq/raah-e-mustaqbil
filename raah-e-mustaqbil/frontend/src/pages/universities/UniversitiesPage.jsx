import React, { useCallback, useEffect, useMemo, useState } from 'react';
import NavIcon from '../../components/layout/NavIcon';
import { useToast } from '../../components/ui/Toast';
import {
  getSavedUniversities,
  getUniversityOptions,
  matchUniversities,
  setUniversitySaved,
} from '../../services/universityService';
import './universities.css';

const DEFAULT_CRITERIA = {
  matricMarks: 1012,
  interMarks: 948,
  entryTestPercent: 70,
  field: 'All fields',
  city: 'Any city',
  sector: 'Public & private',
  maxFeePerSemester: 180000,
};

const SORT_OPTIONS = [
  { value: 'merit', label: 'Merit gap (best first)' },
  { value: 'aggregate', label: 'Aggregate (high to low)' },
  { value: 'fee', label: 'Fee (low to high)' },
  { value: 'name', label: 'University (A–Z)' },
];

const formatFee = (amount) => `PKR ${Number(amount).toLocaleString('en-PK')}`;
const gapLabel = (gap) => `${gap > 0 ? '+' : ''}${gap.toFixed(1)}`;

function getEligibilityClass(eligibility) {
  if (eligibility === 'Likely eligible') return 'um-status-likely';
  if (eligibility === 'Borderline') return 'um-status-borderline';
  return 'um-status-reach';
}

export default function UniversitiesPage() {
  const toast = useToast();
  const [criteria, setCriteria] = useState(DEFAULT_CRITERIA);
  const [options, setOptions] = useState({ fields: [], cities: [], sectors: [] });
  const [matches, setMatches] = useState([]);
  const [saved, setSaved] = useState(() => new Set());
  const [selected, setSelected] = useState(() => new Set());
  const [sort, setSort] = useState('merit');
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [nextOptions, savedIds, result] = await Promise.all([
        getUniversityOptions(),
        getSavedUniversities(),
        matchUniversities(DEFAULT_CRITERIA),
      ]);
      setOptions(nextOptions);
      setSaved(new Set(savedIds));
      setMatches(result.matches);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const sortedMatches = useMemo(() => {
    const items = [...matches];
    if (sort === 'aggregate') return items.sort((a, b) => b.aggregate - a.aggregate);
    if (sort === 'fee') return items.sort((a, b) => a.semesterFee - b.semesterFee);
    if (sort === 'name') return items.sort((a, b) => a.name.localeCompare(b.name));
    return items.sort((a, b) => b.meritGap - a.meritGap);
  }, [matches, sort]);

  const selectedUniversities = useMemo(
    () => sortedMatches.filter((university) => selected.has(university.id)),
    [sortedMatches, selected]
  );

  const updateCriteria = (event) => {
    const { name, value } = event.target;
    setCriteria((current) => ({
      ...current,
      [name]: ['matricMarks', 'interMarks', 'entryTestPercent', 'maxFeePerSemester'].includes(name)
        ? (value === '' ? '' : Number(value))
        : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const result = await matchUniversities(criteria);
      setMatches(result.matches);
      setSelected(new Set());
      window.localStorage.setItem('universityMatchCriteria', JSON.stringify(criteria));
      toast.success('Matches updated', `${result.matches.length} universities match these criteria.`);
    } catch (err) {
      setError(err.message);
      toast.error('Could not update matches', err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const toggleSaved = async (university) => {
    const wasSaved = saved.has(university.id);
    try {
      await setUniversitySaved(university.id, !wasSaved);
      setSaved((current) => {
        const next = new Set(current);
        if (wasSaved) next.delete(university.id);
        else next.add(university.id);
        return next;
      });
      toast.success(wasSaved ? 'Removed from saved' : 'University saved', university.name);
    } catch (err) {
      toast.error('Could not update saved universities', err.message);
    }
  };

  const toggleSelected = (id) => {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else if (next.size < 3) next.add(id);
      else toast.info('Compare up to three', 'Remove one university before selecting another.');
      return next;
    });
  };

  return (
    <div className="um-page">
      <header className="um-header">
        <div>
          <div className="um-breadcrumb"><span>Discover</span><span aria-hidden="true">›</span><strong>University Match</strong></div>
          <h1>University Match</h1>
          <p>Estimate your eligibility across universities from your marks, budget and preferences.</p>
        </div>
        <span className="um-source-tag"><NavIcon name="info" size={14} /> Indicative estimates</span>
      </header>

      <div className="um-notice" role="note">
        <NavIcon name="info" size={15} />
        <span>Merit, fees and deadlines below are sample values. Check each university’s official admissions information before applying.</span>
      </div>

      <section className="um-card um-criteria" aria-labelledby="um-criteria-title">
        <div className="um-card-heading">
          <h2 id="um-criteria-title"><NavIcon name="settings" size={15} /> Your criteria</h2>
        </div>
        <form className="um-form" onSubmit={handleSubmit}>
          <div className="um-form-grid">
            <label className="um-field">
              <span>Matric marks</span>
              <input name="matricMarks" type="number" min="0" max="1100" step="1" value={criteria.matricMarks} onChange={updateCriteria} required />
              <small>out of 1100</small>
            </label>
            <label className="um-field">
              <span>Inter marks</span>
              <input name="interMarks" type="number" min="0" max="1100" step="1" value={criteria.interMarks} onChange={updateCriteria} required />
              <small>out of 1100</small>
            </label>
            <label className="um-field um-wide">
              <span>Expected entry test %</span>
              <input name="entryTestPercent" type="number" min="0" max="100" step="1" value={criteria.entryTestPercent} onChange={updateCriteria} required />
              <small>Your estimate for NET / ECAT / NAT</small>
            </label>
            <label className="um-field um-wide">
              <span>Field</span>
              <select name="field" value={criteria.field} onChange={updateCriteria}>
                <option>All fields</option>
                {options.fields.map((field) => <option key={field}>{field}</option>)}
              </select>
            </label>
            <label className="um-field um-wide">
              <span>Preferred city</span>
              <select name="city" value={criteria.city} onChange={updateCriteria}>
                <option>Any city</option>
                {options.cities.map((city) => <option key={city}>{city}</option>)}
              </select>
            </label>
            <label className="um-field um-wide">
              <span>Sector</span>
              <select name="sector" value={criteria.sector} onChange={updateCriteria}>
                <option>Public &amp; private</option>
                {options.sectors.map((sector) => <option key={sector}>{sector}</option>)}
              </select>
            </label>
            <label className="um-field um-wide">
              <span>Max fee per semester (PKR)</span>
              <input name="maxFeePerSemester" type="number" min="0" max="5000000" step="1000" value={criteria.maxFeePerSemester} onChange={updateCriteria} required />
            </label>
          </div>
          <button className="um-submit" type="submit" disabled={submitting || loading}>
            {submitting ? 'Updating…' : 'Update results'}
          </button>
        </form>
      </section>

      {error && (
        <div className="um-error" role="alert">
          <div><strong>We couldn’t load University Match.</strong><p>{error}</p></div>
          <button type="button" onClick={load} disabled={loading}>Try again</button>
        </div>
      )}

      <section className="um-results" aria-labelledby="um-results-title">
        <div className="um-results-bar">
          <h2 id="um-results-title">{loading ? 'Loading university matches…' : `${matches.length} ${matches.length === 1 ? 'university' : 'universities'} match your criteria`}</h2>
          <label className="um-sort">
            <span>Sort</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort university matches">
              {SORT_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          </label>
        </div>

        {selectedUniversities.length > 0 && (
          <div className="um-compare" role="region" aria-label="University comparison">
            <div className="um-compare-heading">
              <strong>Compare selected ({selectedUniversities.length}/3)</strong>
              <button type="button" onClick={() => setSelected(new Set())}>Clear</button>
            </div>
            <div className="um-compare-grid">
              {selectedUniversities.map((university) => (
                <div key={university.id}>
                  <strong>{university.name}</strong>
                  <span>{university.aggregate}% estimated aggregate</span>
                  <span>{formatFee(university.semesterFee)} / semester</span>
                  <span>{university.eligibility} · {gapLabel(university.meritGap)} merit gap</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="um-table-wrap">
          <table className="um-table">
            <thead>
              <tr>
                <th scope="col"><span className="sr-only">Compare</span></th>
                <th scope="col">University</th>
                <th scope="col">Est. aggregate vs last merit</th>
                <th scope="col">Eligibility</th>
                <th scope="col">Fee / semester</th>
                <th scope="col">Deadline</th>
                <th scope="col">Data</th>
                <th scope="col"><span className="sr-only">Save</span></th>
                <th scope="col"><span className="sr-only">Details</span></th>
              </tr>
            </thead>
            <tbody>
              {!loading && sortedMatches.map((university) => (
                <tr key={university.id}>
                  <td>
                    <input
                      aria-label={`Compare ${university.name}`}
                      type="checkbox"
                      checked={selected.has(university.id)}
                      onChange={() => toggleSelected(university.id)}
                      disabled={!selected.has(university.id) && selected.size >= 3}
                    />
                  </td>
                  <td className="um-university">
                    <strong>{university.name}</strong>
                    <small>{university.campus} · {university.sector}</small>
                  </td>
                  <td>
                    <div className="um-score">
                      <span>{university.aggregate}% / {university.closingMerit}% <b className={university.meritGap < 0 ? 'is-negative' : ''}>({gapLabel(university.meritGap)})</b></span>
                      <span className="um-score-track" aria-hidden="true"><i style={{ width: `${Math.min(100, university.aggregate)}%` }} /><i className="um-merit-marker" style={{ left: `${university.closingMerit}%` }} /></span>
                    </div>
                  </td>
                  <td><span className={`um-status ${getEligibilityClass(university.eligibility)}`}>{university.eligibility}</span></td>
                  <td className="um-fee">{formatFee(university.semesterFee)}</td>
                  <td className="um-muted">{university.deadline}</td>
                  <td><span className="um-data-badge">Sample</span></td>
                  <td>
                    <button className={`um-icon-button ${saved.has(university.id) ? 'is-saved' : ''}`} type="button" aria-label={`${saved.has(university.id) ? 'Remove' : 'Save'} ${university.name}`} onClick={() => toggleSaved(university)}>
                      <NavIcon name="bookmark" size={15} />
                    </button>
                  </td>
                  <td><button className="um-details-button" type="button" onClick={() => setDetails(university)}>Details</button></td>
                </tr>
              ))}
              {!loading && sortedMatches.length === 0 && (
                <tr><td className="um-empty" colSpan="9">No universities match these filters. Try another city, field or fee limit.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="um-footnote">
          Eligibility is an estimate: aggregate = matric × weight + inter × weight + entry-test × weight, using sample weights per university. A marker shows last year’s sample closing merit. Always confirm with the official admissions office.
        </p>
      </section>

      {details && (
        <div className="um-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setDetails(null); }}>
          <section className="um-modal" role="dialog" aria-modal="true" aria-labelledby="um-modal-title">
            <button type="button" className="um-modal-close" onClick={() => setDetails(null)} aria-label="Close details"><NavIcon name="x" size={18} /></button>
            <span className="um-kicker">University details · sample data</span>
            <h2 id="um-modal-title">{details.name}</h2>
            <p className="um-modal-subtitle">{details.campus} · {details.sector} · {details.fields.join(', ')}</p>
            <dl className="um-details-list">
              <div><dt>Estimated aggregate</dt><dd>{details.aggregate}%</dd></div>
              <div><dt>Sample closing merit</dt><dd>{details.closingMerit}% ({gapLabel(details.meritGap)} gap)</dd></div>
              <div><dt>Estimated eligibility</dt><dd><span className={`um-status ${getEligibilityClass(details.eligibility)}`}>{details.eligibility}</span></dd></div>
              <div><dt>Fee per semester</dt><dd>{formatFee(details.semesterFee)}</dd></div>
              <div><dt>Sample deadline</dt><dd>{details.deadline}</dd></div>
            </dl>
            <p className="um-modal-note">This university information and scoring are illustrative examples, not official admissions data.</p>
          </section>
        </div>
      )}
    </div>
  );
}
