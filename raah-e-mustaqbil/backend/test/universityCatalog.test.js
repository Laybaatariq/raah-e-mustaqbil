import assert from 'node:assert/strict';
import test from 'node:test';
import { matchUniversities, scoreUniversity, UNIVERSITY_CATALOG } from '../src/utils/universityCatalog.js';

const criteria = {
  matricMarks: 1012,
  interMarks: 948,
  entryTestPercent: 70,
  field: 'All fields',
  city: 'Any city',
  sector: 'Public & private',
  maxFeePerSemester: 180000,
};

test('scores a university using its published sample weight mix', () => {
  const fast = UNIVERSITY_CATALOG.find((university) => university.id === 'fast-nuces-lahore');
  const result = scoreUniversity(fast, criteria);

  assert.equal(result.aggregate, 78.7);
  assert.equal(result.meritGap, 6.1);
  assert.equal(result.eligibility, 'Likely eligible');
});

test('applies field, city, sector, and fee filters before returning sorted matches', () => {
  const matches = matchUniversities({
    ...criteria,
    field: 'Engineering',
    city: 'Lahore',
    sector: 'Public',
    maxFeePerSemester: 50000,
  });

  assert.deepEqual(matches.map((university) => university.id), ['uet-lahore', 'punjab-university']);
});

test('returns no matches when the fee ceiling excludes every university', () => {
  assert.deepEqual(matchUniversities({ ...criteria, maxFeePerSemester: 0 }), []);
});
