import React, { useCallback, useEffect, useState } from 'react';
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
  { value: 'dark', label: 'Dark', description: 'Comfortable in low light', icon: 'moon' },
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

const settingsNav = [
  { id: 'appearance', label: 'Appearance', icon: 'sun' },
  { id: 'notifications', label: 'Notifications', icon: 'bell' },
  { id: 'account', label: 'Account', icon: 'user' },
];

function normalizeSettings(value) {
  return {
    theme: ['light', 'dark', 'system'].includes(value?.theme) ? value.theme : defaults.theme,
    notifications: {
      ...defaults.notifications,
      ...(value?.notifications ?? {}),
    },
  };
}

function SectionHeading({ icon, title, description }) {
  return (
    <div className="mb-5 flex items-start gap-3">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[var(--primary-green)]" style={{ background: 'var(--soft-green)' }}>
        <NavIcon name={icon} size={18} />
      </span>
      <div className="min-w-0">
        <h2 className="text-base font-bold text-[var(--text-main)]">{title}</h2>
        <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">{description}</p>
      </div>
    </div>
  );
}

function PreferenceSwitch({ option, checked, disabled, onChange }) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-5 py-4">
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-[var(--text-main)]">{option.title}</span>
        <span className="mt-1 block text-xs leading-relaxed text-[var(--text-secondary)]">{option.description}</span>
      </span>
      <span className="relative mt-0.5 inline-flex shrink-0">
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          onChange={(event) => onChange(event.target.checked)}
          className="peer sr-only"
          aria-label={option.title}
        />
        <span
          aria-hidden="true"
          className="relative h-6 w-11 rounded-full border transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--primary-green)] peer-checked:border-[var(--primary-green)] peer-checked:bg-[var(--primary-green)] peer-disabled:cursor-not-allowed peer-disabled:opacity-50"
          style={{ borderColor: checked ? 'var(--primary-green)' : 'var(--border-line)', background: checked ? 'var(--primary-green)' : 'var(--bg-surface-elevated)' }}
        >
          <span
            className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${checked ? 'translate-x-[22px]' : 'translate-x-0.5'}`}
          />
        </span>
      </span>
    </label>
  );
}

export default function SettingsPage() {
  const { user } = useAuth();
  const { setTheme } = useTheme();
  const toast = useToast();
  const [settings, setSettings] = useState(defaults);
  const [savedSettings, setSavedSettings] = useState(defaults);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);

  const loadSettings = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const { data } = await settingsAPI.get();
      const next = normalizeSettings(data.settings);
      setSettings(next);
      setSavedSettings(next);
      setTheme(next.theme);
    } catch (error) {
      setLoadError(error.response?.data?.error || 'Could not load your settings. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [setTheme]);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const isDirty = JSON.stringify(settings) !== JSON.stringify(savedSettings);

  const updateNotification = (key, value) => {
    setSettings((current) => ({
      ...current,
      notifications: { ...current.notifications, [key]: value },
    }));
  };

  const saveSettings = async (event) => {
    event.preventDefault();
    if (!isDirty || saving) return;

    setSaving(true);
    try {
      const { data } = await settingsAPI.update(settings);
      const next = normalizeSettings(data.settings);
      setSettings(next);
      setSavedSettings(next);
      setTheme(next.theme);
      toast.success('Settings saved', 'Your preferences have been updated.');
    } catch (error) {
      toast.error('Could not save settings', error.response?.data?.error || 'Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        kicker="Your workspace"
        title="Settings"
        subtitle="Personalize how Raah-e-Mustaqbil looks and the updates you receive."
        className="mb-6"
      />

      {loading ? (
        <div className="rounded-2xl border p-8 text-center text-sm text-[var(--text-secondary)]" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-line)' }} role="status">
          Loading your preferences…
        </div>
      ) : loadError ? (
        <div className="flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6" style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-line)' }} role="alert">
          <div>
            <p className="text-sm font-semibold text-[var(--text-main)]">Settings could not be loaded</p>
            <p className="mt-1 text-sm text-[var(--danger)]">{loadError}</p>
          </div>
          <Button variant="secondary" size="sm" onClick={loadSettings}>Try again</Button>
        </div>
      ) : (
        <form onSubmit={saveSettings}>
          <div className="grid gap-5 lg:grid-cols-[220px_minmax(0,1fr)] lg:items-start">
            <nav
              aria-label="Settings sections"
              className="flex gap-1 overflow-x-auto rounded-xl border p-1 lg:sticky lg:top-5 lg:flex-col lg:overflow-visible"
              style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-line)' }}
            >
              {settingsNav.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-main)] sm:text-sm"
                >
                  <NavIcon name={item.icon} size={15} />
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="min-w-0 space-y-5">
              <Card id="appearance" className="scroll-mt-6 p-5 sm:p-6">
                <SectionHeading
                  icon="sun"
                  title="Appearance"
                  description="Choose the theme that feels comfortable for your workspace. Changes apply after saving."
                />
                <fieldset disabled={saving} className="grid gap-3 sm:grid-cols-3">
                  <legend className="sr-only">Choose a theme</legend>
                  {themeOptions.map((option) => {
                    const selected = settings.theme === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setSettings((current) => ({ ...current, theme: option.value }))}
                        aria-pressed={selected}
                        className="min-h-[132px] rounded-xl border p-4 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--primary-green)]"
                        style={{
                          borderColor: selected ? 'var(--primary-green)' : 'var(--border-line)',
                          background: selected ? 'var(--soft-green)' : 'var(--bg-surface)',
                        }}
                      >
                        <span className="flex items-center justify-between">
                          <NavIcon name={option.icon} size={18} className="text-[var(--primary-green)]" />
                          <span className="flex h-4 w-4 items-center justify-center rounded-full border" style={{ borderColor: selected ? 'var(--primary-green)' : 'var(--text-muted)' }}>
                            {selected && <span className="h-2 w-2 rounded-full" style={{ background: 'var(--primary-green)' }} />}
                          </span>
                        </span>
                        <span className="mt-4 block text-sm font-semibold text-[var(--text-main)]">{option.label}</span>
                        <span className="mt-1 block text-xs leading-relaxed text-[var(--text-secondary)]">{option.description}</span>
                      </button>
                    );
                  })}
                </fieldset>
              </Card>

              <Card id="notifications" className="scroll-mt-6 p-5 sm:p-6">
                <SectionHeading
                  icon="bell"
                  title="Notifications"
                  description="Choose which application and progress updates are useful to you."
                />
                <div className="divide-y" style={{ borderColor: 'var(--border-line)' }}>
                  {notificationOptions.map((option) => (
                    <PreferenceSwitch
                      key={option.key}
                      option={option}
                      checked={settings.notifications[option.key]}
                      disabled={saving}
                      onChange={(checked) => updateNotification(option.key, checked)}
                    />
                  ))}
                </div>
                <div className="mt-3 flex items-start gap-2 rounded-lg p-3 text-xs leading-relaxed text-[var(--text-secondary)]" style={{ background: 'var(--bg-surface-elevated)' }}>
                  <NavIcon name="info" size={14} className="mt-0.5 shrink-0 text-[var(--text-muted)]" />
                  <p>Deadline reminders use verified university dates and appear 7, 3 and 1 day before a deadline, and on the due date.</p>
                </div>
              </Card>

              <Card id="account" className="scroll-mt-6 p-5 sm:p-6">
                <SectionHeading
                  icon="user"
                  title="Account"
                  description="Your sign-in details for this workspace."
                />
                <dl className="grid gap-4 rounded-xl border p-4 sm:grid-cols-2 sm:p-5" style={{ borderColor: 'var(--border-line)', background: 'var(--bg-surface-elevated)' }}>
                  <div className="min-w-0">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">Name</dt>
                    <dd className="mt-1.5 truncate text-sm font-medium text-[var(--text-main)]">{user?.name || 'Student'}</dd>
                  </div>
                  <div className="min-w-0">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--text-muted)]">Email</dt>
                    <dd className="mt-1.5 break-all text-sm font-medium text-[var(--text-main)]">{user?.email || 'Not available'}</dd>
                  </div>
                </dl>
              </Card>
            </div>
          </div>

          <div className="sticky bottom-0 z-10 mt-5 border-t backdrop-blur-md" style={{ borderColor: 'var(--border-line)', background: 'var(--bg-surface)' }}>
            <div className="mx-auto flex max-w-6xl flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[var(--text-secondary)]" aria-live="polite">
                {isDirty ? 'You have unsaved changes.' : 'Your preferences are up to date.'}
              </p>
              <div className="flex gap-2 sm:justify-end">
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  disabled={!isDirty || saving}
                  onClick={() => setSettings(savedSettings)}
                  className="flex-1 sm:flex-none"
                >
                  Discard
                </Button>
                <Button type="submit" size="sm" loading={saving} disabled={!isDirty} className="flex-1 sm:flex-none">
                  Save changes
                </Button>
              </div>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
