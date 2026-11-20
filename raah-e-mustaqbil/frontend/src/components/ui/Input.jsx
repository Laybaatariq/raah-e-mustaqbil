import React from 'react';

/* ---------- Field wrapper ---------- */
export function Field({ label, htmlFor, hint, error, required, children, className = '' }) {
  return (
    <div className={`mb-5 ${className}`}>
      {label && (
        <label htmlFor={htmlFor} className="label">
          {label}
          {required && <span className="text-danger ml-0.5">*</span>}
        </label>
      )}
      {children}
      {error ? <p className="error-text">{error}</p> : hint ? <p className="hint">{hint}</p> : null}
    </div>
  );
}

/* ---------- Text / number / email / password input ---------- */
export function Input({
  label,
  hint,
  error,
  required,
  id,
  className = '',
  ...props
}) {
  const inputId = id || props.name;
  return (
    <Field label={label} htmlFor={inputId} hint={hint} error={error} required={required}>
      <input
        id={inputId}
        className={`input ${error ? 'is-invalid' : ''} ${className}`}
        required={required}
        {...props}
      />
    </Field>
  );
}

/* ---------- Textarea ---------- */
export function Textarea({ label, hint, error, required, id, className = '', rows = 3, ...props }) {
  const inputId = id || props.name;
  return (
    <Field label={label} htmlFor={inputId} hint={hint} error={error} required={required}>
      <textarea
        id={inputId}
        rows={rows}
        className={`input resize-y ${error ? 'is-invalid' : ''} ${className}`}
        required={required}
        {...props}
      />
    </Field>
  );
}

/* ---------- Select ---------- */
export function Select({ label, hint, error, required, id, className = '', children, ...props }) {
  const inputId = id || props.name;
  return (
    <Field label={label} htmlFor={inputId} hint={hint} error={error} required={required}>
      <select
        id={inputId}
        className={`input ${error ? 'is-invalid' : ''} ${className}`}
        required={required}
        {...props}
      >
        {children}
      </select>
    </Field>
  );
}

/* ---------- Range slider ---------- */
export function Range({ label, hint, min, max, step = 1, value, onChange, suffix = '', ...props }) {
  return (
    <div className="mb-5">
      {label && (
        <div className="flex items-center justify-between mb-2">
          <label className="label mb-0">{label}</label>
          <span className="text-sm font-semibold text-sage">
            {value}
            {suffix}
          </span>
        </div>
      )}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1.5 rounded-full appearance-none bg-sage-soft cursor-pointer accent-sage"
        {...props}
      />
      {hint && <p className="hint">{hint}</p>}
    </div>
  );
}
