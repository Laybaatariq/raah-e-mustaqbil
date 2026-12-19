import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import * as historyService from '../../services/historyService';
import './HistoryPage.css';

const FILTERS = ['All', 'Career', 'University', 'Decision'];

function formatDate(value) {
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

export default function HistoryPage() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    historyService.getHistory()
      .then((result) => {
        if (active) setItems(result);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Could not load history.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, []);

  const counts = useMemo(
    () => Object.fromEntries(FILTERS.map((type) => [
      type,
      type === 'All' ? items.length : items.filter((item) => item.type === type).length,
    ])),
    [items]
  );

  const visibleItems = useMemo(() => {
    const text = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesType = filter === 'All' || item.type === filter;
      const matchesText = !text ||
        `${item.title} ${item.description}`.toLowerCase().includes(text);
      return matchesType && matchesText;
    });
  }, [items, filter, query]);

  return (
    <main className="history-page">
      <header className="history-header">
        <h1>History</h1>
        <p>Revisit your past career interviews, decisions, and university activity.</p>
      </header>

      <div className="history-controls">
        <nav className="history-filters" aria-label="Filter history">
          {FILTERS.map((type) => (
            <button
              key={type}
              type="button"
              className={filter === type ? 'is-active' : ''}
              onClick={() => setFilter(type)}
              aria-pressed={filter === type}
            >
              {type === 'Decision' ? 'Decisions' : type === 'All' ? 'All activity' : type}
              <span>{counts[type]}</span>
            </button>
          ))}
        </nav>

        <input
          className="history-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search history"
          aria-label="Search history"
        />
      </div>

      {error && <div className="history-error" role="alert">{error}</div>}

      {loading ? (
        <div className="history-state" role="status">Loading your history…</div>
      ) : visibleItems.length === 0 ? (
        <div className="history-empty">
          <h2>{items.length ? 'No matching activity' : 'Your history is empty'}</h2>
          <p>Career interviews, decisions, and university activity will appear here.</p>
        </div>
      ) : (
        <ol className="history-list">
          {visibleItems.map((item) => (
            <li className="history-item" key={item.id}>
              <span className={`history-marker marker-${item.type.toLowerCase()}`} />
              <time className="history-date" dateTime={item.date}>
                {formatDate(item.date)}
              </time>
              <article className="history-card">
                <div className="history-card-heading">
                  <span className="history-type">{item.type}</span>
                  <h2>{item.title}</h2>
                </div>
                <p>{item.description}</p>
                {item.href && (
                  <Link className="history-link" to={item.href}>Open module</Link>
                )}
              </article>
            </li>
          ))}
        </ol>
      )}
    </main>
  );
}