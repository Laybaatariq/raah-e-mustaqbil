/**
 * Shows what is saved for each university, straight from the database. Run from the backend folder:
 *     node scripts/universityStatus.js
 */
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import mongoose from 'mongoose';

const here = dirname(fileURLToPath(import.meta.url));
for (const line of readFileSync(resolve(here, '..', '.env'), 'utf8').split(/\r?\n/)) {
  const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
  if (m && !line.trim().startsWith('#') && process.env[m[1]] === undefined) {
    process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
}

await mongoose.connect(process.env.MONGODB_URI);
const docs = await mongoose.connection.db.collection('universitydatas').find({}).toArray();
console.log(`Documents in universitydatas: ${docs.length}\n`);

for (const d of docs) {
  const u = d.levels?.undergraduate ?? {};
  console.log(d.universityId);
  console.log('  lastMerit   :', u.lastMerit?.value ?? 'NOT SAVED');
  console.log('  weights     :', u.weights ? JSON.stringify(u.weights) : 'NOT SAVED');
  console.log('  fee         :', u.feePerSemester?.value ?? 'NOT SAVED');
  console.log('  deadline    :', u.deadline?.value ?? 'NOT SAVED');
  console.log('  fetchedAt   :', u.fetchedAt ?? '-');
  console.log('  lastError   :', u.lastError || '-');
}
await mongoose.disconnect();