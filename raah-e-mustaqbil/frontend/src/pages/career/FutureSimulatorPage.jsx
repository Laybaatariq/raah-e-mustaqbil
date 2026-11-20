import React, { useState } from 'react';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import { useApp } from '../../context/AppContext';
import {
  Compass, GraduationCap, Check, ArrowRight, Target, FlaskConical, Briefcase, TrendingUp
} from '../../components/ui/icons';

const simulationPaths = {
  'software-engineering': {
    id: 'software-engineering',
    title: 'Software Engineering',
    match: 94,
    why: 'Your high analytical marks and interest in programming provide the optimal foundation for scalable full-stack development.',
    degree: 'BS Computer Science or BS Software Engineering (4 Years)',
    skills: ['Python & JavaScript', 'React & Node.js', 'Data Structures & Algorithms', 'Relational Databases (SQL)', 'System Design'],
    projects: ['Full-stack student portal', 'API Gateway service', 'Real-time collaborative workspace'],
    fyp: 'Personalized Academic & Career Guidance Web System',
    experience: '3-6 month software house internship in Lahore or Islamabad',
    roles: ['Associate Software Engineer', 'Full Stack Developer', 'Backend Engineer', 'Systems Architect (5+ years)']
  },
  'ai-engineering': {
    id: 'ai-engineering',
    title: 'AI Engineering & Machine Learning',
    match: 89,
    why: 'Strong mathematical aptitude and problem-solving skills match current demand for machine learning and LLM engineering in Pakistan.',
    degree: 'BS Artificial Intelligence or BS Data Science (4 Years)',
    skills: ['Python & PyTorch', 'Linear Algebra & Probability', 'Vector Databases & RAG', 'MLOps & Model Evaluation', 'Deep Learning'],
    projects: ['Urdu OCR recognition model', 'Predictive crop yield analysis', 'RAG search engine for legal docs'],
    fyp: 'Urdu Speech-to-Text Transcription & Summarization System',
    experience: 'Research lab assistantship or machine learning engineering internship',
    roles: ['Junior AI Specialist', 'Machine Learning Engineer', 'NLP Developer', 'AI Solutions Architect']
  },
  'data-science': {
    id: 'data-science',
    title: 'Data Science & Analytics',
    match: 86,
    why: 'Combines computational thinking with business statistics for high-impact decision intelligence.',
    degree: 'BS Data Science or BS Economics & Mathematics (4 Years)',
    skills: ['SQL & Data Warehousing', 'Pandas & Scientific Python', 'Tableau & PowerBI', 'Exploratory Data Analysis', 'Statistical Inference'],
    projects: ['Retail sales forecasting pipeline', 'Customer churn analytics', 'Real-estate price predictor'],
    fyp: 'National Education Outcome & Merit Analytics Platform',
    experience: 'Data analyst internship in telecom or fintech',
    roles: ['Data Analyst', 'BI Specialist', 'Junior Data Scientist', 'Analytics Lead']
  }
};

