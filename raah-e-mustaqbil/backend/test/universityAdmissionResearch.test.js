import test from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateInterEligibility,
  extractOfficialAdmissionInfo,
  filterOfficialUniversityResults,
} from '../src/utils/universityAdmissionResearch.js';

test('only accepts HTTPS search results on the official university domain', () => {
  const results = [
    { url: 'https://admissions.nu.edu.pk/programs', title: 'Admissions', content: '' },
    { url: 'https://nu.edu.pk.attacker.example/admissions', title: 'Fake', content: '' },
    { url: 'http://nu.edu.pk/admissions', title: 'Insecure', content: '' },
  ];

  assert.deepEqual(filterOfficialUniversityResults(results, 'nu.edu.pk'), [results[0]]);
});

test('extracts an explicit Inter minimum and compares marks as a percentage', () => {
  const info = extractOfficialAdmissionInfo({
    eligibilityResults: [{
      url: 'https://nu.edu.pk/admissions',
      title: 'Eligibility',
      content: 'Minimum eligibility is 50% marks in HSSC for admission.',
    }],
    testDateResults: [],
    now: new Date('2026-01-01T00:00:00Z'),
  });

  assert.equal(info.minimumInterPercent, 50);
  assert.equal(evaluateInterEligibility(info, 550).interPercentage, 50);
  assert.equal(evaluateInterEligibility(info, 550).eligibilityStatus, 'meets-minimum');
  assert.equal(evaluateInterEligibility(info, 549).eligibilityStatus, 'below-minimum');
});

test('does not make an eligibility verdict when official results conflict', () => {
  const info = extractOfficialAdmissionInfo({
    eligibilityResults: [{
      url: 'https://nu.edu.pk/admissions',
      title: 'Eligibility',
      content: 'Minimum HSSC requirement is 50%. Minimum Inter requirement is 55%.',
    }],
    testDateResults: [],
  });

  assert.equal(info.criteriaConflict, true);
  assert.equal(info.minimumInterPercent, null);
  assert.equal(evaluateInterEligibility(info, 900).eligibilityStatus, 'unknown');
});

test('does not confuse an entry-test percentage with the Inter minimum', () => {
  const info = extractOfficialAdmissionInfo({
    eligibilityResults: [{
      url: 'https://nu.edu.pk/admissions',
      title: 'Eligibility',
      content: 'Minimum 50% marks in HSSC and minimum 60% in the entry test.',
    }],
    testDateResults: [],
  });

  assert.equal(info.minimumInterPercent, 50);
  assert.equal(info.criteriaConflict, false);
});

test('extracts an entry-test date from the official result text', () => {
  const info = extractOfficialAdmissionInfo({
    eligibilityResults: [],
    testDateResults: [{
      url: 'https://nu.edu.pk/admissions',
      title: 'Test schedule',
      content: 'The admission entry test will be held on 15 July 2027.',
    }],
    now: new Date('2026-01-01T00:00:00Z'),
  });

  assert.equal(info.entryTestDates.length, 1);
  assert.equal(info.entryTestDates[0].date, '15 July 2027');
  assert.equal(info.entryTestDates[0].status, 'upcoming');
});
