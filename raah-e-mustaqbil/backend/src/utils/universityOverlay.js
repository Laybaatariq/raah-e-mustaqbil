// Combines a catalogue entry with the values read live from its website, per study level.
// Pure functions, no database access.

export const WEIGHT_PARTS = { undergraduate: ['matric', 'inter', 'test'], postgraduate: ['degree', 'test'] };

// Prefix of the message stored when the website was checked but nothing could be confirmed.
export const NOTHING_FOUND = 'Nothing could be confirmed from the pages found';

const CORE = ['lastMerit', 'feePerSemester', 'deadline', 'weights'];
const DAY = 864e5;

function weightsFor(level, w) {
  if (!w) return null;
  const parts = WEIGHT_PARTS[level];
  if (!parts.every((k) => typeof w[k] === 'number')) return null;
  return Object.fromEntries(parts.map((k) => [k, w[k]]));
}

export function levelView(level, data) {
  const d = data ?? {};
  const weights = weightsFor(level, d.weights);
  const view = {
    lastMerit: d.lastMerit?.value ?? null,
    feePerSemester: d.feePerSemester?.value ?? null,
    deadline: d.deadline?.value ?? null,
    testDate: d.testDate?.value ?? null,
    testName: weights && d.testName ? d.testName : null,
    weights,
    programs: Array.isArray(d.programs) ? d.programs : [],
    fetchedAt: d.fetchedAt ?? null,
    attemptedAt: d.attemptedAt ?? null,
    lastError: d.lastError ?? '',
  };

  const ev = (v) => (v?.evidence ? { text: v.evidence, url: v.sourceUrl ?? null } : null);
  view.evidence = {
    lastMerit: ev(d.lastMerit),
    feePerSemester: ev(d.feePerSemester),
    deadline: ev(d.deadline),
    testDate: ev(d.testDate),
    weights: weights ? ev(d.weights) : null,
  };
  view.sources = [...new Set(Object.values(view.evidence).filter(Boolean).map((e) => e.url).filter(Boolean))];

  const present = CORE.filter((k) => view[k] != null).length;
  view.status = present === CORE.length ? 'live' : present > 0 ? 'partial' : view.attemptedAt ? 'unavailable' : 'pending';
  view.canEstimate = view.lastMerit != null && view.weights != null;
  return view;
}

export function overlay(base, doc) {
  return {
    ...base,
    levels: {
      undergraduate: levelView('undergraduate', doc?.levels?.undergraduate),
      postgraduate: levelView('postgraduate', doc?.levels?.postgraduate),
    },
  };
}

export function needsRefresh(view, now = Date.now()) {
  if (view.attemptedAt) {
    const since = now - new Date(view.attemptedAt).getTime();
    const nothingFound = view.lastError?.startsWith(NOTHING_FOUND);
    const wait = nothingFound ? 3 * DAY : view.lastError ? 30 * 60 * 1000 : 0;
    if (since < wait) return false;
  }
  if (!view.fetchedAt) return true;
  return now - new Date(view.fetchedAt).getTime() > 14 * DAY;
}

export function summarise(views) {
  const counts = { live: 0, partial: 0, pending: 0, unavailable: 0 };
  for (const v of views) counts[v.status] += 1;
  const times = views.map((v) => (v.fetchedAt ? new Date(v.fetchedAt).getTime() : 0));
  const latest = Math.max(0, ...times);
  return { counts, lastFetchedAt: latest ? new Date(latest).toISOString() : null };
}