export default function FutureSimulatorPage() {
  const { profile } = useApp();
  const [selectedPathKey, setSelectedPathKey] = useState('software-engineering');
  const [comparePathKey, setComparePathKey] = useState('ai-engineering');
  const [isComparing, setIsComparing] = useState(false);

  const activePath = simulationPaths[selectedPathKey];
  const comparePath = simulationPaths[comparePathKey];

  return (
    <AppLayout>
      <PageHeader
        kicker="Career Path Projection"
        title="Future Career Simulator"
        subtitle="Simulate the sequential academic milestones, skills, FYP topics, and job roles required for target careers in Pakistan."
        breadcrumb={[{ label: 'Career Discovery', to: '/career' }, { label: 'Future Simulator' }]}
        actions={
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setIsComparing((c) => !c)}
          >
            {isComparing ? 'Close Comparison' : 'Compare 2 Pathways'}
          </Button>
        }
      />

      {/* ── Path Selector Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-7">
        {Object.values(simulationPaths).map((p) => {
          const isSelected = selectedPathKey === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedPathKey(p.id)}
              className={`card p-5 text-left transition-all ${
                isSelected
                  ? 'ring-2 ring-[var(--primary-green,#536B5B)] bg-[var(--soft-green,#E7EEE8)]/40 shadow-sm'
                  : 'hover:border-[var(--primary-green,#536B5B)]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-xs font-bold text-[var(--primary-green,#536B5B)]">
                  {p.match}% Match
                </span>
                {isSelected && (
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-[var(--primary-green,#536B5B)] text-white">
                    Selected
                  </span>
                )}
              </div>
              <h3 className="font-manrope font-bold text-base text-[var(--text-main)]">
                {p.title}
              </h3>
              <p className="text-xs text-[var(--text-secondary)] mt-1.5 line-clamp-2 leading-relaxed">
                {p.why}
              </p>
            </button>
          );
        })}
      </div>

      {/* ── Side-by-Side Comparison Mode ── */}
      {isComparing ? (
        <div className="card p-6 mb-7">
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-[var(--border-line)]">
            <h3 className="font-manrope font-bold text-base text-[var(--text-main)]">
              Direct Pathway Comparison: {activePath.title} ({activePath.match}%) vs {comparePath.title} ({comparePath.match}%)
            </h3>
            <select
              value={comparePathKey}
              onChange={(e) => setComparePathKey(e.target.value)}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-[var(--border-line)] bg-[var(--bg-surface)] text-[var(--text-main)] outline-none"
            >
              {Object.values(simulationPaths).map((p) => (
                <option key={p.id} value={p.id} disabled={p.id === selectedPathKey}>
                  Compare with: {p.title} ({p.match}%)
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-5 rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-line)] space-y-3 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border-line)]">
                <h4 className="font-manrope font-bold text-sm text-[var(--text-main)]">{activePath.title}</h4>
                <span className="font-bold text-[var(--primary-green,#536B5B)]">{activePath.match}% Match</span>
              </div>
              <p className="text-[var(--text-secondary)] leading-relaxed"><strong>Why this fits:</strong> {activePath.why}</p>
              <p className="text-[var(--text-secondary)]"><strong>Degree:</strong> {activePath.degree}</p>
              <p className="text-[var(--text-secondary)]"><strong>Key Skills:</strong> {activePath.skills.join(', ')}</p>
              <p className="text-[var(--text-secondary)]"><strong>FYP Direction:</strong> {activePath.fyp}</p>
              <p className="text-[var(--text-secondary)]"><strong>Potential Roles:</strong> {activePath.roles.join(', ')}</p>
            </div>

            <div className="p-5 rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-line)] space-y-3 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-[var(--border-line)]">
                <h4 className="font-manrope font-bold text-sm text-[var(--text-main)]">{comparePath.title}</h4>
                <span className="font-bold text-[var(--primary-green,#536B5B)]">{comparePath.match}% Match</span>
              </div>
              <p className="text-[var(--text-secondary)] leading-relaxed"><strong>Why this fits:</strong> {comparePath.why}</p>
              <p className="text-[var(--text-secondary)]"><strong>Degree:</strong> {comparePath.degree}</p>
              <p className="text-[var(--text-secondary)]"><strong>Key Skills:</strong> {comparePath.skills.join(', ')}</p>
              <p className="text-[var(--text-secondary)]"><strong>FYP Direction:</strong> {comparePath.fyp}</p>
              <p className="text-[var(--text-secondary)]"><strong>Potential Roles:</strong> {comparePath.roles.join(', ')}</p>
            </div>
          </div>
        </div>
      ) : null}

      {/* ── Main Sequential Visual Pathway Progression ── */}
      <div className="card p-6 sm:p-8">
        <div className="pb-4 mb-6 border-b border-[var(--border-line)] flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--primary-green,#536B5B)]">
              Sequential Milestone Progression
            </span>
            <h3 className="font-manrope font-extrabold text-xl text-[var(--text-main)] mt-0.5">
              Simulated Journey for {activePath.title}
            </h3>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-[var(--soft-green,#E7EEE8)] text-[var(--primary-green,#536B5B)] text-xs font-bold flex items-center gap-1.5">
            <TrendingUp size={14} /> {activePath.match}% Academic Fit
          </div>
        </div>

        {/* Why Explanation Card */}
        <div className="mb-8 p-4 rounded-xl bg-[var(--soft-green,#E7EEE8)]/50 border border-[var(--primary-green,#536B5B)]/20 text-xs text-[var(--text-main)] leading-relaxed">
          <strong>Why this path matches you:</strong> {activePath.why}
        </div>

        {/* Vertical Step-by-Step Pathway (Clean, human, non-cluttered) */}
        <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-[11px] sm:before:left-[15px] before:top-3 before:bottom-3 before:w-0.5 before:bg-[var(--primary-green,#536B5B)]/30">
          
          {/* Step 1: Current Profile */}
          <div className="relative">
            <span className="absolute -left-6 sm:-left-8 top-0.5 w-6 h-6 rounded-full bg-[var(--primary-green,#536B5B)] text-white flex items-center justify-center text-xs font-bold">
              1
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Current Starting Point</p>
              <h4 className="font-manrope font-bold text-sm text-[var(--text-main)] mt-0.5">Academic Profile & Foundation</h4>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                {profile?.currentStudy || 'Intermediate (FSc Pre-Engineering / ICS)'} · Aggregate: {profile?.cgpa || '85.4%'}
              </p>
            </div>
          </div>

          {/* Step 2: Target Career */}
          <div className="relative">
            <span className="absolute -left-6 sm:-left-8 top-0.5 w-6 h-6 rounded-full bg-[var(--primary-green,#536B5B)] text-white flex items-center justify-center text-xs font-bold">
              2
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Target Career</p>
              <h4 className="font-manrope font-bold text-sm text-[var(--text-main)] mt-0.5">{activePath.title}</h4>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                Projected industry demand across Pakistani software clusters.
              </p>
            </div>
          </div>

          {/* Step 3: Degree */}
          <div className="relative">
            <span className="absolute -left-6 sm:-left-8 top-0.5 w-6 h-6 rounded-full bg-[var(--primary-green,#536B5B)] text-white flex items-center justify-center text-xs font-bold">
              3
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Degree Program</p>
              <h4 className="font-manrope font-bold text-sm text-[var(--text-main)] mt-0.5">{activePath.degree}</h4>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                Accredited by HEC and NCEAC / PEC engineering bodies.
              </p>
            </div>
          </div>

          {/* Step 4: Skills */}
          <div className="relative">
            <span className="absolute -left-6 sm:-left-8 top-0.5 w-6 h-6 rounded-full bg-[var(--primary-green,#536B5B)] text-white flex items-center justify-center text-xs font-bold">
              4
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Core Technical Skills</p>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {activePath.skills.map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded-lg bg-[var(--soft-green,#E7EEE8)] text-[var(--primary-green,#536B5B)] text-xs font-semibold">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Step 5: Projects & FYP */}
          <div className="relative">
            <span className="absolute -left-6 sm:-left-8 top-0.5 w-6 h-6 rounded-full bg-[var(--primary-green,#536B5B)] text-white flex items-center justify-center text-xs font-bold">
              5
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Projects & Final Year Thesis</p>
              <h4 className="font-manrope font-bold text-sm text-[var(--text-main)] mt-0.5">FYP: {activePath.fyp}</h4>
              <p className="text-xs text-[var(--text-secondary)] mt-1">
                Portfolio Projects: {activePath.projects.join(' · ')}
              </p>
            </div>
          </div>

          {/* Step 6: Experience */}
          <div className="relative">
            <span className="absolute -left-6 sm:-left-8 top-0.5 w-6 h-6 rounded-full bg-[var(--primary-green,#536B5B)] text-white flex items-center justify-center text-xs font-bold">
              6
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Practical Industry Experience</p>
              <h4 className="font-manrope font-bold text-sm text-[var(--text-main)] mt-0.5">{activePath.experience}</h4>
            </div>
          </div>

          {/* Step 7: Potential Roles */}
          <div className="relative">
            <span className="absolute -left-6 sm:-left-8 top-0.5 w-6 h-6 rounded-full bg-[var(--primary-green,#536B5B)] text-white flex items-center justify-center text-xs font-bold">
              7
            </span>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Potential Entry & Growth Roles</p>
              <div className="flex flex-wrap gap-2 mt-1.5">
                {activePath.roles.map((role) => (
                  <span key={role} className="px-3 py-1 rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-line)] text-xs font-bold text-[var(--text-main)]">
                    {role}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </AppLayout>
  );
}
