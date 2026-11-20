import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PublicLayout from '../../components/layout/PublicLayout';
import Button from '../../components/ui/Button';
import HeroPath from '../../components/path/HeroPath';
import { useAuth } from '../../context/AuthContext';
import {
  Compass, GraduationCap, FlaskConical, Briefcase, ArrowRight, MapPin, Calendar, Check, BookOpen, TrendingUp
} from '../../components/ui/icons';

/* ─── 1. Academic Stages ────────────────────────────────── */
const stages = [
  {
    id: 'matric',
    stage: 'Matriculation',
    tagline: 'Choose the right stream (Science vs Arts)',
    icon: Compass,
    guidance: 'Subject group selection'
  },
  {
    id: 'intermediate',
    stage: 'Intermediate / FSc',
    tagline: 'Build your aggregate & pick career fields',
    icon: Calendar,
    guidance: 'Pre-Medical, Pre-Eng, ICS'
  },
  {
    id: 'university',
    stage: 'Undergraduate',
    tagline: 'Match programs, entry tests & merit lists',
    icon: GraduationCap,
    guidance: 'Admissions & universities'
  },
  {
    id: 'academic-planner',
    stage: 'Academic Years',
    tagline: 'Map semester roadmaps & essential skills',
    icon: BookOpen,
    guidance: 'Semester-by-semester planning'
  },
  {
    id: 'final-year',
    stage: 'Final Year Project',
    tagline: 'Structure and develop your FYP thesis',
    icon: FlaskConical,
    guidance: 'Proposal, docs & tech stack'
  },
  {
    id: 'graduate',
    stage: 'Career & Jobs',
    tagline: 'Bridge skill gaps for Pakistani market roles',
    icon: Briefcase,
    guidance: 'Entry-level job matching'
  },
];

/* ─── 2. Four Core Guidance Agents ─────────────────────────── */
const tools = [
  {
    step: '01',
    phase: 'Discovery',
    icon: <Compass size={20} />,
    title: 'Career Discovery Agent',
    description: 'Understand what careers truly fit your natural strengths and interests.',
    sub: 'Guided interview mapped to Pakistani industry market demands.',
    to: '/career',
  },
  {
    step: '02',
    phase: 'Admissions',
    icon: <GraduationCap size={20} />,
    title: 'University Match Agent',
    description: 'Calculate where you qualify based on intermediate marks and entry tests.',
    sub: 'Merit formulas and closing cutoffs for 50+ Pakistani universities.',
    to: '/universities',
  },
  {
    step: '03',
    phase: 'Research',
    icon: <FlaskConical size={20} />,
    title: 'FYP Studio Agent',
    description: 'Turn your project concept into an approved thesis proposal and roadmap.',
    sub: 'Methodology, chapter scaffolding, and defense preparation.',
    to: '/fyp/studio',
  },
  {
    step: '04',
    phase: 'Employment',
    icon: <Briefcase size={20} />,
    title: 'Job Hunter Agent',
    description: 'Aggregates verified jobs across Pakistan and matches your skill profile.',
    sub: 'Multi-platform search for fresh graduates and internships.',
    to: '/jobs',
  },
];

/* ─── 3. How It Works ───────────────────────────────────── */
const howSteps = [
  {
    n: '01',
    title: 'Share your background.',
    detail: 'Tell us where you are in your education, your marks, and the subjects you naturally enjoy.',
  },
  {
    n: '02',
    title: 'Receive your personalized path.',
    detail: 'We compute realistic university merit matches, degree roadmaps, and career pathways.',
  },
  {
    n: '03',
    title: 'Take your next step with confidence.',
    detail: 'Save your shortlist, track your FYP milestones, and follow a concrete semester-by-semester plan.',
  },
];

/* ─── Shared Section Heading ────────────────────────────── */
function SectionHeading({ kicker, title, subtitle, align = 'center' }) {
  return (
    <div className={`max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''} mb-12`}>
      <p className={`kicker mb-3 ${align === 'center' ? 'justify-center' : ''}`}>{kicker}</p>
      <h2 className="section-title text-balance">{title}</h2>
      {subtitle && <p className="section-subtitle mt-3">{subtitle}</p>}
    </div>
  );
}

