import React, { useEffect, useState } from 'react';
import { Modal } from '../../components/ui/Modal';
import Button from '../../components/ui/Button';
import * as reportsService from '../../services/reportsService';
import './ReportsPage.css';

function displayDate(value) {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ''
    : new Intl.DateTimeFormat('en', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }).format(date);
}

function ReportIcon() {
  return (
    <svg
      className="rp-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 3h9l5 5v13H6z" />
      <path d="M14 3v6h6M9 14h8m-8 4h8" />
    </svg>
  );
}

export default function ReportsPage() {
  const [reports, setReports] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    reportsService.getReports()
      .then((items) => {
        if (active) setReports(items);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Could not load reports.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, []);

  return (
    <main className="reports-page">
      <header className="rp-header">
        <h1>Reports</h1>
        <p>
          Summaries generated from your interviews and saved comparisons.
          Preview a report, then print or save it as PDF from your browser.
        </p>
      </header>

      <div className="rp-note">
        <span className="rp-note-mark">i</span>
        Reports are generated from your saved activity and are private to your account.
      </div>

      {error && <div className="rp-error" role="alert">{error}</div>}

      {loading ? (
        <div className="rp-state" role="status">Loading reports…</div>
      ) : reports.length === 0 ? (
        <div className="rp-empty">
          <h2>No reports available yet</h2>
          <p>Complete a career interview or save universities to generate reports here.</p>
        </div>
      ) : (
        <section className="rp-grid" aria-label="Generated reports">
          {reports.map((report) => (
            <article className="rp-card" key={report.id}>
              <div className="rp-file-icon"><ReportIcon /></div>
              <div className="rp-card-body">
                <span className="rp-category">{report.category}</span>
                <h2>{report.title}</h2>
                <p>{report.summary}</p>
                <div className="rp-card-footer">
                  <span>{displayDate(report.createdAt)}</span>
                  <button type="button" onClick={() => setSelected(report)}>
                    Preview report
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title="Report preview"
        size="lg"
        labelledBy="report-preview-title"
      >
        {selected && (
          <article className="rp-preview">
            <div className="rp-preview-heading">
              <div>
                <span className="rp-category">{selected.category}</span>
                <h2 id="report-preview-title">{selected.title}</h2>
                <p>{selected.summary}</p>
              </div>
              <Button onClick={() => window.print()}>Print / Save PDF</Button>
            </div>

            {selected.sections.map((section, index) => (
              <section className="rp-section" key={`${section.heading}-${index}`}>
                <h3>{section.heading}</h3>
                <p>{section.body}</p>
              </section>
            ))}
          </article>
        )}
      </Modal>
    </main>
  );
}