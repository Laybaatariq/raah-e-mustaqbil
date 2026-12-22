import React, { useEffect, useState } from 'react';
import { useToast } from '../../components/ui/Toast';
import { Panel, Chip } from '../career/careerUi';
import { getSavedItems, removeSavedItem, saveResource } from '../../services/savedItemsService';

const TYPE_LABEL = { career: 'Career', university: 'University', resource: 'Link' };
const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'career', label: 'Careers' },
  { id: 'university', label: 'Universities' },
  { id: 'resource', label: 'Links' },
];

export default function SavedItemsPage() {
  const toast = useToast();
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ title: '', url: '', note: '' });
  const [adding, setAdding] = useState(false);

  const load = async () => {
    try {
      setItems(await getSavedItems());
    } catch (e) {
      toast.error('Could not load saved items', e.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const remove = async (item) => {
    const key = item.type === 'resource' ? item.id : item.id;
    setItems((cur) => cur.filter((i) => !(i.type === item.type && i.id === key)));
    try {
      await removeSavedItem(item.type, item.id);
    } catch (e) {
      toast.error('Could not remove', e.message);
      load();
    }
  };

  const addLink = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.url.trim()) return toast.error('Add a title and a web address');
    setAdding(true);
    try {
      await saveResource(form);
      setForm({ title: '', url: '', note: '' });
      toast.success('Link saved');
      await load();
    } catch (err) {
      toast.error('Could not save link', err.message);
    } finally {
      setAdding(false);
    }
  };

  const shown = filter === 'all' ? items : items.filter((i) => i.type === filter);
  const input = 'h-9 w-full rounded-md border px-3 text-[13px] text-[var(--text-main)]';
  const inputStyle = { background: 'var(--bg-surface)', borderColor: 'var(--border-line)' };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-xl font-semibold tracking-tight text-[var(--text-main)]">Saved Items</h1>
      <p className="mt-1.5 text-[13px] text-[var(--text-secondary)]">
        Careers, universities and links you have kept for later.
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className="h-8 px-3 rounded-md border text-[12px]"
            style={{
              borderColor: filter === f.id ? 'var(--primary-green)' : 'var(--border-line)',
              color: filter === f.id ? 'var(--text-main)' : 'var(--text-secondary)',
              background: 'var(--bg-surface)',
            }}
          >
            {f.label}
          </button>
        ))}
      </div>

      <Panel className="mt-4 overflow-hidden">
        {loading ? (
          <p className="p-5 text-[13px] text-[var(--text-muted)]">Loading…</p>
        ) : shown.length === 0 ? (
          <p className="p-5 text-[13px] text-[var(--text-secondary)]">
            Nothing saved here yet. Use the Save button in Career Discovery or University Match.
          </p>
        ) : (
          <ul>
            {shown.map((item) => (
              <li
                key={`${item.type}-${item.id}`}
                className="flex items-start justify-between gap-4 px-5 py-3.5 border-b last:border-b-0"
                style={{ borderColor: 'var(--border-line)' }}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-[13px] font-medium text-[var(--text-main)] truncate">{item.title}</p>
                    <Chip>{TYPE_LABEL[item.type]}</Chip>
                  </div>
                  {item.subtitle && <p className="text-[11px] text-[var(--text-muted)] mt-0.5">{item.subtitle}</p>}
                  {item.description && <p className="text-[12px] text-[var(--text-secondary)] mt-1">{item.description}</p>}
                </div>
                <div className="flex items-center gap-4 shrink-0 text-[12px]">
                  {item.url && (
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 text-[var(--text-secondary)]">
                      Open
                    </a>
                  )}
                  {item.path && (
                    <a href={item.path} className="underline underline-offset-2 text-[var(--text-secondary)]">
                      View
                    </a>
                  )}
                  <button type="button" onClick={() => remove(item)} className="text-[var(--text-muted)] hover:text-[var(--text-main)]">
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <Panel className="mt-6 p-5">
        <h2 className="text-sm font-semibold text-[var(--text-main)]">Save a link</h2>
        <form onSubmit={addLink} className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-2">
          <input className={input} style={inputStyle} placeholder="Title" value={form.title} maxLength={160}
            onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <input className={input} style={inputStyle} placeholder="https://" value={form.url} maxLength={500}
            onChange={(e) => setForm({ ...form, url: e.target.value })} />
          <input className={input} style={inputStyle} placeholder="Note (optional)" value={form.note} maxLength={500}
            onChange={(e) => setForm({ ...form, note: e.target.value })} />
          <div className="md:col-span-3">
            <button
              type="submit"
              disabled={adding}
              className="h-9 px-4 rounded-md text-[13px] font-medium text-white disabled:opacity-60"
              style={{ background: 'var(--primary-green)' }}
            >
              {adding ? 'Saving…' : 'Save link'}
            </button>
          </div>
        </form>
      </Panel>
    </div>
  );
}