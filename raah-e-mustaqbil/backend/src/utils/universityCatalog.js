export const UNIVERSITY_FIELDS = [
  'Architecture',
  'Business',
  'Computer Science',
  'Engineering',
  'Health Sciences',
];

export const UNIVERSITY_CITIES = ['Islamabad', 'Karachi', 'Lahore'];

export const UNIVERSITY_CATALOG = [
  {
    id: 'fast-nuces-lahore',
    name: 'FAST-NUCES',
    campus: 'Lahore',
    city: 'Lahore',
    sector: 'Private',
    fields: ['Computer Science', 'Engineering'],
    semesterFee: 175000,
    deadline: '5 Jul 2027',
    closingMerit: 72.6,
    weights: { matric: 0.1, intermediate: 0.4, entryTest: 0.5 },
  },
  {
    id: 'punjab-university',
    name: 'PU',
    campus: 'Lahore',
    city: 'Lahore',
    sector: 'Public',
    fields: UNIVERSITY_FIELDS,
    semesterFee: 42000,
    deadline: '25 Aug 2027',
    closingMerit: 83,
    weights: { matric: 0.2, intermediate: 0.5, entryTest: 0.3 },
  },
  {
    id: 'comsats-islamabad',
    name: 'COMSATS',
    campus: 'Islamabad',
    city: 'Islamabad',
    sector: 'Public',
    fields: ['Computer Science', 'Engineering', 'Business'],
    semesterFee: 115000,
    deadline: '20 Jul 2027',
    closingMerit: 74.1,
    weights: { matric: 0.1, intermediate: 0.4, entryTest: 0.5 },
  },
  {
    id: 'uet-lahore',
    name: 'UET Lahore',
    campus: 'Lahore',
    city: 'Lahore',
    sector: 'Public',
    fields: ['Engineering', 'Architecture'],
    semesterFee: 48000,
    deadline: '10 Aug 2027',
    closingMerit: 80.2,
    weights: { matric: 0.2, intermediate: 0.4, entryTest: 0.4 },
  },
  {
    id: 'ned-karachi',
    name: 'NED',
    campus: 'Karachi',
    city: 'Karachi',
    sector: 'Public',
    fields: ['Engineering', 'Computer Science', 'Architecture'],
    semesterFee: 55000,
    deadline: '1 Aug 2027',
    closingMerit: 79,
    weights: { matric: 0.1, intermediate: 0.3, entryTest: 0.6 },
  },
].map((university) => ({ ...university, dataStatus: 'sample' }));

export function scoreUniversity(university, criteria) {
  const { matric, intermediate, entryTest } = university.weights;
  const aggregate =
    (criteria.matricMarks / 1100) * 100 * matric +
    (criteria.interMarks / 1100) * 100 * intermediate +
    criteria.entryTestPercent * entryTest;
  const meritGap = aggregate - university.closingMerit;

  return {
    ...university,
    aggregate: Number(aggregate.toFixed(1)),
    meritGap: Number(meritGap.toFixed(1)),
    eligibility: meritGap >= 0 ? 'Likely eligible' : meritGap >= -5 ? 'Borderline' : 'Reach',
  };
}

export function matchUniversities(criteria) {
  return UNIVERSITY_CATALOG
    .filter((university) => (
      (criteria.field === 'All fields' || university.fields.includes(criteria.field)) &&
      (criteria.city === 'Any city' || university.city === criteria.city) &&
      (criteria.sector === 'Public & private' || university.sector === criteria.sector) &&
      university.semesterFee <= criteria.maxFeePerSemester
    ))
    .map((university) => scoreUniversity(university, criteria))
    .sort((a, b) => b.meritGap - a.meritGap || a.name.localeCompare(b.name));
}
