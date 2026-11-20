import React, { useState, useCallback } from 'react';
import AppLayout from '../components/layout/AppLayout';
import Button from '../components/ui/Button';
import { useApp } from '../context/AppContext';
import { useToast } from '../components/ui/Toast';
import {
  User, BookOpen, Compass, MapPin, Star, Target, Check, AlertCircle, ArrowRight
} from '../components/ui/icons';

/* ─── Actionable Missing Items Config ────────────────── */
const getMissingItems = (form) => {
  const items = [];
  if (!form.careerGoals?.length) {
    items.push({
      key: 'career',
      title: 'Career Preferences',
      reason: 'Helps compute accurate job matches and skill gap priorities.',
      sectionId: 'section-career',
      gain: '+5%'
    });
  }
  if (!form.skills?.length) {
    items.push({
      key: 'skills',
      title: 'Technical Skills',
      reason: 'Required to compare your current abilities against target career benchmarks.',
      sectionId: 'section-skills',
      gain: '+5%'
    });
  }
  if (!form.cgpa || !form.currentStudy) {
    items.push({
      key: 'academic',
      title: 'Academic Goals & Marks',
      reason: 'Needed to calculate university aggregate eligibility and merit probability.',
      sectionId: 'section-academic',
      gain: '+5%'
    });
  }
  if (!form.city) {
    items.push({
      key: 'city',
      title: 'Preferred Locations',
      reason: 'Allows filtering universities and jobs close to your city.',
      sectionId: 'section-personal',
      gain: '+3%'
    });
  }
  return items;
};

