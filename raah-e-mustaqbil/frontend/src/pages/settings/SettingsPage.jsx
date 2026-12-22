import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import PageHeader from '../../components/ui/PageHeader';
import { useToast } from '../../components/ui/Toast';
import NavIcon from '../../components/layout/NavIcon';
import { settingsAPI } from '../../services/api';

const defaults = {
  theme: 'light',
  notifications: {
    emailUpdates: true,
    applicationReminders: true,
    weeklyDigest: false,
  },
};

const themeOptions = [
  { value: 'light', label: 'Light', description: 'A bright, calm workspace', icon: 'sun' },
  { value: 'dark', label: 'Dark', description: 'Easy on the eyes after hours', icon: 'moon' },
  { value: 'system', label: 'System', description: 'Follow your device setting', icon: 'monitor' },
];

const notificationOptions = [
  {
    key: 'emailUpdates',
    title: 'Admission tracker updates',
    description: 'Get an in-app update when you add an application or change its stage.',
  },
  {
    key: 'applicationReminders',
    title: 'Application reminders',
    description: 'Get reminders for verified admission deadlines on applications in your tracker.',
  },
  {
    key: 'weeklyDigest',
    title: 'Weekly application digest',
    description: 'A Monday summary of your active applications and recent progress.',
  },
];

export default function SettingsPage() {
  const { user } = useAuth();
  const { setTheme } = useTheme();
  const toast = useToast();
  const [settings, setSettings] = useState(defaults);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);

  const loadSettings = async () => {
    setLoading(true);
    setLoadError('');
    try {
      const { data } = await settingsAPI.get();
      const saved = data.settings;
      setSettings(saved);
      setTheme(saved.theme);
    } catch (error) {
      setLoadError(error.response?.data?.error || 'Could not load your settings. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  const updateNotification = (key, value) => {
    setSettings((current) => ({
      ...current,
      notifications: { ...current.notifications, [key]: value },
    }));
  };

  const saveSettings = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      const { data } = await settingsAPI.update(settings);
      setSettings(data.settings);
      setTheme(data.settings.theme);
      toast.success('Settings saved', 'Your preferences have been updated.');
    } catch (error) {
      toast.error('Could not save settings', error.response?.data?.error || 'Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <PageHeader
        kicker="Your workspace"
        title="Settings"
        subtitle="Make Raah-e-Mustaqbil feel right for the way you plan and learn."
      />

      {loading ? (
        <div className="rounded-xl border p-8 text-center text-sm text-[var(--text-secondary)]"
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-line)' }}
          role="status"
        >
          Loading your preferences…
        </div>
      ) : loadError ? (
        <div className="rounded-xl border p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-line)' }}
          role="alert"
        >
          <p className="text-sm text-[var(--danger)]">{loadError}</p>
          <Button variant="secondary" size="sm" onClick={loadSettings}>Try again</Button>
        </div>
      ) : (
        <form onSubmit={saveSettings} className="space-y-5">
          <Card className="p-5 sm:p-6">
            <div className="flex items-start gap-3 mb-5">
              <span className="w-10 h-10 rounded-xl flex items-center justify-center text-[var(--primary-green)] bg-[var(--soft-green)]">
                <NavIcon name="sun" size={18} />
              </span>
              <div>
                <h2 className="font-manrope font-bold text-base text-[var(--text-main)]">Appearance</h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">Choose how your workspace looks.</p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {themeOptions.map((option) => {
                const selected = settings.theme === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    disabled={saving}
                    onClick={() => setSettings((current) => ({ ...current, theme: option.value }))}
                    aria-pressed={selected}
                    className={`rounded-xl border p-4 text-left transition-colors ${
                      selected
                        ? 'border-[var(--primary-green)] bg-[var(--soft-green)]'
                        : 'border-[var(--border-line)] hover:border-[var(--primary-green)]'
                    }`}
                    style={!selected ? { background: 'var(--bg-surface-elevated)' } : undefined}
                  >
                    <span className="flex items-center justify-between">
                      <NavIcon name={option.icon} size={17} className="text-[var(--primary-green)]" />
                      <span className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        selected ? 'border-[var(--primary-green)]' : 'border-[var(--text-muted)]'
                      }`}>
                        {selected && <span className="w-2 h-2 rounded-full bg-[var(--primary-green)]" />}
                      </span>
                    </span>
                    <span className="block mt-4 text-sm font-semibold text-[var(--text-main)]">{option.label}</span>
                    <span className="block mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">{option.description}</span>
                  </button>
                );
              })}
            </div>
          </Card>

          <Card className="p-5 sm:p-6">
            <div className="flex items-start gap-3 mb-2">
              <span className="w-10 h-10 rounded-xl flex items-center justify-center text-[var(--primary-green)] bg-[var(--soft-green)]">
                <NavIcon name="bell" size={18} />
              </span>
              <div>
                <h2 className="font-manrope font-bold text-base text-[var(--text-main)]">Notifications</h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">Choose which updates you want to receive.</p>
              </div>
            </div>
            <div className="divide-y" style={{ borderColor: 'var(--border-line)' }}>
              {notificationOptions.map((option) => (
                <label key={option.key} className="flex items-center justify-between gap-5 py-4 cursor-pointer">
                  <span>
                    <span className="block text-sm font-medium text-[var(--text-main)]">{option.title}</span>
                    <span className="block mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">{option.description}</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={settings.notifications[option.key]}
                    disabled={saving}
                    onChange={(event) => updateNotification(option.key, event.target.checked)}
                    className="h-4 w-4 shrink-0 accent-[var(--primary-green)]"
                    aria-label={option.title}
                  />
                </label>
              ))}
            </div>
            <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
              Deadline reminders use verified university dates and appear 7, 3 and 1 day before a deadline, and on the due date.
            </p>
          </Card>

          <Card className="p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <span className="w-10 h-10 rounded-xl flex items-center justify-center text-[var(--primary-green)] bg-[var(--soft-green)]">
                <NavIcon name="user" size={18} />
              </span>
              <div className="flex-1 min-w-0">
                <h2 className="font-manrope font-bold text-base text-[var(--text-main)]">Account</h2>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">Your sign-in details for this workspace.</p>
                <dl className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <dt className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">Name</dt>
                    <dd className="mt-1 text-sm font-medium text-[var(--text-main)]">{user?.name || 'Student'}</dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">Email</dt>
                    <dd className="mt-1 text-sm font-medium text-[var(--text-main)] break-all">{user?.email || 'Not available'}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </Card>

          <div className="flex justify-end pb-2">
            <Button type="submit" loading={saving}>Save preferences</Button>
          </div>
        </form>
      )}
    </div>
  );
}
