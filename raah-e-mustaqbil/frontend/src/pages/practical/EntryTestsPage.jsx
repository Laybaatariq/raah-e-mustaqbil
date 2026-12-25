import React, { useEffect, useState } from 'react';
import { useToast } from '../../components/ui/Toast';
import { Panel } from '../career/careerUi';
import * as svc from '../../services/practicalService';
import { fmtDate, StatusBadge, SourceQuote } from './practicalUi';
import AskPanel from './AskPanel';

const Field = ({ label, value, approximate }) => (
  <div>
    <p className="text-[10px] text-[var(--text-muted)]">{label}</p>
    <p className="text-xs font-semibold text-[var(--text-main)]">
      {value ? fmtDate(value.value) : (
        approximate ? <><span className="text-[var(--text-muted)]">~ </span>{approximate}</> : 'Not announced'
      )}
    </p>
    {value && <SourceQuote evidence={value.evidence} sourceUrl={value.sourceUrl} />}
    {!value && approximate && <p className="mt-1 text-[10px] text-[var(--text-muted)]">Approximate — verify on the official site</p>}
  </div>
);

export default function EntryTestsPage() {
  const toast = useToast();
  const [data, setData] = useState(null);
  const [busyKey, setBusyKey] = useState('');

  const load = () => svc.getEntryTests().then(setData).catch((e) => toast.error('Could not load', e.message));

  useEffect(() => {
    load();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const refresh = async (key) => {
    setBusyKey(key);
    try {
      const out = await svc.refreshEntryTest(key);
      if (out.skipped) toast.success('Already up to date', out.reason);
      else if (out.error) toast.error('Update not completed', out.error);
      else toast.success('Update finished', out.found.length ? 'Dates confirmed from the website.' : 'Nothing new was announced.');
      await load();
    } catch (e) {
      toast.error('Could not update', e.message);
    } finally {
      setBusyKey('');
    }
  };

  if (!data) return <p className="text-xs text-[var(--text-muted)]">Loading…</p>;

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-xl font-bold text-[var(--text-main)]">Entry Tests</h1>
      <p className="mt-1.5 max-w-xl text-xs text-[var(--text-secondary)]">
        Registration windows, test dates and fees are read from each test’s official site. Missing details show approximate ranges that must be verified.
      </p>
      {!data.liveConfigured && (
        <p className="mt-3 rounded-md border px-3 py-2 text-[11px] leading-relaxed text-[var(--text-secondary)]" style={{ borderColor: 'var(--border-line)', background: 'var(--bg-surface)' }}>
          Live entry-test updates and official-site answers need Gemini configured with <code>GEMINI_API_KEY</code> and an official-site search key (<code>TAVILY_API_KEY</code> or <code>SERPER_API_KEY</code>) in the backend environment. Keep these keys server-side.
        </p>
      )}

      <div className="mt-6 space-y-4">
        {data.tests.map((t) => (
          <Panel key={t.key} className="p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-sm font-bold text-[var(--text-main)]">{t.name}</h2>
                <p className="text-[11px] text-[var(--text-secondary)]">{t.usedBy}</p>
              </div>
              <StatusBadge status={t.status} />
            </div>

            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
              <Field
                label="Registration opens"
                value={t.registrationOpens}
                approximate={t.approximate?.registrationOpens}
              />
              <Field
                label="Registration closes"
                value={t.registrationCloses}
                approximate={t.approximate?.registrationCloses}
              />
              <Field
                label="Test date"
                value={t.testDate}
                approximate={t.approximate?.testDate}
              />
              <div>
                <p className="text-[10px] text-[var(--text-muted)]">Fee</p>
                <p className="text-xs font-semibold text-[var(--text-main)]">
                  {t.fee
                    ? `PKR ${t.fee.value.toLocaleString('en-US')}`
                    : t.approximate?.fee
                      ? <><span className="text-[var(--text-muted)]">~ </span>PKR {t.approximate.fee.toLocaleString('en-US')}</>
                      : 'Not announced'}
                </p>
                <SourceQuote evidence={t.fee?.evidence} sourceUrl={t.fee?.sourceUrl} />
                {!t.fee && t.approximate?.fee && (
                  <p className="mt-1 text-[10px] text-[var(--text-muted)]">Approximate — verify on the official site</p>
                )}
              </div>
            </div>

            {t.lastError && t.status !== 'live' && <p className="mt-3 text-[10px] text-[var(--text-muted)]">{t.lastError}</p>}

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a href={t.officialSite} target="_blank" rel="noopener noreferrer" className="h-8 px-3 inline-flex items-center rounded-md border text-xs" style={{ borderColor: 'var(--border-line)' }}>
                Official site ↗
              </a>
              <button
                type="button"
                onClick={() => refresh(t.key)}
                disabled={busyKey === t.key || !data.liveConfigured}
                className="h-8 px-3 rounded-md text-xs font-semibold text-white disabled:opacity-50"
                style={{ background: 'var(--primary-green)' }}
              >
                {busyKey === t.key ? 'Reading…' : 'Refresh from website'}
              </button>
            </div>
          </Panel>
        ))}
      </div>

      <AskPanel
        scope="tests"
        tests={data.tests}
        placeholder="Ask about dates, fees, registration, or any entry test…"
      />
    </div>
  );
}