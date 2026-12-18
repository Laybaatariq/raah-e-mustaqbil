// University catalogue used by University Match.
//
// IMPORTANT: every number here is SAMPLE data. Weights, last-year closing merit, fees and deadlines are placeholders
// (the first five match the prototype screens). Before launch, replace each value with the figure from the
// university's official prospectus or admissions page, then set `dataStatus: 'verified'` and `lastVerified` (ISO date).
// `domain` is the official website; live updates only read pages from that domain (check each one is correct).
// The app shows a "sample" label on every row whose dataStatus is not 'verified'.

export const FIELDS = [
  { id: 'computing', label: 'Computing & IT' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'business', label: 'Business & Management' },
  { id: 'sciences', label: 'Natural Sciences' },
  { id: 'social', label: 'Social Sciences & Law' },
];

export const SECTORS = ['public', 'private'];

// Estimated aggregate minus last year's closing merit (percentage points).
export const THRESHOLDS = { likely: 1, borderline: -3 };

/**
 * weights: share of each part in the aggregate (they add up to 1). `test` is the entry test (NET, ECAT, NAT...).
 * lastMerit: last year's closing merit, as a percentage. fee: per semester, in PKR. deadline: ISO date.
 */
const u = (id, name, shortName, city, sector, fields, testName, weights, lastMerit, feePerSemester, deadline, domain) => ({
  id,
  name,
  shortName,
  city,
  sector,
  fields,
  testName,
  weights,
  lastMerit,
  feePerSemester,
  deadline,
  domain,
  dataStatus: 'sample',
  lastVerified: null,
});

export const UNIVERSITIES = [
  // — values below match the prototype screens —
  u('fast-nuces-lahore', 'FAST-NUCES', 'FAST-NUCES', 'Lahore', 'private',
    ['computing', 'engineering', 'business'], 'NU admission test / NAT', { matric: 0.1, inter: 0.4, test: 0.5 }, 72.6, 175000, '2027-07-05', 'nu.edu.pk'),
  u('pu-lahore', 'University of the Punjab', 'PU', 'Lahore', 'public',
    ['computing', 'engineering', 'business', 'sciences', 'social'], null, { matric: 0.25, inter: 0.75, test: 0 }, 83, 42000, '2027-08-25', 'pu.edu.pk'),
  u('comsats-islamabad', 'COMSATS University Islamabad', 'COMSATS', 'Islamabad', 'public',
    ['computing', 'engineering', 'business', 'sciences'], 'NAT', { matric: 0.1, inter: 0.4, test: 0.5 }, 74.1, 115000, '2027-07-20', 'comsats.edu.pk'),
  u('uet-lahore', 'University of Engineering and Technology', 'UET Lahore', 'Lahore', 'public',
    ['engineering', 'computing'], 'ECAT', { matric: 0.17, inter: 0.5, test: 0.33 }, 80.2, 48000, '2027-08-10', 'uet.edu.pk'),
  u('ned-karachi', 'NED University of Engineering and Technology', 'NED', 'Karachi', 'public',
    ['engineering', 'computing'], 'NED admission test', { matric: 0, inter: 0.4, test: 0.6 }, 79, 55000, '2027-08-01', 'neduet.edu.pk'),
  // — placeholders added for variety: replace with verified values —
  u('nust-islamabad', 'National University of Sciences and Technology', 'NUST', 'Islamabad', 'public',
    ['engineering', 'computing', 'business', 'sciences'], 'NET', { matric: 0.1, inter: 0.15, test: 0.75 }, 84, 110000, '2027-06-30', 'nust.edu.pk'),
  u('lums-lahore', 'Lahore University of Management Sciences', 'LUMS', 'Lahore', 'private',
    ['computing', 'business', 'sciences', 'social'], 'University admission test', { matric: 0.1, inter: 0.3, test: 0.6 }, 85, 650000, '2027-03-31', 'lums.edu.pk'),
  u('iba-karachi', 'Institute of Business Administration', 'IBA', 'Karachi', 'private',
    ['business', 'computing', 'social'], 'IBA admission test', { matric: 0.1, inter: 0.3, test: 0.6 }, 78, 400000, '2027-06-15', 'iba.edu.pk'),
  u('giki-topi', 'Ghulam Ishaq Khan Institute', 'GIKI', 'Topi', 'private',
    ['engineering', 'computing', 'business'], 'GIKI admission test', { matric: 0.1, inter: 0.3, test: 0.6 }, 77, 380000, '2027-07-10', 'giki.edu.pk'),
  u('ku-karachi', 'University of Karachi', 'KU', 'Karachi', 'public',
    ['sciences', 'social', 'business', 'computing'], 'KU admission test', { matric: 0, inter: 0.6, test: 0.4 }, 70, 30000, '2027-08-20', 'uok.edu.pk'),
];

export const UNIVERSITY_IDS = new Set(UNIVERSITIES.map((x) => x.id));
export const CITIES = [...new Set(UNIVERSITIES.map((x) => x.city))]
  .filter((city) => city.toLowerCase() !== 'topi')
  .sort();

// Fail fast on typos in the catalogue.
(() => {
  const fieldIds = new Set(FIELDS.map((f) => f.id));
  const seen = new Set();
  for (const x of UNIVERSITIES) {
    const bad = (msg) => {
      throw new Error(`universityCatalog: ${x.id}: ${msg}`);
    };
    if (seen.has(x.id)) bad('duplicate id');
    seen.add(x.id);
    if (!SECTORS.includes(x.sector)) bad('unknown sector');
    if (!x.fields.every((f) => fieldIds.has(f))) bad('unknown field');
    const sum = x.weights.matric + x.weights.inter + x.weights.test;
    if (Math.abs(sum - 1) > 1e-9) bad(`weights add up to ${sum}, not 1`);
  }
})();