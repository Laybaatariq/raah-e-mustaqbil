import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import NavIcon from '../../components/layout/NavIcon';
import { useToast } from '../../components/ui/Toast';
import { Panel, Chip } from '../career/careerUi';
import { getSavedItems, removeSavedItem, saveResource } from '../../services/savedItemsService';

const TYPE_LABEL = {
  career: 'Career',
  university: 'University',
  idea: 'Research idea',
  resource: 'Link',
};

const TYPE_ICON = {
  career: 'compass',
  university: 'university',
  idea: 'flask',
  resource: 'bookmark',
};

const FILTERS = [
  { id: 'all', label: 'All saved' },
  { id: 'career', label: 'Careers' },
  { id: 'university', label: 'Universities' },
  { id: 'idea', label: 'Research' },
  { id: 'resource', label: 'Links' },
];

function savedDate(value) {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? ''
    : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

function SavedCard({ item, removing, removeDisabled, onRemove }) {
  return (
    <article className="flex h-full flex-col rounded-xl border p-4 transition-colors hover:border-[var(--primary-green)] sm:p-5" style={{ borderColor: 'var(--border-line)', background: 'var(--bg-surface)' }}>
      <div className="flex min-w-0 items-start gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[var(--primary-green)]" style={{ background: 'var(--soft-green)' }}>
          <NavIcon name={TYPE_ICON[item.type] || 'bookmark'} size={17} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="min-w-0 break-words text-sm font-semibold text-[var(--text-main)]">{item.title}</h2>
            <Chip tone="soft">{TYPE_LABEL[item.type] || 'Saved item'}</Chip>
          </div>
          {item.subtitle && <p className="mt-1 text-xs text-[var(--text-muted)]">{item.subtitle}</p>}
        </div>
      </div>

      {item.description && (
        <p className="mt-4 flex-1 text-xs leading-relaxed text-[var(--text-secondary)]">{item.description}</p>
      )}
      {!item.description && <div className="flex-1" />}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3" style={{ borderColor: 'var(--border-line)' }}>
        <span className="text-[10px] text-[var(--text-muted)]">{savedDate(item.savedAt) ? `Saved ${savedDate(item.savedAt)}` : 'Saved to your library'}</span>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium">
          {item.url && (
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-main)]">
              Open <NavIcon name="external" size={12} />
            </a>
          )}
          {item.path && (
            <Link to={item.path} className="inline-flex items-center gap-1 text-[var(--primary-green)] hover:underline">
              View <NavIcon name="arrowRight" size={12} />
            </Link>
          )}
          <button
            type="button"
            onClick={() => onRemove(item)}
            disabled={removeDisabled}
            aria-label={`Remove ${item.title} from saved items`}
            className="text-[var(--text-muted)] hover:text-[var(--danger)] disabled:opacity-50"
          >
            {removing ? 'Removing…' : 'Remove'}
          </button>
        </div>
      </div>
    </article>
  );
}

