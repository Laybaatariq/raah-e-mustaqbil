import app from './app.js';
import { connectDB, disconnectDB } from './config/db.js';
import { assertEnv, env } from './config/env.js';
import { runNotificationSweep } from './utils/notifications.js';

assertEnv();

try {
  await connectDB();
} catch (err) {
  console.error('MongoDB connection failed:', err.message);
  process.exit(1);
}

const server = app.listen(env.PORT, () => {
  console.log(`API running at http://localhost:${env.PORT}`);
});

const notificationSweep = () => {
  runNotificationSweep().catch((err) => console.error('Notification sweep failed:', err));
};
notificationSweep();
const notificationSweepTimer = setInterval(notificationSweep, 6 * 60 * 60 * 1000);
notificationSweepTimer.unref();

// Clean shutdown: stop taking requests, then close the DB connection.
const shutdown = (signal) => {
  console.log(`${signal} received, shutting down...`);
  clearInterval(notificationSweepTimer);
  server.close(async () => {
    await disconnectDB();
    process.exit(0);
  });
};
process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

process.on('unhandledRejection', (err) => {
  console.error('Unhandled rejection:', err);
});