// Checks for scholarships and entry-test dates. Nothing is kept unless its quote appears on the fetched page.

const norm = (s) => String(s ?? '').toLowerCase().replace(/\s+/g, ' ').trim();
const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

function findSource(evidence, sources) {
  const e = norm(evidence);
  if (e.length < 8) return null;
  return sources.find((s) => norm(s.text).includes(e)) ?? null;
}

function dateEvidenceOk(evidence, iso) {
  const [y, m, d] = iso.split('-').map(Number);
  const e = norm(evidence);
  const month = MONTHS[m - 1];
  const hasMonth =
    e.includes(month) ||
    e.includes(month.slice(0, 3)) ||
    new RegExp(`(^|[^0-9])0?${m}[/.-]`).test(e) ||
    new RegExp(`[/.-]0?${m}([^0-9]|$)`).test(e);
  const hasDay = new RegExp(`(^|[^0-9])0?${d}(st|nd|rd|th)?([^0-9]|$)`).test(e);
  return e.includes(String(y)) && hasMonth && hasDay;
}

const isoOk = (v, now) => {
  if (typeof v !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(v)) return false;
  const t = Date.parse(`${v}T00:00:00Z`);
  if (Number.isNaN(t) || new Date(t).toISOString().slice(0, 10) !== v) return false;
  return t > now - 400 * 864e5 && t < now + 540 * 864e5;
};

const SCHOLARSHIP_WORDS = /scholarship|financial aid|stipend|waiver|fee concession|need.?based|merit.?based/i;

export function validateScholarships(raw, sources, now = Date.now()) {
  const list = Array.isArray(raw?.scholarships) ? raw.scholarships.slice(0, 20) : [];
  const seen = new Set();
  const out = [];
  for (const s of list) {
    const name = typeof s?.name === 'string' ? s.name.trim() : '';
    if (name.length < 4 || name.length > 120 || seen.has(norm(name))) continue;
    const src = findSource(s.evidence, sources);
    if (!src) continue;
    if (!norm(s.evidence).includes(norm(name))) continue; // the quote must name the scholarship
    if (!SCHOLARSHIP_WORDS.test(s.evidence)) continue;

    // A deadline is kept only if the quote shows the same date. Otherwise the item stays, with no deadline.
    const deadline = isoOk(s.deadline, now) && dateEvidenceOk(s.evidence, s.deadline) ? s.deadline : null;

    seen.add(norm(name));
    out.push({
      name,
      provider: typeof s.provider === 'string' ? s.provider.trim().slice(0, 120) : '',
      type: ['need', 'merit'].includes(s.type) ? s.type : 'other',
      eligibility: typeof s.eligibility === 'string' ? s.eligibility.trim().slice(0, 200) : '',
      deadline,
      evidence: String(s.evidence).slice(0, 400),
      sourceUrl: src.url,
    });
  }
  return out;
}

export function validateTestDates(raw, sources, now = Date.now()) {
  const r = raw && typeof raw === 'object' ? raw : {};
  const out = {};

  for (const key of ['registrationOpens', 'registrationCloses', 'testDate']) {
    const d = r[key];
    if (!d || !isoOk(d.value, now)) continue;
    const src = findSource(d.evidence, sources);
    if (src && dateEvidenceOk(d.evidence, d.value) && /regist|test|exam|open|clos|schedule|last date/i.test(d.evidence)) {
      out[key] = { value: d.value, evidence: String(d.evidence).slice(0, 400), sourceUrl: src.url };
    }
  }

  const f = r.fee;
  if (f && Number.isInteger(f.value) && f.value >= 300 && f.value <= 100000) {
    const src = findSource(f.evidence, sources);
    const nums = (String(f.evidence).match(/\d[\d,]*/g) ?? []).map((x) => Number(x.replace(/,/g, '')));
    if (src && nums.includes(f.value) && /fee|pkr|rs\.?/i.test(f.evidence)) {
      out.fee = { value: f.value, evidence: String(f.evidence).slice(0, 400), sourceUrl: src.url };
    }
  }

  return out;
}