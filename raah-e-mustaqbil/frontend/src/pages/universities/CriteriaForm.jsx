import React from 'react';
import NavIcon from '../../components/layout/NavIcon';
import { Panel } from '../career/careerUi';

const SECTOR_OPTIONS = [
  { id: 'any', label: 'Public & private' },
  { id: 'public', label: 'Public' },
  { id: 'private', label: 'Private' },
];

const inputClass =
  'w-full h-9 rounded-md border px-3 text-xs outline-none text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:border-[var(--primary-green)]';
const inputStyle = { background: 'var(--bg-surface)', borderColor: 'var(--border-line)' };

function Field({ id, label, hint, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-[11px] font-medium text-[var(--text-main)] mb-1.5">
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-1 text-[10px] text-[#C0524A]" role="alert">{error}</p>
      ) : (
        hint && <p className="mt-1 text-[10px] text-[var(--text-muted)]">{hint}</p>
      )}
    </div>
  );
}

export default function CriteriaForm({ form, errors, options, submitting, onChange, onSubmit }) {
  const set = (key) => (e) => onChange({ ...form, [key]: e.target.value });

  return (
    <Panel className="overflow-hidden">
      <div className="px-5 py-3.5 border-b flex items-center gap-2" style={{ borderColor: 'var(--border-line)' }}>
        <NavIcon name="settings" size={14} className="text-[var(--text-secondary)]" />
        <h2 className="text-xs font-semibold text-[var(--text-main)]">Your criteria</h2>
      </div>

      <form onSubmit={onSubmit} noValidate className="p-5 space-y-4">
        <Field id="studyLevel" label="Study level">
          <select
            id="studyLevel"
            className={inputClass}
            style={inputStyle}
            value={form.studyLevel}
            onChange={set('studyLevel')}
          >
            <option value="undergraduate">Undergraduate</option>
            <option value="postgraduate">Postgraduate</option>
          </select>
        </Field>

        {form.studyLevel === 'undergraduate' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Field id="matric" label="Matric marks" hint="of 1100" error={errors.matricMarks}>
              <input
                id="matric"
                type="number"
                inputMode="numeric"
                min="0"
                max="1100"
                className={inputClass}
                style={inputStyle}
                value={form.matricMarks}
                onChange={set('matricMarks')}
                placeholder="e.g. 950"
              />
            </Field>
            <Field id="inter" label="Inter marks" hint="of 1100" error={errors.interMarks}>
              <input
                id="inter"
                type="number"
                inputMode="numeric"
                min="0"
                max="1100"
                className={inputClass}
                style={inputStyle}
                value={form.interMarks}
                onChange={set('interMarks')}
                placeholder="e.g. 900"
              />
            </Field>
          </div>
        ) : (
          <Field id="cgpa" label="Bachelor / BS CGPA" hint="out of 4.00" error={errors.cgpa}>
            <input
              id="cgpa"
              type="number"
              inputMode="decimal"
              min="0"
              max="4"
              step="0.01"
              className={inputClass}
              style={inputStyle}
              value={form.cgpa}
              onChange={set('cgpa')}
              placeholder="e.g. 3.25"
            />
          </Field>
        )}

        <Field id="test" label="Expected entry test %" hint="Your estimate for NET / GAT / NAT" error={errors.testPercent}>
          <input
            id="test"
            type="number"
            inputMode="decimal"
            min="0"
            max="100"
            className={inputClass}
            style={inputStyle}
            value={form.testPercent}
            onChange={set('testPercent')}
            placeholder="e.g. 65"
          />
        </Field>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Field id="field" label="Field">
            <select id="field" className={inputClass} style={inputStyle} value={form.field} onChange={set('field')}>
              <option value="any">All fields</option>
              {options.fields.map((f) => (
                <option key={f.id} value={f.id}>{f.label}</option>
              ))}
            </select>
          </Field>

          <Field id="city" label="Preferred city">
            <select id="city" className={inputClass} style={inputStyle} value={form.city} onChange={set('city')}>
              <option value="any">Any city</option>
              {options.cities.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </Field>

          <Field id="sector" label="Sector">
            <select id="sector" className={inputClass} style={inputStyle} value={form.sector} onChange={set('sector')}>
              {SECTOR_OPTIONS.map((s) => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
          </Field>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full h-9 rounded-md text-xs font-semibold text-white disabled:opacity-60"
          style={{ background: 'var(--primary-green)' }}
        >
          {submitting ? 'Updating…' : 'Update results'}
        </button>
      </form>
    </Panel>
  );
}