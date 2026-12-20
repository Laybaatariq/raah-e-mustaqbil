// Pakistani universities used by University Match.
//
// Holds only facts about the institutions (name, city, sector, fields, official website).
// It holds NO merit, fee, deadline or formula numbers: those are read live from each university's own website.
// Check each `domain` once before launch. Live updates only read pages from that domain.

export const FIELDS = [
  { id: 'computing', label: 'Computing & IT' },
  { id: 'engineering', label: 'Engineering' },
  { id: 'business', label: 'Business & Management' },
  { id: 'sciences', label: 'Natural Sciences' },
  { id: 'social', label: 'Social Sciences & Law' },
  { id: 'health', label: 'Medicine & Health Sciences' },
];

export const SECTORS = ['public', 'private'];
export const LEVELS = ['undergraduate', 'postgraduate'];

// Estimated aggregate minus last year's closing merit (percentage points).
export const THRESHOLDS = { likely: 1, borderline: -3 };

const u = (id, name, shortName, city, sector, fields, domain) => ({ id, name, shortName, city, sector, fields, domain });

export const UNIVERSITIES = [
  // Karachi
  u('ned-karachi', 'NED University of Engineering and Technology', 'NED', 'Karachi', 'public', ['engineering', 'computing'], 'neduet.edu.pk'),
  u('ku-karachi', 'University of Karachi', 'KU', 'Karachi', 'public', ['sciences', 'social', 'business', 'computing'], 'uok.edu.pk'),
  u('iba-karachi', 'Institute of Business Administration', 'IBA', 'Karachi', 'private', ['business', 'computing', 'social'], 'iba.edu.pk'),
  u('habib-karachi', 'Habib University', 'Habib', 'Karachi', 'private', ['computing', 'engineering', 'social'], 'habib.edu.pk'),
  u('duhs-karachi', 'Dow University of Health Sciences', 'DUHS', 'Karachi', 'public', ['health'], 'duhs.edu.pk'),
  u('aku-karachi', 'Aga Khan University', 'AKU', 'Karachi', 'private', ['health'], 'aku.edu'),
  u('ssuet-karachi', 'Sir Syed University of Engineering and Technology', 'SSUET', 'Karachi', 'private', ['engineering', 'computing', 'business'], 'ssuet.edu.pk'),
  u('duet-karachi', 'Dawood University of Engineering and Technology', 'DUET', 'Karachi', 'public', ['engineering', 'computing'], 'duet.edu.pk'),
  u('hamdard-karachi', 'Hamdard University', 'Hamdard', 'Karachi', 'private', ['health', 'business', 'computing', 'engineering'], 'hamdard.edu.pk'),
  u('iqra-karachi', 'Iqra University', 'Iqra', 'Karachi', 'private', ['business', 'computing', 'social'], 'iqra.edu.pk'),
  u('kiet-karachi', 'Karachi Institute of Economics and Technology', 'KIET', 'Karachi', 'private', ['computing', 'business', 'engineering'], 'kiet.edu.pk'),
  // Lahore
  u('pu-lahore', 'University of the Punjab', 'PU', 'Lahore', 'public', ['computing', 'engineering', 'business', 'sciences', 'social'], 'pu.edu.pk'),
  u('uet-lahore', 'University of Engineering and Technology', 'UET Lahore', 'Lahore', 'public', ['engineering', 'computing'], 'uet.edu.pk'),
  u('fast-nuces-lahore', 'FAST-NUCES', 'FAST-NUCES', 'Lahore', 'private', ['computing', 'engineering', 'business'], 'nu.edu.pk'),
  u('lums-lahore', 'Lahore University of Management Sciences', 'LUMS', 'Lahore', 'private', ['computing', 'business', 'sciences', 'social'], 'lums.edu.pk'),
  u('umt-lahore', 'University of Management and Technology', 'UMT', 'Lahore', 'private', ['business', 'computing', 'engineering', 'social', 'sciences'], 'umt.edu.pk'),
  u('uol-lahore', 'University of Lahore', 'UOL', 'Lahore', 'private', ['health', 'engineering', 'computing', 'business', 'social', 'sciences'], 'uol.edu.pk'),
  u('gcu-lahore', 'Government College University Lahore', 'GCU Lahore', 'Lahore', 'public', ['sciences', 'social', 'business', 'computing'], 'gcu.edu.pk'),
  u('fccu-lahore', 'Forman Christian College University', 'FCCU', 'Lahore', 'private', ['computing', 'business', 'sciences', 'social'], 'fccollege.edu.pk'),
  u('lcwu-lahore', 'Lahore College for Women University', 'LCWU', 'Lahore', 'public', ['sciences', 'social', 'business', 'computing'], 'lcwu.edu.pk'),
  u('itu-lahore', 'Information Technology University', 'ITU', 'Lahore', 'public', ['computing', 'engineering'], 'itu.edu.pk'),
  u('ue-lahore', 'University of Education', 'UE', 'Lahore', 'public', ['social', 'sciences', 'business', 'computing'], 'ue.edu.pk'),
  u('kemu-lahore', 'King Edward Medical University', 'KEMU', 'Lahore', 'public', ['health'], 'kemu.edu.pk'),
  // Islamabad and Rawalpindi
  u('nust-islamabad', 'National University of Sciences and Technology', 'NUST', 'Islamabad', 'public', ['engineering', 'computing', 'business', 'sciences'], 'nust.edu.pk'),
  u('comsats-islamabad', 'COMSATS University Islamabad', 'COMSATS', 'Islamabad', 'public', ['computing', 'engineering', 'business', 'sciences'], 'comsats.edu.pk'),
  u('qau-islamabad', 'Quaid-i-Azam University', 'QAU', 'Islamabad', 'public', ['sciences', 'social', 'computing', 'business'], 'qau.edu.pk'),
  u('iiu-islamabad', 'International Islamic University Islamabad', 'IIUI', 'Islamabad', 'public', ['social', 'sciences', 'computing', 'engineering', 'business'], 'iiu.edu.pk'),
  u('numl-islamabad', 'National University of Modern Languages', 'NUML', 'Islamabad', 'public', ['social', 'business', 'computing', 'sciences'], 'numl.edu.pk'),
  u('cust-islamabad', 'Capital University of Science and Technology', 'CUST', 'Islamabad', 'private', ['engineering', 'computing', 'business', 'sciences'], 'cust.edu.pk'),
  u('riphah-islamabad', 'Riphah International University', 'Riphah', 'Islamabad', 'private', ['health', 'computing', 'engineering', 'business', 'social'], 'riphah.edu.pk'),
  u('aiou-islamabad', 'Allama Iqbal Open University', 'AIOU', 'Islamabad', 'public', ['social', 'business', 'computing', 'sciences'], 'aiou.edu.pk'),
  u('fjwu-rawalpindi', 'Fatima Jinnah Women University', 'FJWU', 'Rawalpindi', 'public', ['sciences', 'social', 'business', 'computing'], 'fjwu.edu.pk'),
  u('uaar-rawalpindi', 'PMAS Arid Agriculture University', 'UAAR', 'Rawalpindi', 'public', ['sciences', 'computing', 'business'], 'uaar.edu.pk'),
  // Peshawar
  u('uop-peshawar', 'University of Peshawar', 'UoP', 'Peshawar', 'public', ['sciences', 'social', 'business', 'computing'], 'uop.edu.pk'),
  u('uetp-peshawar', 'University of Engineering and Technology Peshawar', 'UET Peshawar', 'Peshawar', 'public', ['engineering', 'computing'], 'uetpeshawar.edu.pk'),
  u('icp-peshawar', 'Islamia College University', 'ICP', 'Peshawar', 'public', ['sciences', 'social', 'business', 'computing'], 'icp.edu.pk'),
  u('kmu-peshawar', 'Khyber Medical University', 'KMU', 'Peshawar', 'public', ['health'], 'kmu.edu.pk'),
  u('imsciences-peshawar', 'Institute of Management Sciences', 'IMSciences', 'Peshawar', 'public', ['business', 'computing', 'social'], 'imsciences.edu.pk'),
  // Other cities
  u('uaf-faisalabad', 'University of Agriculture Faisalabad', 'UAF', 'Faisalabad', 'public', ['sciences', 'engineering', 'business', 'computing'], 'uaf.edu.pk'),
  u('gcuf-faisalabad', 'Government College University Faisalabad', 'GCUF', 'Faisalabad', 'public', ['sciences', 'social', 'business', 'computing'], 'gcuf.edu.pk'),
  u('ntu-faisalabad', 'National Textile University', 'NTU', 'Faisalabad', 'public', ['engineering', 'business', 'sciences', 'computing'], 'ntu.edu.pk'),
  u('bzu-multan', 'Bahauddin Zakariya University', 'BZU', 'Multan', 'public', ['sciences', 'social', 'business', 'computing', 'engineering'], 'bzu.edu.pk'),
  u('muet-jamshoro', 'Mehran University of Engineering and Technology', 'MUET', 'Jamshoro', 'public', ['engineering', 'computing'], 'muet.edu.pk'),
  u('sindh-jamshoro', 'University of Sindh', 'Sindh University', 'Jamshoro', 'public', ['sciences', 'social', 'business', 'computing'], 'usindh.edu.pk'),
  u('buitems-quetta', 'Balochistan University of Information Technology, Engineering and Management Sciences', 'BUITEMS', 'Quetta', 'public', ['engineering', 'computing', 'business', 'sciences'], 'buitms.edu.pk'),
  u('uob-quetta', 'University of Balochistan', 'UoB', 'Quetta', 'public', ['sciences', 'social', 'business', 'computing'], 'uob.edu.pk'),
  u('uettaxila', 'University of Engineering and Technology Taxila', 'UET Taxila', 'Taxila', 'public', ['engineering', 'computing'], 'uettaxila.edu.pk'),
  u('giki-topi', 'Ghulam Ishaq Khan Institute', 'GIKI', 'Topi', 'private', ['engineering', 'computing', 'business'], 'giki.edu.pk'),
  u('sukkur-iba', 'Sukkur IBA University', 'Sukkur IBA', 'Sukkur', 'public', ['business', 'computing', 'engineering', 'social'], 'iba-suk.edu.pk'),
];

export const UNIVERSITY_IDS = new Set(UNIVERSITIES.map((x) => x.id));
export const CITIES = [...new Set(UNIVERSITIES.map((x) => x.city))].sort();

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
    if (!x.fields.length || !x.fields.every((f) => fieldIds.has(f))) bad('unknown field');
    if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(x.domain)) bad('bad domain');
  }
})();