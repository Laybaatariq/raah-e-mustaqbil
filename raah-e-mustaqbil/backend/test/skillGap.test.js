import { test } from 'node:test';
import assert from 'node:assert/strict';
import { analyzeSkillGap } from '../src/services/skillGap.js';
import { skillRequirements } from '../src/data/skillRequirements.js';

const REQ = skillRequirements['software-engineer'];

const SAMPLE = [
  { name: 'Python & Programming Fundamentals', level: 85 },
  { name: 'SQL & Database Design', level: 75 },
  { name: 'Git & Collaborative Version Control', level: 80 },
  { name: 'React & Component Architecture', level: 45 },
  { name: 'Data Structures & Algorithms', level: 40 },
  { name: 'System Design & Architecture', level: 25 },
];

test('sample levels give readiness 68, the right strengths and gap order', () => {
  const r = analyzeSkillGap(REQ, SAMPLE);
  assert.equal(r.readiness, 68);
  assert.deepEqual(
    r.haveSkills.map((s) => s.name),
    ['Python & Programming Fundamentals', 'Git & Collaborative Version Control', 'SQL & Database Design']
  );
  assert.deepEqual(
    r.developSkills.map((s) => s.name),
    ['System Design & Architecture', 'Data Structures & Algorithms', 'React & Component Architecture']
  );
  assert.deepEqual(r.developSkills.map((s) => s.gap), [50, 45, 35]);
});

test('no levels gives readiness 0 and every skill is a growth area', () => {
  const r = analyzeSkillGap(REQ, []);
  assert.equal(r.readiness, 0);
  assert.equal(r.haveSkills.length, 0);
  assert.equal(r.developSkills.length, REQ.length);
});

test('all levels at 100 gives readiness 100 and no growth areas', () => {
  const all = REQ.map((r) => ({ name: r.name, level: 100 }));
  const r = analyzeSkillGap(REQ, all);
  assert.equal(r.readiness, 100);
  assert.equal(r.developSkills.length, 0);
});

test('level 70 is a strength, level 69 is a growth area', () => {
  const at70 = analyzeSkillGap(REQ, [{ name: REQ[0].name, level: 70 }]);
  const at69 = analyzeSkillGap(REQ, [{ name: REQ[0].name, level: 69 }]);
  assert.equal(at70.haveSkills.length, 1);
  assert.equal(at69.haveSkills.length, 0);
});

test('skill names match regardless of letter case and extra spaces', () => {
  const r = analyzeSkillGap(REQ, [{ name: '  python & programming fundamentals ', level: 90 }]);
  assert.equal(r.haveSkills[0].name, REQ[0].name);
});

test('a level above the target still counts as fully ready for that skill', () => {
  const r = analyzeSkillGap(REQ, [{ name: REQ[0].name, level: 100 }]);
  // only one skill is at 100% of its target; the rest are 0, so readiness is 1/6
  assert.equal(r.readiness, Math.round((1 / REQ.length) * 100));
});