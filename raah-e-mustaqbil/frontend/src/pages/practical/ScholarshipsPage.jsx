import React, { useEffect, useState } from 'react';
import { useToast } from '../../components/ui/Toast';
import { Panel, Chip } from '../career/careerUi';
import * as svc from '../../services/practicalService';
import { fmtDate, StatusBadge, SourceQuote } from './practicalUi';
import AskPanel from './AskPanel';

const TYPE_LABEL = { need: 'Need-based', merit: 'Merit-based', other: 'Other' };

function ScholarshipList({ title, scope }) {
  return (
    <section className="mt-6">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="text-xs font-bold text-[var(--text-main)]">{title}</h2>
        <StatusBadge status={scope.status} />
      </div>

      {scope.items.length === 0 ? (
        <Panel className="mt-3 p-5 text-xs text-[var(--text-secondary)]">
          {scope.status === 'pending'
            ? 'Not checked yet. Press “Refresh from websites” to read the official pages.'
            : 'No scholarship was stated on the official pages we could read. Check the website directly.'}
          {scope.lastError && scope.status !== 'live' && <span className="block mt-1 text-[var(--text-muted)]">{scope.lastError}</span>}
        </Panel>
      ) : (
        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
          {scope.items.map((s) => (
            <Panel key={s.name} className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] text-[var(--text-muted)]">{s.provider}</p>
                  <h3 className="text-sm font-bold text-[var(--text-main)]">{s.name}</h3>
                </div>
                <Chip tone="soft">{TYPE_LABEL[s.type]}</Chip>
              </div>
              {s.eligibility && <p className="mt-2 text-xs text-[var(--text-secondary)]">{s.eligibility}</p>}
              <p className="mt-3 text-[11px] text-[var(--text-secondary)]">
                Deadline: {s.deadline ? fmtDate(s.deadline) : 'Not stated on the page'}
              </p>
              <SourceQuote evidence={s.evidence} sourceUrl={s.sourceUrl} />
            </Panel>
          ))}
        </div>
      )}
    </section>
  );
}

export default function ScholarshipsPage() {
  const toast = useToast();
  const [data, setData] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = () => svc.getScholarships().then(setData).catch((e) => toast.error('Could not load', e.message));

  useEffect(() => {
    load();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const refresh = async () => {
    setBusy(true);
    try {
      const out = await svc.refreshScholarships();
      const n = (out.national?.count ?? 0) + (out.university?.count ?? 0);
      toast.success('Update finished', n ? `${n} scholarship${n === 1 ? '' : 's'} confirmed.` : 'Nothing new could be confirmed.');
      await load();
    } catch (e) {
      toast.error('Could not update', e.message);
    } finally {
      setBusy(false);
    }
  };

  if (!data) return <p className="text-xs text-[var(--text-muted)]">Loading…</p>;

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-xl font-bold text-[var(--text-main)]">Scholarships</h1>
      <p className="mt-1.5 max-w-xl text-xs text-[var(--text-secondary)]">
        Scholarships from HEC and from your university, read from their official websites. Always confirm on the provider’s page.
      </p>
      <AskPanel
      scope="scholarships"
      placeholder="Ask, e.g. Which scholarships need an income certificate?"
    />
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span className="text-xs text-[var(--text-secondary)]">
          {data.selected ? `Your university: ${data.selected.name}` : 'Choose your university in Admission Tracker to see its scholarships.'}
        </span>
        <button
          type="button"
          onClick={refresh}
          disabled={busy || !data.selected || !data.liveConfigured}
          className="h-8 px-3 rounded-md text-xs font-semibold text-white disabled:opacity-50"
          style={{ background: 'var(--primary-green)' }}
        >
          {busy ? 'Reading websites…' : 'Refresh from websites'}
        </button>
        {!data.liveConfigured && <span className="text-[11px] text-[var(--text-muted)]">Live reading is not set up on the server.</span>}
      </div>

      <ScholarshipList title="Higher Education Commission (HEC)" scope={data.national} />
      {data.selected && <ScholarshipList title={data.selected.shortName} scope={data.university} />}
    </div>
  );
}