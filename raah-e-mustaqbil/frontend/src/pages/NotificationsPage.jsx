import React from 'react';
import { motion } from 'framer-motion';
import AppLayout from '../components/layout/AppLayout';
import { useApp } from '../context/AppContext';
import Button from '../components/ui/Button';
import { Bell, Calendar, Check, ExternalLink, X } from '../components/ui/icons';

const categoryIcons = {
  Career: Bell,
  University: Bell,
  FYP: Bell,
  Academic: Bell,
  Jobs: Bell,
};

export default function NotificationsPage() {
  const { notifications, markAllNotificationsRead, markNotificationRead, clearNotifications } = useApp();

  const unread = notifications.filter(n => !n.read);
  const read = notifications.filter(n => n.read);

  const demoNotifications = notifications.length === 0 ? [
    {
      id: 'demo-1',
      read: false,
      category: 'University',
      title: 'Application deadline approaching',
      detail: 'FAST NUCES Spring 2026 admission closes in 5 days.',
      date: '2026-08-10',
    },
    {
      id: 'demo-2',
      read: false,
      category: 'Career',
      title: 'New recommendation available',
      detail: 'We found 3 new career paths matching your updated interests.',
      date: '2026-08-08',
    },
    {
      id: 'demo-3',
      read: true,
      category: 'Academic',
      title: 'Semester milestone reached',
      detail: 'You have completed 50% of your semester 3 roadmap.',
      date: '2026-08-05',
    },
  ] : notifications;

  const displayUnread = demoNotifications.filter(n => !n.read);
  const displayRead = demoNotifications.filter(n => n.read);

  const markAll = () => {
    demoNotifications.forEach(n => markNotificationRead(n.id));
    markAllNotificationsRead();
  };

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-sage-pale/30 rounded-lg flex items-center justify-center">
              <Bell size={20} className="text-sage" />
            </div>
            <div>
              <h1 className="font-manrope font-bold text-2xl text-forest mb-1">Notifications</h1>
              <p className="text-muted">{demoNotifications.length} total, {displayUnread.length} unread.</p>
            </div>
          </div>
          <div className="flex gap-2">
            {displayUnread.length > 0 && (
              <Button variant="ghost" size="sm" onClick={markAll}>
                Mark all as read
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={clearNotifications}>
              <X size={15} /> Clear all
            </Button>
          </div>
        </div>

        {displayUnread.length > 0 && (
          <div className="mb-8">
            <h2 className="font-manrope font-semibold text-sm text-muted uppercase tracking-wider mb-3">
              Unread
            </h2>
            <div className="space-y-3">
              {displayUnread.map(n => (
                <NotificationItem
                  key={n.id}
                  notification={n}
                  onMarkRead={() => markNotificationRead(n.id)}
                />
              ))}
            </div>
          </div>
        )}

        {displayRead.length > 0 && (
          <div>
            <h2 className="font-manrope font-semibold text-sm text-muted uppercase tracking-wider mb-3">
              Read
            </h2>
            <div className="space-y-3">
              {displayRead.map(n => (
                <NotificationItem
                  key={n.id}
                  notification={n}
                />
              ))}
            </div>
          </div>
        )}

        {demoNotifications.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-16 h-16 bg-sage-pale/30 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell size={26} className="text-sage" />
            </div>
            <h3 className="font-manrope font-semibold text-lg text-forest mb-2">No notifications yet.</h3>
            <p className="text-muted">
              We will let you know when there are updates to your recommendations.
            </p>
          </motion.div>
        )}
      </div>
    </AppLayout>
  );
}

const NotificationItem = ({ notification, onMarkRead }) => {
  const Icon = categoryIcons[notification.category] || Bell;
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`card p-4 flex items-start gap-4 ${
        !notification.read ? 'border-sage/30 border-l-2 bg-sage-pale/10' : ''
      }`}
    >
      <div className="w-10 h-10 bg-sage-pale/30 rounded-lg flex items-center justify-center shrink-0">
        <Icon size={18} className="text-sage" />
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="px-2 py-0.5 bg-sage-pale/50 text-sage text-xs font-medium rounded-full">
            {notification.category}
          </span>
          <span className="text-xs text-muted flex items-center gap-1">
            <Calendar size={11} />
            {notification.date}
          </span>
        </div>
        <h3 className="font-semibold text-forest">{notification.title}</h3>
        <p className="text-muted text-sm mt-1">{notification.detail}</p>
      </div>
      {!notification.read && onMarkRead && (
        <button
          onClick={onMarkRead}
          className="w-6 h-6 rounded-full bg-sage-pale/30 flex items-center justify-center text-sage hover:bg-sage-soft transition-colors"
          aria-label="Mark as read"
        >
          <Check size={13} />
        </button>
      )}
    </motion.div>
  );
};
