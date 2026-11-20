import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '../../components/layout/Logo';
import Button from '../../components/ui/Button';
import ChoiceGroup from '../../components/ui/ChoiceGroup';
import { Input, Select } from '../../components/ui/Input';
import { useApp } from '../../context/AppContext';
import { useToast } from '../../components/ui/Toast';
import { Check } from '../../components/ui/icons';

const stages = [
  { title: 'Where are you in your academic journey?', subtitle: 'Your stage shapes everything else we recommend.', field: 'educationLevel', type: 'choice',
    options: ['Pre-9th', 'Matric', 'Intermediate', 'University', 'Final Year', 'Graduate'] },
  { title: 'What are you studying?', subtitle: 'Tell us your stream or program.', field: 'currentStudy', type: 'select', options: {
    'Pre-9th': ['Primary / Middle school'], Matric: ['Science Group', 'General Group', 'Arts Group'],
    Intermediate: ['FSc Pre-Engineering', 'FSc Pre-Medical', 'ICS', 'ICom', 'FA / Humanities'],
    University: ['BS Computer Science', 'BS Software Engineering', 'BS Business', 'Other'],
    'Final Year': ['BS Computer Science', 'BS Software Engineering', 'Other'],
    Graduate: ['Recently graduated', 'Looking for first job'] } },
  { title: 'What interests you?', subtitle: 'Pick up to four areas that genuinely draw your attention.', field: 'interests', type: 'multi',
    options: ['Coding & technology', 'Science & research', 'Business & finance', 'Arts & design', 'Medicine & healthcare', 'Teaching', 'Engineering & building', 'Writing & media', 'Public service'] },
  { title: 'What are your career goals?', subtitle: 'Choose up to three directions.', field: 'careerGoals', type: 'multi',
    options: ['Software Engineer', 'Data Scientist', 'AI Engineer', 'UI/UX Designer', 'Chartered Accountant', 'Doctor', 'Entrepreneur', 'Researcher / Lecturer', 'Undecided'] },
  { title: 'Where do you prefer to study?', subtitle: 'Cities and budget preferences help us shortlist universities.', field: 'preferences', type: 'preferences' },
];

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { updateProfile } = useApp();
  const toast = useToast();

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({ educationLevel: '', currentStudy: '', interests: [], careerGoals: [], city: '', budget: '' });
  const [done, setDone] = useState(false);

  const isComplete = () => {
    const s = stages[step];
    if (s.type === 'choice' || s.type === 'select') return answers[s.field] !== '';
    if (s.type === 'multi') return (answers[s.field]?.length || 0) > 0;
    return true;
  };

  const next = () => {
    if (!isComplete()) { toast.warning('Almost there', 'Please answer to continue.'); return; }
    if (step < stages.length - 1) setStep((s) => s + 1);
    else finish();
  };

  const back = () => { if (step > 0) setStep((s) => s - 1); };

  const finish = () => {
    updateProfile({
      educationLevel: answers.educationLevel,
      currentStudy: answers.currentStudy,
      interests: answers.interests,
      careerGoals: answers.careerGoals,
      preferredCities: answers.city ? [answers.city] : [],
      budget: answers.budget || 'mid',
    });
    setDone(true);
    setTimeout(() => navigate('/dashboard'), 1400);
  };

  const s = stages[step];

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-main)' }}>
      <header
        className="h-16 border-b flex items-center px-4 sm:px-8 backdrop-blur"
        style={{
          background: 'color-mix(in srgb, var(--bg-surface) 90%, transparent)',
          borderColor: 'var(--border-line)',
        }}
      >
        <Logo size={30} />
        <div className="flex-1" />
        <span className="text-xs font-bold text-muted">{`0${step + 1} / 05`}</span>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-2xl">
          <div className="h-1 bg-line rounded-full overflow-hidden mb-8">
            <motion.div className="h-full bg-sage rounded-full" initial={{ width: '0%' }} animate={{ width: `${((step + 1) / 5) * 100}%` }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} />
          </div>

          <AnimatePresence mode="wait">
            {done ? (
              <motion.div key="done" className="text-center py-12" initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
                <span className="w-16 h-16 rounded-full bg-success text-white flex items-center justify-center mx-auto mb-5"><Check size={30} /></span>
                <h1 className="font-manrope font-extrabold text-3xl text-forest">Your path is ready.</h1>
                <p className="text-muted mt-3">Taking you to your dashboard…</p>
              </motion.div>
            ) : (
              <motion.div key={step} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.25 }}>
                <p className="kicker mb-3">{`Step 0${step + 1} of 5`}</p>
                <h1 className="font-manrope font-extrabold text-2xl sm:text-3xl text-forest text-balance mb-2">{s.title}</h1>
                <p className="text-muted mb-7">{s.subtitle}</p>
                {s.type === 'choice' && (
                  <ChoiceGroup options={s.options.map((o) => ({ value: o, label: o }))} value={answers[s.field]} onChange={(v) => setAnswers((a) => ({ ...a, [s.field]: v }))} columns={2} size="lg" />
                )}

                {s.type === 'select' && (
                  <Select label="Your stream or program" value={answers[s.field]} onChange={(e) => setAnswers((a) => ({ ...a, [s.field]: e.target.value }))}>
                    <option value="">Select an option…</option>
                    {(s.options[answers.educationLevel] || s.options['University']).map((o) => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </Select>
                )}

                {s.type === 'multi' && (
                  <ChoiceGroup multi options={s.options.map((o) => ({ value: o, label: o }))} value={answers[s.field]} onChange={(v) => setAnswers((a) => ({ ...a, [s.field]: v }))} columns={2} />
                )}

                {s.type === 'preferences' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Select label="Preferred city" value={answers.city} onChange={(e) => setAnswers((a) => ({ ...a, city: e.target.value }))}>
                      <option value="">Any city</option>
                      {['Lahore', 'Islamabad', 'Karachi', 'Rawalpindi', 'Faisalabad', 'Multan', 'Peshawar'].map((c) => <option key={c} value={c}>{c}</option>)}
                    </Select>
                    <Select label="Annual budget" value={answers.budget} onChange={(e) => setAnswers((a) => ({ ...a, budget: e.target.value }))}>
                      <option value="low">Under PKR 100,000</option>
                      <option value="mid">PKR 100,000 – 300,000</option>
                      <option value="high">PKR 300,000+</option>
                    </Select>
                    <div className="sm:col-span-2">
                      <Input label="Anything else we should know?" placeholder="Optional" value={answers.notes || ''} onChange={(e) => setAnswers((a) => ({ ...a, notes: e.target.value }))} />
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between mt-10">
                  <Button variant="ghost" size="md" onClick={back} disabled={step === 0}>Back</Button>
                  <Button variant="primary" size="lg" onClick={next}>{step === stages.length - 1 ? 'Finish' : 'Continue'}</Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}