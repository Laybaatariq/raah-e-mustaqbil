import { CAREERS } from './careerCatalog.js';
import { CITIES, FIELDS, SECTORS, UNIVERSITIES, UNIVERSITY_IDS } from './universityCatalog.js';

// Degree prefix at the start of a programme name, e.g. "BS Data Science" -> "BS"
const DEGREE = /^(BS|BSc|B\.Sc|BE|B\.E|BEng|BBA|B\.Com|BCom|BArch|B\.Arch|MBBS|BDS|Pharm\.D|DVM|BSN|BEd|B\.Ed|LLB|BA|MBA|MS|MSc|MPhil)\b/i;

// Programme name -> careers it can lead to. Checked against the name only, shown as "Estimated".
const RULES = [
  [/computer|software|information technology|\bIT\b|artificial intelligence|\bAI\b/i, ['software-engineer', 'data-scientist', 'cybersecurity-analyst']],
  [/data science|statistic/i, ['data-scientist', 'statistician']],
  [/electrical|electronic/i, ['electrical-engineer']],
  [/telecom/i, ['telecom-engineer']],
  [/civil|construction/i, ['civil-engineer']],
  [/mechanical/i, ['mechanical-engineer']],
  [/chemical engineering/i, ['chemical-engineer']],
  [/petroleum|oil and gas|gas engineering/i, ['petroleum-engineer']],
  [/mechatronic|robot/i, ['mechatronics-engineer']],
  [/textile/i, ['textile-engineer']],
  [/industrial/i, ['industrial-engineer']],
  [/biomedical/i, ['biomedical-engineer']],
  [/environment/i, ['environmental-engineer']],
  [/medicine|mbbs/i, ['medical-doctor']],
  [/dental|\bbds\b/i, ['dentist']],
  [/pharm/i, ['pharmacist']],
  [/nursing/i, ['nurse']],
  [/physiotherap|physical therapy/i, ['physiotherapist']],
  [/medical lab/i, ['medical-lab-technologist']],
  [/imaging|radiolog/i, ['radiology-technologist']],
  [/public health/i, ['public-health-specialist']],
  [/optomet|vision sciences/i, ['optometrist']],
  [/veterinar|\bdvm\b/i, ['veterinarian']],
  [/nutrition|dietet/i, ['nutritionist']],
  [/accounting|\bcom\b/i, ['chartered-accountant']],
  [/actuar/i, ['actuarial-analyst']],
  [/business analytic|business administration|\bbba\b/i, ['business-analyst']],
  [/finance|banking/i, ['financial-analyst', 'banker']],
  [/marketing/i, ['marketing-manager', 'digital-marketer']],
  [/human resource/i, ['hr-manager']],
  [/supply chain/i, ['supply-chain-manager']],
  [/economics/i, ['economist']],
  [/islamic/i, ['islamic-finance-specialist']],
  [/architect/i, ['architect']],
  [/fashion/i, ['fashion-designer']],
  [/interior/i, ['interior-designer']],
  [/graphic|visual communication|design/i, ['graphic-designer', 'product-designer']],
  [/journalis|mass communication|media studies/i, ['journalist']],
  [/biotech/i, ['biotechnologist']],
  [/physics|chemistry|biological|biochem|microbio/i, ['research-scientist']],
  [/agricultur|plant science/i, ['agricultural-scientist']],
  [/food/i, ['food-technologist']],
  [/geolog|earth science/i, ['geologist']],
  [/\bllb\b|\blaw\b/i, ['lawyer']],
  [/education|\bbed\b|\bb\.ed\b/i, ['teacher-educator']],
  [/psycholog/i, ['psychologist']],
  [/social work|sociology|development studies/i, ['social-development-worker']],
  [/aviation|pilot/i, ['commercial-pilot']],
  [/hospitality|tourism/i, ['hospitality-manager']],
];

const titleOf = new Map(CAREERS.map((c) => [c.id, c.title]));
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/** Builds one row per programme name found on a university website. Nothing is invented. */
export function buildPrograms(universities) {
  const rows = [];
  for (const u of universities) {
    const ug = u.levels?.undergraduate;
    for (const name of ug?.programs ?? []) {
      const degree = (name.match(DEGREE) || [])[1] ?? null;
      const careerIds = [...new Set(RULES.filter(([re]) => re.test(name)).flatMap(([, ids]) => ids))].slice(0, 3);
      const website = u.domain ? `https://${u.domain}` : null;
      rows.push({
        id: `${u.id}:${slug(name)}`,
        name,
        degree,
        universityId: u.id,
        university: u.shortName,
        city: u.city,
        sector: u.sector,
        fields: u.fields ?? [],
        website,
        sourceUrl: ug.sources?.[0] ?? website,
        lastChecked: ug.fetchedAt ?? null,
        careers: careerIds.map((id) => ({ id, title: titleOf.get(id) })),
        status: careerIds.length ? 'estimated' : 'unverified',
      });
    }
  }
  return rows;
}

export function programOptions() {
  return {
    careers: [...CAREERS].map((c) => ({ id: c.id, title: c.title })).sort((a, b) => a.title.localeCompare(b.title)),
    cities: CITIES,
    fields: FIELDS,
    sectors: SECTORS,
    universities: UNIVERSITIES.map((u) => ({ id: u.id, shortName: u.shortName })),
  };
}

export function filterPrograms(rows, { career, city, q, universities, field, sector }) {
  const text = String(q ?? '').trim().toLowerCase().slice(0, 80);
  const hasUniversityFilter = String(universities ?? '').trim().length > 0;
  const universityIds = new Set(
    String(universities ?? '')
      .split(',')
      .map((id) => id.trim())
      .filter((id) => UNIVERSITY_IDS.has(id))
      .slice(0, 3)
  );
  return rows
    .filter((r) => (!career || career === 'any' || r.careers.some((c) => c.id === career)))
    .filter((r) => (!city || city === 'any' || r.city === city))
    .filter((r) => !hasUniversityFilter || universityIds.has(r.universityId))
    .filter((r) => (!field || field === 'any' || r.fields?.includes(field)))
    .filter((r) => (!sector || sector === 'any' || r.sector === sector))
    .filter((r) => !text || `${r.name} ${r.university}`.toLowerCase().includes(text))
    .sort((a, b) => a.university.localeCompare(b.university) || a.name.localeCompare(b.name));
}