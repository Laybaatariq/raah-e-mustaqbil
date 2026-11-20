import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AppLayout from '../components/layout/AppLayout';
import Button from '../components/ui/Button';
import { useToast } from '../components/ui/Toast';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import {
  User, Lock, Bell, Palette, Shield, Globe, FileText, Trash2, Save, Info
} from '../components/ui/icons';

const SettingSection = ({ title, description, children, icon: Icon }) => (
  <div
    className="rounded-xl p-6 mb-6"
    style={{
      background: 'var(--bg-surface)',
      border: '1px solid var(--border-line)',
      transition: 'background-color 300ms ease, border-color 300ms ease',
    }}
  >
    <div className="flex items-start gap-3 mb-4">
      <div
        className="w-10 h-10 rounded-lg flex items-center justify-center"
        style={{ background: 'var(--soft-green)' }}
      >
        <Icon size={18} style={{ color: 'var(--primary-green)' }} />
      </div>
      <div>
        <h3 className="font-manrope font-semibold text-lg" style={{ color: 'var(--text-main)' }}>{title}</h3>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{description}</p>
      </div>
    </div>
    {children}
  </div>
);

export default function SettingsPage() {
  const { user, isDemo } = useAuth();
  const { profile } = useApp();
  const toast = useToast();
  const [activeSection, setActiveSection] = useState('account');
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    recommendations: true,
    deadlines: true,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast?.success('Settings saved', 'Your preferences have been updated.');
  };

  const handleReset = () => {
    toast?.info('Preferences reset', 'Demo mode: preferences have been reset.');
  };

  const sections = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'preferences', label: 'Preferences', icon: Palette },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy & Security', icon: Shield },
    { id: 'about', label: 'About', icon: Info },
  ];

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <h1 className="font-manrope font-bold text-2xl text-forest mb-1">Settings</h1>
          <p className="text-muted">Manage your account preferences and application settings.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar nav */}
          <nav
            className="flex lg:flex-col gap-1 rounded-lg p-1.5 lg:w-56 shrink-0"
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-line)',
              transition: 'background-color 300ms ease',
            }}
          >
            {sections.map(section => (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className="flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-all"
                style={
                  activeSection === section.id
                    ? { background: 'var(--primary-green)', color: 'var(--bg-main)' }
                    : { color: 'var(--text-muted)' }
                }
                onMouseEnter={(e) => {
                  if (activeSection !== section.id) {
                    e.currentTarget.style.color = 'var(--text-main)';
                    e.currentTarget.style.background = 'var(--soft-green)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeSection !== section.id) {
                    e.currentTarget.style.color = 'var(--text-muted)';
                    e.currentTarget.style.background = 'transparent';
                  }
                }}
              >
                <section.icon size={15} />
                {section.label}
              </button>
            ))}
          </nav>

          {/* Content */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
              >
                {activeSection === 'account' && (
                  <SettingSection
                    title="Account Information"
                    description="Your personal and academic details."
                    icon={User}
                  >
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-xs text-muted mb-1 block">Full Name</label>
                          <input
                            type="text"
                            defaultValue={profile?.name || user?.name || 'Student'}
                            className="w-full px-3 py-2 border border-line rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-sage text-sm"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-muted mb-1 block">Email</label>
                          <input
                            type="email"
                            defaultValue={profile?.email || user?.email || ''}
                            className="w-full px-3 py-2 border border-line rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-sage text-sm"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-muted mb-1 block">Degree Program</label>
                          <input
                            type="text"
                            defaultValue={profile?.currentStudy || 'Not set'}
                            className="w-full px-3 py-2 border border-line rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-sage text-sm"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-muted mb-1 block">Current Semester</label>
                          <input
                            type="number"
                            defaultValue={profile?.semester || '1'}
                            min="1"
                            className="w-full px-3 py-2 border border-line rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-sage text-sm"
                          />
                        </div>
                      </div>
                      <div className="flex justify-end">
                        <Button variant="primary" size="sm" onClick={handleSubmit}>
                          <Save size={14} /> Save changes
                        </Button>
                      </div>
                    </div>
                  </SettingSection>
                )}

                {activeSection === 'preferences' && (
                  <SettingSection
                    title="Application Preferences"
                    description="Customize how the platform works for you."
                    icon={Palette}
                  >
                    <div className="space-y-4">
                      <div>
                        <label className="text-xs text-muted mb-1 block">Education Level</label>
                        <select className="w-full px-3 py-2 border border-line rounded-md bg-white focus:outline-none focus:ring-1 focus:ring-sage text-sm">
                          <option>Matric</option>
                          <option>Intermediate</option>
                          <option selected>University</option>
                          <option>Final Year</option>
                          <option>Graduate</option>
                        </select>
                      </div>
                      <div className="flex items-center justify-between py-3 border-b border-line">
                        <div>
                          <label className="font-medium text-forest">Dark mode</label>
                          <p className="text-xs text-muted">Enable dark mode for a darker interface.</p>
                        </div>
                        <label className="relative inline-flex h-5 w-9 items-center rounded-full">
                          <input type="checkbox" className="default-checkbox h-4 w-7 rounded" />
                        </label>
                      </div>
                      <div className="flex items-center justify-between py-3">
                        <div>
                          <label className="font-medium text-forest">Reduced motion</label>
                          <p className="text-xs text-muted">Minimize animations and transitions.</p>
                        </div>
                        <label className="relative inline-flex h-5 w-9 items-center rounded-full">
                          <input type="checkbox" className="default-checkbox h-4 w-7 rounded" />
                        </label>
                      </div>
                      <div className="flex justify-end">
                        <Button variant="primary" size="sm" onClick={handleSubmit}>
                          <Save size={14} /> Save changes
                        </Button>
                      </div>
                    </div>
                  </SettingSection>
                )}

                {activeSection === 'notifications' && (
                  <SettingSection
                    title="Notification Preferences"
                    description="Control what alerts you receive and how."
                    icon={Bell}
                  >
                    <div className="space-y-3">
                      {Object.entries(notifications).map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between py-2">
                          <label className="font-medium text-forest capitalize">{key}</label>
                          <label className="relative inline-flex h-5 w-9 items-center rounded-full">
                            <input
                              type="checkbox"
                              checked={value}
                              onChange={(e) => setNotifications({ ...notifications, [key]: e.target.checked })}
                              className="default-checkbox h-4 w-7 rounded"
                            />
                          </label>
                        </div>
                      ))}
                      <div className="flex justify-end mt-4">
                        <Button variant="primary" size="sm" onClick={handleSubmit}>
                          <Save size={14} /> Save changes
                        </Button>
                      </div>
                    </div>
                  </SettingSection>
                )}

                {activeSection === 'privacy' && (
                  <SettingSection
                    title="Privacy & Security"
                    description="Manage your data and account security."
                    icon={Shield}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between py-3 border-b border-line">
                        <div className="flex items-start gap-3">
                          <Lock size={18} className="text-sage" />
                          <div>
                            <label className="font-medium text-forest">Change password</label>
                            <p className="text-xs text-muted">Update your account password.</p>
                          </div>
                        </div>
                        <Button variant="secondary" size="sm">Update</Button>
                      </div>
                      <div className="flex items-center justify-between py-3 border-b border-line">
                        <div className="flex items-start gap-3">
                          <Globe size={18} className="text-sage" />
                          <div>
                            <label className="font-medium text-forest">Data privacy</label>
                            <p className="text-xs text-muted">Control who can see your data.</p>
                          </div>
                        </div>
                        <Button variant="secondary" size="sm">Manage</Button>
                      </div>
                      <div className="flex items-center justify-between py-3">
                        <div className="flex items-start gap-3">
                          <Trash2 size={18} className="text-danger" />
                          <div>
                            <label className="font-medium text-forest">Delete account</label>
                            <p className="text-xs text-muted">Permanently delete your account and all data.</p>
                          </div>
                        </div>
                        <Button variant="secondary" size="sm" onClick={handleReset}>
                          Delete
                        </Button>
                      </div>
                    </div>
                  </SettingSection>
                )}

                {activeSection === 'about' && (
                  <SettingSection
                    title="About Raah-e-Mustaqbil AI"
                    description="Version and legal information."
                    icon={Info}
                  >
                    <div className="space-y-4 text-sm">
                      <div>
                        <span className="font-medium text-forest">Version</span>
                        <span className="text-muted ml-2">1.0.0</span>
                      </div>
                      <div>
                        <span className="font-medium text-forest">Environment</span>
                        {isDemo ? (
                          <span className="text-warning ml-2">Demonstration mode</span>
                        ) : (
                          <span className="text-success ml-2">Production</span>
                        )}
                      </div>
                      <div className="pt-2 text-xs text-muted">
                        <p>Raah-e-Mustaqbil AI is a personalization platform for Pakistani students, connecting them to the right career, university, and academic path without guesswork.</p>
                      </div>
                    </div>
                  </SettingSection>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
