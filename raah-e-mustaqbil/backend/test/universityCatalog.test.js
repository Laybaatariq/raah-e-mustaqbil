import assert from 'node:assert/strict';
import test from 'node:test';
import universityRouter from '../src/routes/university.routes.js';
import {
  calculateIndicativeAggregate,
  matchUniversities,
  UNIVERSITY_CATALOG,
} from '../src/utils/universityCatalog.js';

test('university API router imports successfully', () => {
  assert.equal(typeof universityRouter, 'function');
});

test('catalog provides official URLs and contains no hard-coded admissions data', () => {
  assert.equal(UNIVERSITY_CATALOG.length, 5);
  for (const university of UNIVERSITY_CATALOG) {
    assert.ok(university.officialHost);
    assert.ok(university.officialUrl.startsWith('https://'));
    assert.equal(university.semesterFee, undefined);
    assert.equal(university.deadline, undefined);
    assert.equal(university.closingMerit, undefined);
  }
});

test('calculates an aggregate only when official weights are complete and total 100%', () => {
  const criteria = { matricMarks: 1012, interMarks: 948, entryTestPercent: 70 };
  assert.equal(
    calculateIndicativeAggregate({ matric: 10, intermediate: 40, entryTest: 50 }, criteria),
    78.7
  );
  assert.equal(
    calculateIndicativeAggregate({ matric: 10, intermediate: 40, entryTest: 40 }, criteria),
    null
  );
});

test('filters universities by field, city, and sector', () => {
  const matches = matchUniversities({
    field: 'Engineering',
    city: 'Lahore',
    sector: 'Public',
  });
  assert.deepEqual(matches.map((university) => university.id), ['punjab-university', 'uet-lahore']);
});
