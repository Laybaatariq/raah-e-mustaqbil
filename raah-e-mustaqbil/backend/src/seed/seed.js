import { connectDB, disconnectDB } from '../config/db.js';
import { assertEnv } from '../config/env.js';
import { seedCareers } from './seedCareers.js';

assertEnv();

try {
  await connectDB();
  const count = await seedCareers();
  console.log(`Seed finished. Careers written: ${count}`);
} catch (err) {
  console.error('Seed failed:', err.message);
  process.exitCode = 1;
} finally {
  await disconnectDB();
}