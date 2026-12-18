import React, { useEffect, useState } from 'react';
import Button from '../../components/ui/Button';
import { Modal } from '../../components/ui/Modal';
import * as journalService from '../../services/decisionJournalService';
import './DecisionJournalPage.css';

const EMPTY_FORM = {
  title: '',
  category: 'Career',
  choice: '',
  alternatives: '',
  reasoning: '',
  expectedOutcome: '',
  reviewDate: '',
  reviewNotes: '',
};

const CATEGORIES = ['Career', 'University', 'Financial', 'Personal'];

function displayDate(value) {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ''
    : new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
}

function dateInputValue(value) {
  return value ? String(value).slice(0, 10) : '';
}

function Icon({ name }) {
  const paths = {
    plus: <path d="M12 5v14M5 12h14" />,
    info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5m0-8h.01" /></>,
    edit: <><path d="M12 20h9" /><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" /></>,
    trash: <><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
  };

  return (
    <svg
      aria-hidden="true"
      className="dj-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

export default function DecisionJournalPage() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);

  async function loadEntries() {
    setLoading(true);
    setError('');
    try {
      setEntries(await journalService.getEntries());
    } catch (err) {
      setError(err.message || 'Could not load your decisions.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEntries();
  }, []);

  function openNewEntry() {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError('');
    setModalOpen(true);
  }

  function openEditEntry(entry) {
    setEditingId(entry.id);
    setForm({
      title: entry.title || '',
      category: entry.category || 'Career',
      choice: entry.choice || '',
      alternatives: (entry.alternatives || []).join(', '),
      reasoning: entry.reasoning || '',
      expectedOutcome: entry.expectedOutcome || '',
      reviewDate: dateInputValue(entry.reviewDate),
      reviewNotes: entry.reviewNotes || '',
    });
    setError('');
    setModalOpen(true);
  }

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function submitEntry(event) {
    event.preventDefault();
    setSaving(true);
    setError('');

    const payload = {
      ...form,
      alternatives: form.alternatives
        .split(',')
        .map((option) => option.trim())
        .filter(Boolean),
      reviewDate: form.reviewDate || null,
    };

    try {
      if (editingId) {
        await journalService.updateEntry(editingId, payload);
      } else {
        await journalService.createEntry(payload);
      }
      setModalOpen(false);
      await loadEntries();
    } catch (err) {
      setError(err.message || 'Could not save your decision.');
    } finally {
      setSaving(false);
    }
  }

  async function deleteEntry(entry) {
    if (!window.confirm(`Delete "${entry.title}"? This cannot be undone.`)) return;

    try {
      await journalService.deleteEntry(entry.id);
      setEntries((current) => current.filter((item) => item.id !== entry.id));
    } catch (err) {
      setError(err.message || 'Could not delete this decision.');
    }
  }

  return (
    <main className="decision-journal">
      <header className="dj-header">
        <div>
          <h1>Decision Journal</h1>
          <p>
            Record important choices with your reasoning and expected outcome,
            then revisit them on a review date to reflect.
          </p>
        </div>
        <Button onClick={openNewEntry}>
          <Icon name="plus" />
          New decision
        </Button>
      </header>

      <div className="dj-tip">
        <Icon name="info" />
        <span>Write down what you chose and why. You can update your reflection later.</span>
      </div>

      {error && <div className="dj-error" role="alert">{error}</div>}

      {loading ? (
        <div className="dj-state" role="status">Loading your decisions…</div>
      ) : entries.length === 0 ? (
        <div className="dj-empty">
          <h2>Your journal starts with one decision</h2>
          <p>Capture the choice, your reasoning, and what you expect to happen.</p>
          <Button onClick={openNewEntry}>
            <Icon name="plus" />
            Add your first decision
          </Button>
        </div>
      ) : (
        <section className="dj-list" aria-label="Your decisions">
          {entries.map((entry) => {
            const reviewDate = entry.reviewDate
              ? new Date(`${dateInputValue(entry.reviewDate)}T12:00:00`)
              : null;
            const reviewDue = reviewDate && reviewDate.getTime() <= Date.now();

            return (
              <article className="dj-card" key={entry.id}>
                <aside className="dj-card-meta">
                  <time dateTime={entry.createdAt}>
                    {displayDate(entry.createdAt)}
                  </time>
                  <span className="dj-category">{entry.category}</span>
                  {reviewDate && (
                    <span className={`dj-review-date ${reviewDue ? 'is-due' : ''}`}>
                      <Icon name="calendar" />
                      {reviewDue ? 'Review due' : 'Review'} {displayDate(entry.reviewDate)}
                    </span>
                  )}
                </aside>

                <div className="dj-card-content">
                  <div className="dj-card-heading">
                    <h2>{entry.title}</h2>
                    <div className="dj-actions">
                      <button
                        type="button"
                        onClick={() => openEditEntry(entry)}
                        aria-label={`Edit ${entry.title}`}
                        title="Edit decision"
                      >
                        <Icon name="edit" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteEntry(entry)}
                        aria-label={`Delete ${entry.title}`}
                        title="Delete decision"
                      >
                        <Icon name="trash" />
                      </button>
                    </div>
                  </div>

                  <div className="dj-tags">
                    {entry.choice && <span className="dj-tag is-chosen">Chose: {entry.choice}</span>}
                    {(entry.alternatives || []).map((option) => (
                      <span className="dj-tag" key={option}>{option}</span>
                    ))}
                  </div>

                  <div className="dj-details">
                    <div>
                      <h3>Reasoning</h3>
                      <p>{entry.reasoning}</p>
                    </div>
                    <div>
                      <h3>Expected outcome</h3>
                      <p>{entry.expectedOutcome}</p>
                    </div>
                  </div>

                  {entry.reviewNotes && (
                    <p className="dj-review-notes">{entry.reviewNotes}</p>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit decision' : 'New decision'}
        size="lg"
        labelledBy="decision-journal-modal-title"
      >
        <form className="dj-form" onSubmit={submitEntry}>
          <label>
            Decision title
            <input
              name="title"
              value={form.title}
              onChange={updateField}
              placeholder="e.g. Focus on data science over software engineering"
              maxLength={140}
              required
            />
          </label>

          <div className="dj-form-row">
            <label>
              Category
              <select name="category" value={form.category} onChange={updateField}>
                {CATEGORIES.map((category) => <option key={category}>{category}</option>)}
              </select>
            </label>
            <label>
              Chosen option
              <input
                name="choice"
                value={form.choice}
                onChange={updateField}
                placeholder="e.g. Data Scientist"
                maxLength={100}
                required
              />
            </label>
          </div>

          <label>
            Other options considered
            <input
              name="alternatives"
              value={form.alternatives}
              onChange={updateField}
              placeholder="Separate options with commas"
            />
          </label>

          <label>
            Reasoning
            <textarea
              name="reasoning"
              value={form.reasoning}
              onChange={updateField}
              rows="3"
              maxLength={1200}
              placeholder="What led you to this choice?"
              required
            />
          </label>

          <label>
            Expected outcome
            <textarea
              name="expectedOutcome"
              value={form.expectedOutcome}
              onChange={updateField}
              rows="2"
              maxLength={800}
              placeholder="What do you expect to happen?"
              required
            />
          </label>

          <label>
            Review date <span className="dj-optional">(optional)</span>
            <input
              type="date"
              name="reviewDate"
              value={form.reviewDate}
              onChange={updateField}
            />
          </label>

          <label>
            Review notes <span className="dj-optional">(optional)</span>
            <textarea
              name="reviewNotes"
              value={form.reviewNotes}
              onChange={updateField}
              rows="2"
              maxLength={800}
              placeholder="Add a reflection now or when you revisit this decision."
            />
          </label>

          {error && <div className="dj-error" role="alert">{error}</div>}

          <div className="dj-form-actions">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" loading={saving}>
              {editingId ? 'Save changes' : 'Save decision'}
            </Button>
          </div>
        </form>
      </Modal>
    </main>
  );
}