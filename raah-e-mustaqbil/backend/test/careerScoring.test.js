import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scoreCareer } from '../src/services/careerScoring.js';

const tech = { field: 'Technology', match: 70 };
const TECH_ANSWERS = {
  subjects: ['Mathematics', 'Computer Science'],
  results: 'Excellent (85%+)',
  work: 'Building and creating things',
  outside: ['Coding & technology'],
  future: 'Working abroad with global opportunities',
};

test('no answers returns the base match unchanged', () => {
  assert.equal(scoreCareer(tech, {}).score, 70);
});

test('full tech answers add every rule once', () => {
  // subjects +4 +4, work +6, coding hobby +3, future +3, Excellent +2 = +22
  const { score, reasons } = scoreCareer(tech, TECH_ANSWERS);
  assert.equal(score, 92);
  assert.ok(reasons.length >= 4, 'one reason per rule that fired');
});

test('Average and "Working to improve" both subtract 3', () => {
  const arts = { field: 'Arts', match: 60 };
  assert.equal(scoreCareer(arts, { results: 'Average (55% – 65%)' }).score, 57);
  assert.equal(scoreCareer(arts, { results: 'Working to improve' }).score, 57);
});

test('score never drops below 40', () => {
  const weak = { field: 'Arts', match: 10 };
  assert.equal(scoreCareer(weak, { results: 'Average (55% – 65%)' }).score, 40);
});

test('score never goes above 98', () => {
  const strong = { field: 'Technology', match: 99 };
  assert.equal(scoreCareer(strong, TECH_ANSWERS).score, 98);
});

test('unmapped subjects and unknown answers add nothing', () => {
  const { score } = scoreCareer(tech, { subjects: ['English', 'Gardening'], results: 'Unknown' });
  assert.equal(score, 70);
});

test('future answer only counts when the career field matches', () => {
  const arts = { field: 'Arts', match: 60 };
  assert.equal(scoreCareer(arts, { future: 'Working abroad with global opportunities' }).score, 60);
});