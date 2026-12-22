import { Router } from 'express';
import { Notification } from '../models/Notification.js';
import { ApiError } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { refreshUserNotifications } from '../utils/notifications.js';

const router = Router();

const toPublicNotification = (notification) => ({
  id: String(notification._id),
  category: notification.category,
  title: notification.title,
  message: notification.message,
  link: notification.link,
  readAt: notification.readAt,
  createdAt: notification.createdAt,
});

router.get(
  '/',
  asyncHandler(async (req, res) => {
    await refreshUserNotifications(req.user._id);
    const [items, unreadCount] = await Promise.all([
      Notification.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(50).lean(),
      Notification.countDocuments({ user: req.user._id, readAt: null }),
    ]);
    res.json({ items: items.map(toPublicNotification), unreadCount });
  })
);

router.get(
  '/unread-count',
  asyncHandler(async (req, res) => {
    const unreadCount = await Notification.countDocuments({ user: req.user._id, readAt: null });
    res.json({ unreadCount });
  })
);

router.patch(
  '/read-all',
  asyncHandler(async (req, res) => {
    await Notification.updateMany(
      { user: req.user._id, readAt: null },
      { $set: { readAt: new Date() } }
    );
    res.json({ ok: true });
  })
);

router.patch(
  '/:id/read',
  asyncHandler(async (req, res) => {
    if (!/^[a-f\d]{24}$/i.test(req.params.id)) throw new ApiError(404, 'Notification not found.');
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, user: req.user._id },
      { $set: { readAt: new Date() } },
      { new: true }
    ).lean();

    if (!notification) throw new ApiError(404, 'Notification not found.');
    res.json({ item: toPublicNotification(notification) });
  })
);

export default router;
