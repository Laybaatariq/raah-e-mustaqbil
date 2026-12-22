import { Application } from '../models/Application.js';
import { Notification } from '../models/Notification.js';
import { User } from '../models/User.js';
import { getUniversities } from './universityData.js';

const REMINDER_DAYS = new Set([7, 3, 1, 0]);
const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_DEADLINE_AGE_MS = 14 * DAY_MS;

async function saveNotification(notification) {
  try {
    return await Notification.findOneAndUpdate(
      { user: notification.user, key: notification.key },
      { $setOnInsert: { ...notification, readAt: null } },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    ).lean();
  } catch (error) {
    if (error.code !== 11000) throw error;
    const existing = await Notification.findOne({
      user: notification.user,
      key: notification.key,
    }).lean();
    if (!existing) throw error;
    return existing;
  }
}

export async function createLearningUpdate({ userId, key, title, message, link = '/admissions' }) {
  const user = await User.findById(userId).select('settings').lean();
  if (!user || user.settings?.notifications?.emailUpdates === false) return null;

  return saveNotification({
    user: userId,
    key,
    category: 'learning_update',
    title,
    message,
    link,
  });
}

function daysUntil(date, today) {
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return null;
  const deadline = new Date(`${date}T00:00:00.000Z`);
  if (Number.isNaN(deadline.getTime()) || deadline.toISOString().slice(0, 10) !== date) return null;
  return Math.round((deadline.getTime() - today.getTime()) / DAY_MS);
}

async function createApplicationReminders(userId, now) {
  const [applications, universities] = await Promise.all([
    Application.find({ user: userId, stage: { $ne: 'decided' } })
      .select('universityId programName')
      .lean(),
    getUniversities(),
  ]);
  const universityById = new Map(universities.map((university) => [university.id, university]));
  const today = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));

  for (const application of applications) {
    const university = universityById.get(application.universityId);
    const level = university?.levels?.undergraduate;
    const deadline = level?.deadline;
    const fetchedAt = level?.fetchedAt ? new Date(level.fetchedAt).getTime() : NaN;
    if (!deadline || !level.evidence?.deadline || !Number.isFinite(fetchedAt)
      || now.getTime() - fetchedAt > MAX_DEADLINE_AGE_MS) continue;
    const remaining = daysUntil(deadline, today);
    if (remaining === null || !REMINDER_DAYS.has(remaining)) continue;

    const dayLabel = remaining === 0 ? 'today' : `in ${remaining} days`;
    await saveNotification({
      user: userId,
      key: `admission-deadline:${application._id}:${deadline}:${remaining}`,
      category: 'application_reminder',
      title: remaining === 0 ? 'Application deadline is today' : 'Upcoming application deadline',
      message: `${application.programName} at ${university.shortName} is due ${dayLabel}. Check the official university site before applying.`,
      link: '/admissions',
    });
  }
}

async function createWeeklyDigest(userId, now) {
  if (now.getUTCDay() !== 1) return;

  const weekStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() - 7));
  const [activeApplications, updatedThisWeek] = await Promise.all([
    Application.countDocuments({ user: userId, stage: { $ne: 'decided' } }),
    Application.countDocuments({ user: userId, updatedAt: { $gte: weekStart, $lte: now } }),
  ]);

  await saveNotification({
    user: userId,
    key: `weekly-digest:${now.toISOString().slice(0, 10)}`,
    category: 'weekly_digest',
    title: 'Your weekly study-planning digest',
    message: `You have ${activeApplications} active application${activeApplications === 1 ? '' : 's'} and ${updatedThisWeek} application update${updatedThisWeek === 1 ? '' : 's'} from the past week.`,
    link: '/admissions',
  });
}

export async function refreshUserNotifications(userId, now = new Date()) {
  const user = await User.findById(userId).select('settings').lean();
  if (!user) return;

  const preferences = user.settings?.notifications ?? {};
  const tasks = [];
  if (preferences.applicationReminders !== false) {
    tasks.push(createApplicationReminders(userId, now));
  }
  if (preferences.weeklyDigest === true) {
    tasks.push(createWeeklyDigest(userId, now));
  }
  await Promise.all(tasks);
}

export async function runNotificationSweep(now = new Date()) {
  const users = await User.find({
    $or: [
      { 'settings.notifications.applicationReminders': { $ne: false } },
      { 'settings.notifications.weeklyDigest': true },
    ],
  }).select('_id').lean();

  for (const user of users) {
    try {
      await refreshUserNotifications(user._id, now);
    } catch (error) {
      console.error(`Notification sweep failed for user ${user._id}:`, error);
    }
  }
}