export default function LandingPage() {
  const { isAuthenticated } = useAuth();
  const target = isAuthenticated ? '/dashboard' : '/register';

  return (
    <PublicLayout>

      {/* ========================================================
          1. HERO SECTION: "What can this platform do for me?"
          Bg: #F7F5EF (Light) / #0D1713 (Dark)
          ======================================================== */}
      <section className="relative overflow-hidden pt-6 lg:pt-10 bg-[var(--bg-main)]">
        <div
          className="absolute inset-x-0 top-0 h-96 pointer-events-none opacity-50"
          aria-hidden="true"
          style={{ background: 'linear-gradient(180deg, var(--light-sage) 0%, transparent 100%)' }}
        />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 lg:pt-20 pb-16 lg:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

            {/* Left Hero Content (6 cols) */}
            <div className="lg:col-span-6 max-w-xl">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--soft-green)] border border-[var(--border-line)] text-xs font-bold text-[var(--primary-green)] mb-5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary-green)]" />
                Designed for Pakistani Students & Universities
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08, duration: 0.45 }}
                className="font-dm-serif text-3xl sm:text-5xl lg:text-[3.35rem] leading-[1.12] text-[var(--text-main)] text-balance"
              >
                Your academic future should not depend on{' '}
                <span className="relative inline-block text-[var(--primary-green)] italic">
                  guesswork.
                  <svg className="absolute left-0 right-0 -bottom-2 w-full h-2 text-[var(--primary-green)] opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none" fill="none">
                    <path d="M2,6 Q50,10 98,4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  </svg>
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16, duration: 0.45 }}
                className="mt-6 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed"
              >
                Personalized career roadmaps, university merit matching, academic semester planning, and FYP guidance — built specifically around the education system in Pakistan.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.24, duration: 0.45 }}
                className="mt-8 flex flex-wrap items-center gap-3.5"
              >
                <Button variant="primary" size="lg" to={target} className="h-12 px-7 text-sm font-semibold shadow-sm">
                  Start Your Journey →
                </Button>
                <Button variant="secondary" size="lg" to="/how-it-works" className="h-12 px-6 text-sm font-semibold">
                  See How It Works
                </Button>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.35, duration: 0.5 }}
                className="mt-8 pt-6 border-t border-[var(--border-line)] flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs text-[var(--text-secondary)]"
              >
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-[var(--primary-green)]" />
                  <span>50+ Pakistani Universities</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-[var(--primary-green)]" />
                  <span>Verified Merit Criteria</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check size={14} className="text-[var(--primary-green)]" />
                  <span>Free Student Guidance</span>
                </div>
              </motion.div>
            </div>

            {/* Right Hero Visual (6 cols) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="lg:col-span-6 relative w-full"
            >
              <HeroPath />
            </motion.div>

          </div>
        </div>
      </section>

      {/* ========================================================
          2. STUDENT JOURNEY: "Where am I in my academic journey?"
          Bg: #FFFFFF (Light) / #111F1A (Dark)
          ======================================================== */}
      <section className="py-16 lg:py-22 bg-[var(--bg-surface)] dark:bg-[var(--bg-section)] border-y border-[var(--border-line)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Your Academic Stages"
            title="Guidance designed for every phase."
            subtitle="Select where you are today to see immediate, relevant next steps."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {stages.map((s, i) => {
              const IconComponent = s.icon;
              return (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                >
                  <Link
                    to={`${target}${isAuthenticated ? '' : `?stage=${s.id}`}`}
                    className="card card-hover p-5 h-full flex flex-col justify-between group transition-all"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-xl bg-[var(--soft-green)] text-[var(--primary-green)] flex items-center justify-center">
                          <IconComponent size={18} />
                        </div>
                        <span className="text-[11px] font-semibold text-[var(--text-muted)] bg-[var(--bg-surface-elevated)] px-2.5 py-1 rounded-md border border-[var(--border-line)]">
                          {s.guidance}
                        </span>
                      </div>
                      <h3 className="font-manrope font-bold text-base text-[var(--text-main)] group-hover:text-[var(--primary-green)] transition-colors">
                        {s.stage}
                      </h3>
                      <p className="text-xs text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                        {s.tagline}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[var(--border-line)] flex items-center justify-between text-xs font-semibold text-[var(--primary-green)]">
                      <span>Explore this stage</span>
                      <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          3. GUIDANCE TOOLS: "What can I use?"
          Bg: #F1EFE8 (Light) / #0D1713 (Dark)
          ======================================================== */}
      <section className="py-16 lg:py-24 bg-[var(--bg-section)] dark:bg-[var(--bg-main)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="Five Guidance Tools"
            title="A complete path from discovery to employment."
            subtitle="Each tool is focused on solving a specific student milestone without unnecessary complexity."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {tools.map((t, i) => (
              <motion.div
                key={t.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.35 }}
              >
                <Link
                  to={t.to}
                  className="card card-hover p-5 h-full flex flex-col justify-between group block"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                        {t.step}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[var(--soft-green)] text-[var(--primary-green)]">
                        {t.phase}
                      </span>
                    </div>

                    <div className="w-10 h-10 rounded-xl bg-[var(--soft-green)] text-[var(--primary-green)] flex items-center justify-center mb-4 group-hover:bg-[var(--primary-green)] group-hover:text-white dark:group-hover:text-[#0D1713] transition-colors">
                      {t.icon}
                    </div>

                    <h3 className="font-manrope font-bold text-sm sm:text-base text-[var(--text-main)]">
                      {t.title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] mt-2 leading-relaxed">
                      {t.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[var(--border-line)] flex items-center gap-1 text-xs font-semibold text-[var(--primary-green)] group-hover:gap-1.5 transition-all">
                    <span>Open Tool</span>
                    <ArrowRight size={12} />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          4. HOW IT WORKS: "How does it actually help me?"
          Bg: #FFFFFF (Light) / #111F1A (Dark)
          ======================================================== */}
      <section className="py-16 lg:py-22 bg-[var(--bg-surface)] dark:bg-[var(--bg-section)] border-y border-[var(--border-line)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            kicker="How It Works"
            title="Three steps toward a clearer direction."
            subtitle="Transparent, thoughtful counseling designed to remove the stress from education planning."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howSteps.map((step) => (
              <div key={step.n} className="card p-6 relative">
                <span className="w-9 h-9 rounded-xl bg-[var(--primary-green)] text-white dark:text-[#0D1713] font-bold text-sm flex items-center justify-center mb-4 shadow-sm">
                  {step.n}
                </span>
                <h3 className="font-manrope font-bold text-base text-[var(--text-main)]">
                  {step.title}
                </h3>
                <p className="text-xs text-[var(--text-secondary)] mt-2.5 leading-relaxed">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================
          5. UNIVERSITY MATCH PREVIEW: Real Product Dashboard Feel
          Bg: #F7F5EF (Light) / #0D1713 (Dark)
          ======================================================== */}
      <section className="py-16 lg:py-24 bg-[var(--bg-main)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6">
              <p className="kicker mb-3">University Match Preview</p>
              <h2 className="section-title text-balance">
                Know where you stand before applying.
              </h2>
              <p className="section-subtitle mt-3">
                See exact merit formulas, previous closing cutoffs, eligibility checks, and your estimated aggregate match for public and private institutions across Pakistan.
              </p>
              
              <div className="mt-8 flex flex-wrap gap-3.5">
                <Button variant="primary" size="md" to={target}>
                  Calculate My Matches
                </Button>
                <Button variant="secondary" size="md" to="/universities">
                  Browse All Universities
                </Button>
              </div>
            </div>

            {/* University Preview Real-Product Dashboard Card */}
            <div className="lg:col-span-6">
              <div className="card p-6 sm:p-7 border border-[var(--border-line)] shadow-sm">
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-[var(--border-line)]">
                  <div>
                    <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wide bg-[var(--soft-green)] text-[var(--primary-green)]">
                      Top Match
                    </span>
                    <h3 className="font-manrope font-bold text-lg text-[var(--text-main)] mt-1.5">
                      FAST NUCES — Islamabad
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] flex items-center gap-1.5 mt-0.5">
                      <MapPin size={12} /> H-11 Campus · BS Computer Science
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="font-manrope font-extrabold text-3xl text-[var(--primary-green)]">
                      94%
                    </span>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                      Match Score
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4 text-xs">
                  <div className="p-3 rounded-lg bg-[var(--bg-surface-elevated)] border border-[var(--border-line)]">
                    <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">Your Aggregate</p>
                    <p className="font-bold text-[var(--text-main)] text-sm mt-0.5">85.4%</p>
                  </div>
                  <div className="p-3 rounded-lg bg-[var(--bg-surface-elevated)] border border-[var(--border-line)]">
                    <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">Last Year Merit</p>
                    <p className="font-bold text-[var(--text-main)] text-sm mt-0.5">82.1%</p>
                  </div>
                  <div className="p-3 rounded-lg bg-[var(--bg-surface-elevated)] border border-[var(--border-line)]">
                    <p className="text-[10px] text-[var(--text-muted)] uppercase tracking-wider">Admission Deadline</p>
                    <p className="font-bold text-[var(--text-main)] text-sm mt-0.5">30 June</p>
                  </div>
                </div>

                <div className="mt-4 p-3.5 rounded-lg bg-[var(--soft-green)] border border-[var(--border-line)] flex items-start gap-2.5">
                  <Check size={16} className="text-[var(--primary-green)] shrink-0 mt-0.5" />
                  <p className="text-xs text-[var(--text-main)] leading-relaxed">
                    <strong>High Admission Probability:</strong> Your intermediate score and test aggregate place you comfortably above the estimated cutoff.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          6. FINAL CTA: "What should I do next?"
          Bg: #14211B (Light) / #09130F (Dark)
          ======================================================== */}
      <section className="py-16 lg:py-24 bg-[#14211B] dark:bg-[#09130F] text-[#F2F5EF]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="kicker justify-center mb-3 text-[#B7C3BC]">
            Your Path Starts Here
          </p>
          <h2 className="font-manrope font-extrabold text-2xl sm:text-4xl text-[#F2F5EF] text-balance leading-tight">
            Take the guesswork out of your education.
          </h2>
          <p className="mt-4 text-[#B7C3BC] text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
            Join thousands of Pakistani students building clear academic and career paths with Raah-e-Mustaqbil.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button variant="primary" size="lg" to={target} className="bg-[#6B7D66] dark:bg-[#8FAF9A] hover:bg-[#566954] dark:hover:bg-[#A5BEAE] text-white dark:text-[#0D1713] border-0 h-12 px-7 text-sm font-bold">
              Start Your Journey →
            </Button>
          </div>
          <p className="mt-5 text-xs text-[#87968E]">
            Free for students · Tailored to Pakistani boards & university criteria
          </p>
        </div>
      </section>

    </PublicLayout>
  );
}