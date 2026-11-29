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

test('no answers stays neutral (fit 50), so the base only nudges the score', () => {
  // 0.85 * 50 + 0.15 * 70 = 52.5 -> 53
  assert.equal(scoreCareer(tech, {}).score, 53);
});

test('full tech answers give 22 points, fit 73, score 73', () => {
  // subjects +8, work +6, coding +3, future +3, Excellent +2 = 22 -> fit 73
  // 0.85 * 73 + 0.15 * 70 = 72.55 -> 73
  const { score, reasons } = scoreCareer(tech, TECH_ANSWERS);
  assert.equal(score, 73);
  assert.equal(reasons.length, 4);
});

test('a career outside the answers gets a low fit, whatever its base match', () => {
  const doctorBase = { field: 'Healthcare', match: 99 };
  const { fit } = scoreCareer(doctorBase, { subjects: ['Mathematics'], work: 'Building and creating things' });
  assert.equal(fit, 0);
});

test('Average and "Working to improve" give the same result', () => {
  const arts = { field: 'Arts', match: 60 };
  assert.equal(
    scoreCareer(arts, { results: 'Average (55% – 65%)' }).score,
    scoreCareer(arts, { results: 'Working to improve' }).score
  );
});

test('a higher base match alone does not beat a better fit', () => {
  const strongBase = { field: 'Arts', match: 94 };
  const goodFit = { field: 'Healthcare', match: 72 };
  const answers = { subjects: ['Chemistry', 'Biology'], work: 'Helping people directly' };
  assert.ok(scoreCareer(goodFit, answers).score > scoreCareer(strongBase, answers).score);
});

test('unmapped subjects and unknown answers add nothing to fit', () => {
  const { fit } = scoreCareer(tech, { subjects: ['English', 'Gardening'], results: 'Unknown' });
  assert.equal(fit, 0);
});