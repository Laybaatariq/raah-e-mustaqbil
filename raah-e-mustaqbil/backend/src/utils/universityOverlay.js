// Combines the catalogue (sample values) with values read live from official websites.
// Pure functions, no database access, so they are easy to test.

const KEYS = ['lastMerit', 'feePerSemester', 'deadline', 'weights'];

/**
 * @param base  an entry from universityCatalog.js
 * @param doc   the stored live data for that university, or undefined
 * Each value is labelled 'verified' (checked by a person), 'live' (read from the university website) or 'sample'.
 * The university's overall status is 'verified', 'live' (all values live), 'partial' or 'sample'.
 */
export function overlay(base, doc) {
  const fieldStatus = Object.fromEntries(KEYS.map((k) => [k, base.dataStatus === 'verified' ? 'verified' : 'sample']));
  const out = {
    ...base,
    weights: { ...base.weights },
    sources: [],
    fetchedAt: null,
    attemptedAt: doc?.attemptedAt ?? null,
    testDate: null,
    programs: [],
  };

  if (base.dataStatus !== 'verified' && doc) {
    const addSource = (url) => {
      if (url && !out.sources.includes(url)) out.sources.push(url);
    };
    if (doc.lastMerit?.value != null) {
      out.lastMerit = doc.lastMerit.value;
      fieldStatus.lastMerit = 'live';
      addSource(doc.lastMerit.sourceUrl);
    }
    if (doc.feePerSemester?.value != null) {
      out.feePerSemester = doc.feePerSemester.value;
      fieldStatus.feePerSemester = 'live';
      addSource(doc.feePerSemester.sourceUrl);
    }
    if (doc.deadline?.value) {
      out.deadline = doc.deadline.value;
      fieldStatus.deadline = 'live';
      addSource(doc.deadline.sourceUrl);
    }
    const w = doc.weights;
    if (w && [w.matric, w.inter, w.test].every((n) => typeof n === 'number')) {
      out.weights = { matric: w.matric, inter: w.inter, test: w.test };
      if (doc.testName) out.testName = doc.testName;
      fieldStatus.weights = 'live';
      addSource(w.sourceUrl);
    }
    // Extras shown on the details page. They do not change the status, since not every university has a test.
    if (doc.testDate?.value) {
      out.testDate = doc.testDate.value;
      addSource(doc.testDate.sourceUrl);
    }
    if (Array.isArray(doc.programs) && doc.programs.length) out.programs = doc.programs;
    out.fetchedAt = doc.fetchedAt ?? null;
  }

  const statuses = Object.values(fieldStatus);
  let dataStatus = 'partial';
  if (statuses.every((s) => s === 'verified')) dataStatus = 'verified';
  else if (statuses.every((s) => s === 'live')) dataStatus = 'live';
  else if (statuses.every((s) => s === 'sample')) dataStatus = 'sample';

  return { ...out, fieldStatus, dataStatus };
}

/** Overall status for the page banner. */
export function summarise(unis) {
  const count = (s) => unis.filter((x) => x.dataStatus === s).length;
  const counts = { verified: count('verified'), live: count('live'), partial: count('partial'), sample: count('sample') };
  const trusted = counts.verified + counts.live;
  let status = 'partial';
  if (trusted === unis.length) status = counts.verified === unis.length ? 'verified' : 'live';
  else if (counts.sample === unis.length) status = 'sample';
  const times = unis.map((x) => (x.fetchedAt ? new Date(x.fetchedAt).getTime() : 0));
  const latest = Math.max(0, ...times);
  return { status, counts, total: unis.length, lastFetchedAt: latest ? new Date(latest).toISOString() : null };
}