import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import PageHeader from '../../components/ui/PageHeader';
import NavIcon from '../../components/layout/NavIcon';
import { useToast } from '../../components/ui/Toast';
import { notificationsAPI } from '../../services/api';

const categoryLabels = {
  learning_update: 'Admission tracker',
  application_reminder: 'Deadline reminder',
  weekly_digest: 'Weekly digest',
};

function notificationDate(value) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}

export default function NotificationsPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const [items, setItems] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updating, setUpdating] = useState(false);

  const loadNotifications = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await notificationsAPI.list();
      setItems(data.items);
      setUnreadCount(data.unreadCount);
    } catch (err) {
      setError(err.response?.data?.error || 'Could not load notifications. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const markAllRead = async () => {
    setUpdating(true);
    try {
      await notificationsAPI.markAllRead();
      const readAt = new Date().toISOString();
      setItems((current) => current.map((item) => ({ ...item, readAt: item.readAt || readAt })));
      setUnreadCount(0);
      window.dispatchEvent(new Event('notifications:updated'));
    } catch (err) {
      toast.error('Could not update notifications', err.response?.data?.error || 'Please try again.');
    } finally {
      setUpdating(false);
    }
  };

  const openNotification = async (item) => {
    if (!item.readAt) {
      try {
        await notificationsAPI.markRead(item.id);
        setItems((current) => current.map((notification) => (
          notification.id === item.id
            ? { ...notification, readAt: new Date().toISOString() }
            : notification
        )));
        setUnreadCount((count) => Math.max(0, count - 1));
        window.dispatchEvent(new Event('notifications:updated'));
      } catch (err) {
        toast.error('Could not update notification', err.response?.data?.error || 'Please try again.');
        return;
      }
    }
    navigate(item.link);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <PageHeader
        kicker="Your workspace"
        title="Notifications"
        subtitle="Application updates, verified deadline reminders and your weekly progress digest."
        actions={unreadCount > 0 && (
          <Button variant="secondary" size="sm" onClick={markAllRead} loading={updating}>
            Mark all read
          </Button>
        )}
      />

      {loading ? (
        <p className="py-10 text-center text-sm text-[var(--text-secondary)]" role="status">Loading notifications…</p>
      ) : error ? (
        <Card className="p-6 text-center">
          <p className="text-sm text-[var(--danger)]" role="alert">{error}</p>
          <Button variant="secondary" size="sm" className="mt-4" onClick={loadNotifications}>Try again</Button>
        </Card>
      ) : items.length === 0 ? (
        <Card className="p-10 text-center">
          <span className="mx-auto w-12 h-12 rounded-full flex items-center justify-center bg-[var(--soft-green)] text-[var(--primary-green)]">
            <NavIcon name="bell" size={20} />
          </span>
          <h2 className="mt-4 font-manrope font-bold text-base text-[var(--text-main)]">You’re all caught up</h2>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">New tracker updates and upcoming verified deadlines will appear here.</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <Card key={item.id} className={`p-0 overflow-hidden ${item.readAt ? '' : 'border-l-4 border-l-[var(--primary-green)]'}`}>
              <button
                type="button"
                onClick={() => openNotification(item)}
                className="w-full p-4 sm:p-5 text-left hover:bg-[var(--bg-surface-elevated)] transition-colors"
              >
                <span className="flex items-start gap-3">
                  <span className="mt-0.5 w-9 h-9 rounded-lg flex items-center justify-center shrink-0 bg-[var(--soft-green)] text-[var(--primary-green)]">
                    <NavIcon name={item.category === 'application_reminder' ? 'calendarClock' : 'bell'} size={16} />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-semibold text-sm text-[var(--text-main)]">{item.title}</span>
                      {!item.readAt && <span className="w-2 h-2 rounded-full bg-[var(--primary-green)]" aria-label="Unread" />}
                    </span>
                    <span className="block mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">{item.message}</span>
                    <span className="flex flex-wrap gap-x-3 mt-2 text-[11px] text-[var(--text-muted)]">
                      <span>{categoryLabels[item.category] || 'Update'}</span>
                      <time dateTime={item.createdAt}>{notificationDate(item.createdAt)}</time>
                    </span>
                  </span>
                  <NavIcon name="chevronRight" size={15} className="mt-2 shrink-0 text-[var(--text-muted)]" />
                </span>
              </button>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