export default function SavedItemsPage() {
  const toast = useToast();
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [form, setForm] = useState({ title: '', url: '', note: '' });
  const [showLinkForm, setShowLinkForm] = useState(false);
  const [adding, setAdding] = useState(false);
  const [removingId, setRemovingId] = useState('');

  const load = async () => {
    setLoading(true);
    setLoadError('');
    try {
      setItems(await getSavedItems());
    } catch (error) {
      setLoadError(error.message);
      toast.error('Could not load saved items', error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const counts = useMemo(() => items.reduce((result, item) => {
    result.all += 1;
    result[item.type] = (result[item.type] || 0) + 1;
    return result;
  }, { all: 0 }), [items]);

  const shown = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => {
      const matchesType = filter === 'all' || item.type === filter;
      const matchesSearch = !needle || [item.title, item.subtitle, item.description]
        .some((value) => String(value || '').toLowerCase().includes(needle));
      return matchesType && matchesSearch;
    });
  }, [filter, items, query]);

  const remove = async (item) => {
    const key = `${item.type}:${item.id}`;
    const previous = items;
    setRemovingId(key);
    setItems((current) => current.filter((saved) => !(saved.type === item.type && saved.id === item.id)));
    try {
      await removeSavedItem(item.type, item.id);
      toast.success('Removed from saved items');
    } catch (error) {
      setItems(previous);
      toast.error('Could not remove saved item', error.message);
    } finally {
      setRemovingId('');
    }
  };

  const addLink = async (event) => {
    event.preventDefault();
    if (!form.title.trim() || !form.url.trim()) {
      toast.error('Add a title and web address');
      return;
    }

    setAdding(true);
    try {
      await saveResource(form);
      setForm({ title: '', url: '', note: '' });
      setShowLinkForm(false);
      toast.success('Link saved');
      await load();
    } catch (error) {
      toast.error('Could not save link', error.message);
    } finally {
      setAdding(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--primary-green)]">Your library</p>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-[var(--text-main)]">Saved Items</h1>
            {!loading && <Chip tone="soft">{items.length} saved</Chip>}
          </div>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
            Your saved careers, universities, research ideas, programmes and useful links, all together.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowLinkForm((visible) => !visible)}
          aria-expanded={showLinkForm}
          className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-lg px-4 text-sm font-semibold text-white sm:self-auto"
          style={{ background: 'var(--primary-green)' }}
        >
          <NavIcon name={showLinkForm ? 'x' : 'bookmark'} size={15} />
          {showLinkForm ? 'Close form' : 'Save a link'}
        </button>
      </header>

      {showLinkForm && (
        <Panel className="p-4 sm:p-5">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[var(--primary-green)]" style={{ background: 'var(--soft-green)' }}>
              <NavIcon name="bookmark" size={15} />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-[var(--text-main)]">Save a useful link</h2>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">Add a university, programme, scholarship, or other resource.</p>
            </div>
          </div>
          <form onSubmit={addLink} className="mt-4 grid gap-3 md:grid-cols-2">
            <label className="text-xs font-medium text-[var(--text-secondary)]">
              Title
              <input
                value={form.title}
                onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
                maxLength={160}
                required
                className="mt-1.5 h-10 w-full rounded-lg border px-3 text-sm text-[var(--text-main)]"
                style={{ background: 'var(--bg-main)', borderColor: 'var(--border-line)' }}
              />
            </label>
            <label className="text-xs font-medium text-[var(--text-secondary)]">
              Web address
              <input
                type="url"
                value={form.url}
                onChange={(event) => setForm((current) => ({ ...current, url: event.target.value }))}
                maxLength={500}
                placeholder="https://example.edu.pk"
                required
                className="mt-1.5 h-10 w-full rounded-lg border px-3 text-sm text-[var(--text-main)]"
                style={{ background: 'var(--bg-main)', borderColor: 'var(--border-line)' }}
              />
            </label>
            <label className="text-xs font-medium text-[var(--text-secondary)] md:col-span-2">
              Note <span className="font-normal text-[var(--text-muted)]">(optional)</span>
              <input
                value={form.note}
                onChange={(event) => setForm((current) => ({ ...current, note: event.target.value }))}
                maxLength={500}
                className="mt-1.5 h-10 w-full rounded-lg border px-3 text-sm text-[var(--text-main)]"
                style={{ background: 'var(--bg-main)', borderColor: 'var(--border-line)' }}
              />
            </label>
            <div className="flex justify-end md:col-span-2">
              <button
                type="submit"
                disabled={adding}
                className="inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-semibold text-white disabled:opacity-50"
                style={{ background: 'var(--primary-green)' }}
              >
                {adding ? 'Saving…' : 'Save link'}
              </button>
            </div>
          </form>
        </Panel>
      )}

      <div className="rounded-xl border p-3 sm:p-4" style={{ borderColor: 'var(--border-line)', background: 'var(--bg-surface)' }}>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-1.5 overflow-x-auto pb-1 lg:pb-0" role="group" aria-label="Filter saved items">
            {FILTERS.map((option) => {
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setFilter(option.id)}
                  aria-pressed={active}
                  className="inline-flex shrink-0 items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors"
                  style={{
                    borderColor: active ? 'var(--primary-green)' : 'var(--border-line)',
                    color: active ? 'var(--text-main)' : 'var(--text-secondary)',
                    background: active ? 'var(--soft-green)' : 'var(--bg-surface)',
                  }}
                >
                  {option.label}
                  <span className="text-[10px] tabular-nums text-[var(--text-muted)]">{counts[option.id] || 0}</span>
                </button>
              );
            })}
          </div>
          <label className="relative block w-full lg:max-w-xs">
            <span className="sr-only">Search saved items</span>
            <NavIcon name="search" size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search your library"
              className="h-10 w-full rounded-lg border pl-9 pr-3 text-xs text-[var(--text-main)] outline-none focus:border-[var(--primary-green)]"
              style={{ background: 'var(--bg-main)', borderColor: 'var(--border-line)' }}
            />
          </label>
        </div>
      </div>

      {loadError ? (
        <Panel className="p-6 text-center">
          <p className="text-sm font-semibold text-[var(--text-main)]">Saved items could not be loaded</p>
          <p className="mt-1.5 text-xs text-[var(--danger)]" role="alert">{loadError}</p>
          <button
            type="button"
            onClick={load}
            className="mt-4 h-9 rounded-lg px-4 text-xs font-semibold text-white"
            style={{ background: 'var(--primary-green)' }}
          >
            Try again
          </button>
        </Panel>
      ) : loading ? (
        <Panel className="p-8 text-center text-sm text-[var(--text-muted)]" role="status">Loading your library…</Panel>
      ) : shown.length ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((item) => (
            <SavedCard
              key={`${item.type}-${item.id}`}
              item={item}
              removing={removingId === `${item.type}:${item.id}`}
              removeDisabled={Boolean(removingId)}
              onRemove={remove}
            />
          ))}
        </div>
      ) : (
        <Panel className="p-8 text-center sm:p-10">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl text-[var(--primary-green)]" style={{ background: 'var(--soft-green)' }}>
            <NavIcon name="bookmark" size={19} />
          </span>
          <h2 className="mt-4 text-base font-semibold text-[var(--text-main)]">
            {items.length ? 'No saved items match' : 'Your library is ready'}
          </h2>
          <p className="mx-auto mt-1.5 max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            {items.length
              ? 'Try another filter or search term.'
              : 'Save a career, university, research idea, programme or link and it will appear here.'}
          </p>
          {!items.length && (
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <Link to="/career" className="rounded-lg border px-3 py-2 text-xs font-medium text-[var(--text-main)]" style={{ borderColor: 'var(--border-line)' }}>Explore careers</Link>
              <Link to="/universities" className="rounded-lg border px-3 py-2 text-xs font-medium text-[var(--text-main)]" style={{ borderColor: 'var(--border-line)' }}>Find universities</Link>
              <Link to="/research" className="rounded-lg border px-3 py-2 text-xs font-medium text-[var(--text-main)]" style={{ borderColor: 'var(--border-line)' }}>Explore research</Link>
            </div>
          )}
        </Panel>
      )}
    </div>
  );
}
