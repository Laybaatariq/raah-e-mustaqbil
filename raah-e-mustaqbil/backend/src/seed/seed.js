import { connectDB, disconnectDB } from '../config/db.js';
import { assertEnv } from '../config/env.js';
import { seedCareers } from './seedCareers.js';
import { seedUniversities } from './seedUniversities.js';

assertEnv();

try {
  await connectDB();
  const careers = await seedCareers();
  const universities = await seedUniversities();
  console.log(`Seed finished. Careers written: ${careers}; universities written: ${universities}`);
} catch (err) {
  console.error('Seed failed:', err.message);
  process.exitCode = 1;
} finally {
  await disconnectDB();
}