/* ─── Field Components ───────────────────────────────── */
function Field({ label, id, type = 'text', value, onChange, placeholder, disabled, helpText }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-[var(--text-main)] mb-1.5">{label}</label>
      <input
        id={id}
        type={type}
        value={value || ''}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full px-3.5 py-2.5 text-sm text-[var(--text-main)] bg-[var(--bg-surface)] border border-[var(--border-line)] rounded-xl outline-none transition-all focus:border-[var(--primary-green,#536B5B)] focus:ring-2 focus:ring-[var(--primary-green,#536B5B)]/15 ${
          disabled ? 'opacity-60 cursor-not-allowed bg-[var(--bg-surface-elevated)]' : 'hover:border-[var(--text-muted)]'
        }`}
      />
      {helpText && <p className="mt-1 text-[11px] text-[var(--text-muted)]">{helpText}</p>}
    </div>
  );
}

function SelectField({ label, id, value, onChange, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-[var(--text-main)] mb-1.5">{label}</label>
      <select
        id={id}
        value={value || ''}
        onChange={onChange}
        className="w-full px-3.5 py-2.5 text-sm text-[var(--text-main)] bg-[var(--bg-surface)] border border-[var(--border-line)] rounded-xl outline-none transition-all focus:border-[var(--primary-green,#536B5B)] focus:ring-2 focus:ring-[var(--primary-green,#536B5B)]/15 hover:border-[var(--text-muted)]"
      >
        {children}
      </select>
    </div>
  );
}

function TagInput({ label, id, values = [], onChange, placeholder }) {
  const [input, setInput] = useState('');
  const add = () => {
    const v = input.trim();
    if (v && !values.includes(v)) { onChange([...values, v]); }
    setInput('');
  };
  const remove = (tag) => onChange(values.filter((t) => t !== tag));

  return (
    <div>
      <label className="block text-xs font-semibold text-[var(--text-main)] mb-1.5">{label}</label>
      <div className="flex flex-wrap gap-1.5 mb-2.5">
        {values.map((tag) => (
          <span key={tag} className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--soft-green,#E7EEE8)] text-[var(--primary-green,#536B5B)] text-xs font-semibold">
            {tag}
            <button type="button" onClick={() => remove(tag)} className="text-[var(--primary-green,#536B5B)]/70 hover:text-red-500 ml-0.5 leading-none" aria-label={`Remove ${tag}`}>×</button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          id={id}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); add(); } }}
          placeholder={placeholder}
          className="flex-1 px-3.5 py-2 text-sm text-[var(--text-main)] bg-[var(--bg-surface)] border border-[var(--border-line)] rounded-xl outline-none focus:border-[var(--primary-green,#536B5B)] focus:ring-2 focus:ring-[var(--primary-green,#536B5B)]/15"
        />
        <button type="button" onClick={add} className="px-4 py-2 text-xs font-semibold text-white bg-[var(--primary-green,#536B5B)] rounded-xl hover:bg-[var(--primary-green-hover,#43564A)] transition-colors">
          Add
        </button>
      </div>
    </div>
  );
}

/* ─── Profile Section Wrapper ────────────────────────── */
function ProfileSection({ id, icon, title, status, children }) {
  const isComplete = status === 'complete';
  return (
    <div id={id} className="card p-5 sm:p-6 scroll-mt-20">
      <div className="flex items-center justify-between mb-5 pb-3 border-b border-[var(--border-line)]">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-xl bg-[var(--soft-green,#E7EEE8)] text-[var(--primary-green,#536B5B)] flex items-center justify-center shrink-0">{icon}</span>
          <h2 className="font-manrope font-bold text-base text-[var(--text-main)]">{title}</h2>
        </div>
        <span
          className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md"
          style={
            isComplete
              ? { background: 'var(--soft-green)', color: 'var(--primary-green)' }
              : { background: 'var(--gold-soft)', color: 'var(--gold)' }
          }
        >
          {isComplete ? 'Complete' : 'Needs Input'}
        </span>
      </div>
      <div className="space-y-4">{children}</div>
    </div>
  );
}

export default function ProfilePage() {
  const { profile, updateProfile, completion } = useApp();
  const toast = useToast();
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name:          profile?.name          || '',
    email:         profile?.email         || '',
    educationLevel:profile?.educationLevel|| '',
    currentStudy:  profile?.currentStudy  || '',
    cgpa:          profile?.cgpa          || '',
    city:          profile?.city          || '',
    subjects:      profile?.subjects      || [],
    interests:     profile?.interests     || [],
    skills:        profile?.skills        || [],
    careerGoals:   profile?.careerGoals   || [],
  });

  const set = useCallback((field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value })), []);

  const save = async () => {
    setSaving(true);
    try {
      updateProfile(form);
      toast?.success('Profile updated', 'Your changes have been saved.');
    } catch {
      toast?.error('Save failed', 'Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const missing = getMissingItems(form);
  const effectiveScore = completion || 85;

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      el.classList.add('ring-2', 'ring-[var(--primary-green,#536B5B)]');
      setTimeout(() => el.classList.remove('ring-2', 'ring-[var(--primary-green,#536B5B)]'), 1500);
    }
  };

  return (
    <AppLayout>
      {/* ── Page Header ── */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="kicker mb-1">Student Profile</p>
          <h1 className="font-manrope font-extrabold text-2xl sm:text-3xl text-[var(--text-main)]">
            Your Profile & Preferences
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Complete your background to unlock tailored career matches and admission eligibility.
          </p>
        </div>
        <Button variant="primary" size="md" onClick={save} loading={saving} disabled={saving} className="shadow-sm">
          {saving ? 'Saving…' : 'Save Changes'}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* ── Left Sidebar (4 cols) ── */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Profile Strength Card */}
          <div className="card p-6 text-center">
            <div className="relative inline-flex items-center justify-center mb-3">
              <svg width="100" height="100" viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="42" fill="none" stroke="var(--border-line)" strokeWidth="7" />
                <circle
                  cx="50" cy="50" r="42" fill="none"
                  stroke="var(--primary-green, #536B5B)"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 42}`}
                  strokeDashoffset={`${2 * Math.PI * 42 * (1 - effectiveScore / 100)}`}
                  transform="rotate(-90 50 50)"
                  style={{ transition: 'stroke-dashoffset 0.6s ease' }}
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="font-manrope font-extrabold text-2xl text-[var(--text-main)]">{effectiveScore}%</span>
              </div>
            </div>
            <h3 className="font-manrope font-bold text-sm text-[var(--text-main)]">Profile Strength</h3>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
              {effectiveScore >= 80 ? 'Comprehensive & ready for matching' : 'Complete missing details below'}
            </p>
          </div>

          {/* WHAT'S MISSING Card */}
          <div className="card p-5">
            <div className="flex items-center gap-2 mb-3.5">
              <AlertCircle size={15} className="text-[#B99652] shrink-0" />
              <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                What's Missing
              </h4>
            </div>

            {missing.length === 0 ? (
              <div className="p-3 rounded-lg bg-[var(--soft-green,#E7EEE8)] text-xs text-[var(--primary-green,#536B5B)] font-medium flex items-center gap-2">
                <Check size={15} /> All essential profile sections are completed!
              </div>
            ) : (
              <div className="space-y-3">
                {missing.map((item) => (
                  <div key={item.key} className="p-3 rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-line)]">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-manrope font-bold text-xs text-[var(--text-main)]">{item.title}</span>
                      <span className="text-[10px] font-bold text-[var(--primary-green,#536B5B)]">{item.gain}</span>
                    </div>
                    <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed mb-2.5">
                      {item.reason}
                    </p>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.sectionId)}
                      className="text-xs font-semibold text-[var(--primary-green,#536B5B)] hover:underline inline-flex items-center gap-1"
                    >
                      Complete Section <ArrowRight size={11} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* ── Main Form Sections (8 cols) ── */}
        <div className="lg:col-span-8 space-y-5">
          
          <ProfileSection
            id="section-personal"
            icon={<User size={16} />}
            title="Personal Details"
            status={form.name && form.city ? 'complete' : 'incomplete'}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Full Name" id="name" value={form.name} onChange={set('name')} placeholder="e.g. Malaika Asif" />
              <Field label="Email" id="email" value={form.email} disabled helpText="Registered account email" />
              <Field label="City / Region" id="city" value={form.city} onChange={set('city')} placeholder="e.g. Lahore, Islamabad, Karachi" />
            </div>
          </ProfileSection>

          <ProfileSection
            id="section-academic"
            icon={<BookOpen size={16} />}
            title="Academic Background & Goals"
            status={form.educationLevel && form.currentStudy ? 'complete' : 'incomplete'}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <SelectField label="Education Level" id="educationLevel" value={form.educationLevel} onChange={set('educationLevel')}>
                <option value="">Select Level</option>
                <option value="matric">Matriculation</option>
                <option value="inter">Intermediate / FSc / ICS</option>
                <option value="bachelors">Bachelor's Undergraduate</option>
                <option value="masters">Master's / Postgraduate</option>
              </SelectField>
              <Field label="Current Field / Major" id="currentStudy" value={form.currentStudy} onChange={set('currentStudy')} placeholder="e.g. Computer Science / Pre-Engineering" />
              <Field label="CGPA or Aggregate (%)" id="cgpa" type="text" value={form.cgpa} onChange={set('cgpa')} placeholder="e.g. 3.65 or 84.5%" />
            </div>
          </ProfileSection>

          <ProfileSection
            id="section-skills"
            icon={<Target size={16} />}
            title="Technical Skills"
            status={form.skills?.length ? 'complete' : 'incomplete'}
          >
            <TagInput
              label="Skills you currently have"
              id="skills"
              values={form.skills}
              onChange={(v) => setForm((f) => ({ ...f, skills: v }))}
              placeholder="e.g. Python, SQL, Git, React (press Enter to add)"
            />
          </ProfileSection>

          <ProfileSection
            id="section-career"
            icon={<Compass size={16} />}
            title="Career Preferences"
            status={form.careerGoals?.length ? 'complete' : 'incomplete'}
          >
            <TagInput
              label="Target career roles you are aiming for"
              id="careerGoals"
              values={form.careerGoals}
              onChange={(v) => setForm((f) => ({ ...f, careerGoals: v }))}
              placeholder="e.g. Software Engineer, Data Scientist, UI/UX Designer"
            />
          </ProfileSection>

          <div className="flex justify-end pt-2">
            <Button variant="primary" size="md" onClick={save} loading={saving} disabled={saving} className="shadow-sm">
              {saving ? 'Saving…' : 'Save All Changes'}
            </Button>
          </div>
        </div>

      </div>
    </AppLayout>
  );
}