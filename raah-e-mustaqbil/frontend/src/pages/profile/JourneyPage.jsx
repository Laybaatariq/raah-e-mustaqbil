import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import Button from '../../components/ui/Button';
import ProgressBar from '../../components/ui/ProgressBar';
import { LoadingState } from '../../components/ui/LoadingState';
import { studentService } from '../../services/studentService';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import {
  Compass, GraduationCap, Calendar, FlaskConical, Briefcase,
  User, ArrowRight, Check,
} from '../../components/ui/icons';
import { motion } from 'framer-motion';

const journeyDef = [
  {
    key: 'profile',
    icon: User,
    title: 'Profile',
    subtitle: 'Academic background and interests',
    to: '/profile',
    cta: 'Complete Profile',
  },
  {
    key: 'career',
    icon: Compass,
    title: 'Career Discovery',
    subtitle: 'Understand what fits you',
    to: '/career',
    cta: 'Explore Careers',
  },
  {
    key: 'university',
    icon: GraduationCap,
    title: 'University Match',
    subtitle: 'Find where you can get there',
    to: '/universities',
    cta: 'Match Universities',
  },
  {
    key: 'jobs',
    icon: Briefcase,
    title: 'Job Hunter',
    subtitle: 'Find your dream job',
    to: '/jobs',
    cta: 'Hunt Jobs',
  },
  {
    key: 'fyp',
    icon: FlaskConical,
    title: 'FYP Studio',
    subtitle: 'Turn interests into a project',
    to: '/fyp/studio',
    cta: 'Open Studio',
  },
  {
    key: 'jobs',
    icon: Briefcase,
    title: 'Job Portal',
    subtitle: 'Find opportunities that match you',
    to: '/jobs',
    cta: 'Browse Jobs',
  },
];

const stateLabels = {
  done:    { label: 'Complete',    cls: 'bg-success-soft text-success' },
  active:  { label: 'In Progress', cls: 'bg-sage-soft text-sage' },
  pending: { label: 'Not Started', cls: 'bg-line text-muted' },
};

export default function JourneyPage() {
  const { profile, completion, reports, saved, history } = useApp();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [serviceData, setServiceData] = useState(null);

  useEffect(() => {
    studentService.getJourneyProgress()
      .then((d) => { setServiceData(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const hasCareerReport = reports.some((r) => r.type === 'Career Report');
  const careerProgress = Math.min(history.filter((h) => h.category === 'Career').length, 5);
  const savedUnis = (saved.universities || []).length;
  const savedFyp = (saved.fyp || []).length;

  const statusMap = {
    profile:    completion >= 60 ? 'done' : completion > 0 ? 'active' : 'pending',
    career:     hasCareerReport ? 'done' : careerProgress > 0 ? 'active' : 'pending',
    university: savedUnis >= 3 ? 'done' : savedUnis > 0 ? 'active' : 'pending',
    academic:   'pending',
    fyp:        savedFyp > 0 ? 'active' : 'pending',
    jobs:       'pending',
  };

  const name = profile?.name?.split(' ')[0] || user?.name?.split(' ')[0] || 'Student';
  const overallPct = serviceData?.overall ?? completion;

  if (loading) return <AppLayout><LoadingState label="Loading your journey…" /></AppLayout>;

  return (
    <AppLayout>
      {/* Header */}
      <div className="mb-8">
        <p className="kicker mb-2">My Journey</p>
        <h1 className="font-manrope font-extrabold text-2xl sm:text-3xl text-forest">
          Your path forward, {name}.
        </h1>
        <p className="text-muted mt-2 text-sm max-w-lg">
          See where you have been, where you are, and what comes next. Click any stage to continue.
        </p>

        {/* Overall bar */}
        <div className="mt-5 max-w-sm">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-medium text-muted">Overall journey</span>
            <span className="font-manrope font-extrabold text-sm text-gold">{overallPct}%</span>
          </div>
          <ProgressBar value={overallPct} color="gold" height={6} />
        </div>
      </div>

      {/* Vertical path */}
      <div className="max-w-2xl">
        <ol className="relative space-y-0">
          {journeyDef.map((stage, i) => {
            const state = statusMap[stage.key] || 'pending';
            const Icon = stage.icon;
            const sl = stateLabels[state];
            const isDone = state === 'done';
            const isActive = state === 'active';
            const isLast = i === journeyDef.length - 1;

            return (
              <motion.li
                key={stage.key}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, duration: 0.3 }}
                className="relative flex gap-5"
              >
                {/* Connector */}
                {!isLast && (
                  <span
                    className="absolute left-[19px] top-[42px] bottom-0 w-px"
                    style={{ background: isDone ? 'var(--sage)' : 'var(--line)' }}
                    aria-hidden="true"
                  />
                )}

                {/* Node */}
                <div className="shrink-0 flex flex-col items-center">
                  <span
                    className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all ${
                      isDone
                        ? 'bg-sage border-sage text-white'
                        : isActive
                          ? 'bg-white border-sage text-sage ring-4 ring-sage/10'
                          : 'bg-white border-line text-muted'
                    }`}
                  >
                    {isDone ? <Check size={16} /> : <Icon size={16} />}
                  </span>
                </div>

                {/* Content */}
                <div className="pb-8 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className={`font-manrope font-bold text-base ${isActive ? 'text-forest' : isDone ? 'text-sage' : 'text-muted'}`}>
                      {stage.title}
                    </h3>
                    <span className={`text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded ${sl.cls}`}>
                      {sl.label}
                    </span>
                  </div>
                  <p className="text-sm text-muted mb-3">{stage.subtitle}</p>
                  <Link
                    to={stage.to}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-sage hover:text-sage-dark transition-colors"
                  >
                    {isDone ? 'View' : stage.cta} <ArrowRight size={11} />
                  </Link>
                </div>
              </motion.li>
            );
          })}

          {/* Future node */}
          <motion.li
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: journeyDef.length * 0.07, duration: 0.3 }}
            className="flex gap-5"
          >
            <div className="shrink-0">
              <span className="w-10 h-10 rounded-full bg-forest border-2 border-forest text-ivory flex items-center justify-center">
                <span className="text-xs font-extrabold font-manrope">→</span>
              </span>
            </div>
            <div className="pb-4 flex-1">
              <h3 className="font-manrope font-bold text-base text-forest">Future</h3>
              <p className="text-sm text-muted mt-0.5">A clear next step, not guesswork.</p>
            </div>
          </motion.li>
        </ol>
      </div>
    </AppLayout>
  );
}