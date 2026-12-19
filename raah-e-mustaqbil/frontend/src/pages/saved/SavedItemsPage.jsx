import React, { useEffect, useMemo, useState } from 'react';
import * as savedService from '../../services/savedItemsService';
import './SavedItemsPage.css';

const FILTERS = [
  { id: 'All', label: 'All' },
  { id: 'Career', label: 'Careers' },
  { id: 'University', label: 'Universities' },
  { id: 'Research', label: 'Research' },
  { id: 'Job', label: 'Jobs' },
];

function displayDate(value) {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ''
    : new Intl.DateTimeFormat('en', { day: 'numeric', month: 'short' }).format(date);
}

function Icon({ name }) {
  return (
    <svg
      className="si-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === 'trash' ? (
        <><path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6" /></>
      ) : (
        <><path d="M6 3h9l5 5v13H6z" /><path d="M14 3v6h6M9 14h8m-8 4h8" /></>
      )}
    </svg>
  );
}

export default function SavedItemsPage() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [removingId, setRemovingId] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    savedService.getSavedItems()
      .then((result) => {
        if (active) setItems(result);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Could not load saved items.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, []);

  const counts = useMemo(
    () => Object.fromEntries(FILTERS.map(({ id }) => [
      id,
      id === 'All' ? items.length : items.filter((item) => item.type === id).length,
    ])),
    [items]
  );

  const visibleItems = filter === 'All'
    ? items
    : items.filter((item) => item.type === filter);

  async function removeItem(item) {
    setRemovingId(item.resourceType + item.id);
    setError('');
    try {
      await savedService.removeSavedItem(item.resourceType, item.id);
      setItems((current) =>
        current.filter(
          (saved) => !(saved.resourceType === item.resourceType && saved.id === item.id)
        )
      );
    } catch (err) {
      setError(err.message || 'Could not remove this saved item.');
    } finally {
      setRemovingId('');
    }
  }

  return (
    <main className="saved-items">
      <header className="si-header">
        <h1>Saved Items</h1>
        <p>
          Careers, universities, research ideas and opportunities you’ve bookmarked.
          Bookmarks are saved to your account.
        </p>
      </header>

      <nav className="si-tabs" aria-label="Filter saved items">
        {FILTERS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={filter === id ? 'is-active' : ''}
            onClick={() => setFilter(id)}
            aria-pressed={filter === id}
          >
            {label} <span>{counts[id]}</span>
          </button>
        ))}
      </nav>

      {error && <div className="si-error" role="alert">{error}</div>}

      {loading ? (
        <div className="si-state" role="status">Loading saved items…</div>
      ) : visibleItems.length === 0 ? (
        <div className="si-empty">
          <h2>{items.length ? 'No items in this category' : 'No saved items yet'}</h2>
          <p>Use the bookmark controls in Career Discovery or University Match to save items here.</p>
        </div>
      ) : (
        <section className="si-list" aria-label="Saved items">
          {visibleItems.map((item) => (
            <article
              className="si-row"
              key={`${item.resourceType}:${item.id}`}
            >
              <span className="si-type">{item.type}</span>
              <div className="si-main">
                <h2>{item.title}</h2>
                {item.subtitle && <p>{item.subtitle}</p>}
              </div>
              <time>{displayDate(item.createdAt)}</time>
              <button
                type="button"
                className="si-remove"
                onClick={() => removeItem(item)}
                disabled={removingId === item.resourceType + item.id}
                aria-label={`Remove ${item.title} from saved items`}
                title="Remove saved item"
              >
                <Icon name="trash" />
              </button>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}