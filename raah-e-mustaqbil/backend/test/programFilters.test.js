import assert from 'node:assert/strict';
import test from 'node:test';
import { filterPrograms } from '../src/utils/programs.js';

const rows = [
  {
    id: 'ned-karachi:bs-civil',
    name: 'BS Civil Engineering',
    universityId: 'ned-karachi',
    university: 'NED',
    city: 'Karachi',
    sector: 'public',
    fields: ['engineering'],
    careers: [{ id: 'civil-engineer' }],
  },
  {
    id: 'ku-karachi:bs-physics',
    name: 'BS Physics',
    universityId: 'ku-karachi',
    university: 'KU',
    city: 'Karachi',
    sector: 'public',
    fields: ['sciences'],
    careers: [],
  },
  {
    id: 'uet-lahore:bs-civil',
    name: 'BS Civil Engineering',
    universityId: 'uet-lahore',
    university: 'UET Lahore',
    city: 'Lahore',
    sector: 'public',
    fields: ['engineering'],
    careers: [{ id: 'civil-engineer' }],
  },
];

test('filters programs to compared universities and University Match preferences', () => {
  const result = filterPrograms(rows, {
    universities: 'ned-karachi,ku-karachi',
    city: 'Karachi',
    field: 'engineering',
    sector: 'public',
  });

  assert.deepEqual(result.map((program) => program.id), ['ned-karachi:bs-civil']);
});

test('an unknown comparison university does not fall back to all programs', () => {
  assert.deepEqual(filterPrograms(rows, { universities: 'unknown-university' }), []);
});
