import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import PageHeader from '../../components/ui/PageHeader';
import Button from '../../components/ui/Button';
import ProgressBar from '../../components/ui/ProgressBar';
import { useApp } from '../../context/AppContext';
import { Compass, BookOpen, Check, AlertCircle, ArrowRight, Target, TrendingUp } from '../../components/ui/icons';

// Mapping careers to required skills for gap analysis
const careerSkillRequirements = {
  'software-engineer': {
    title: 'Software Engineer',
    match: 94,
    skills: [
      { name: 'Python & Programming Fundamentals', desc: 'Core syntax, object-oriented concepts, and clean coding.', level: 85, target: 90, why: 'Essential for technical coding assessments and software development foundations.', actionTo: '/academic' },
      { name: 'SQL & Database Design', desc: 'Relational schema design, queries, indexes, and transactions.', level: 75, target: 85, why: 'Required to build robust backends and perform data queries in production.', actionTo: '/academic' },
      { name: 'Git & Collaborative Version Control', desc: 'Branching, PR reviews, merge workflows, and team collaboration.', level: 80, target: 90, why: 'Standard industry requirement across all engineering teams.', actionTo: '/academic' },
      { name: 'React & Component Architecture', desc: 'State management, hooks, component lifecycle, and responsive design.', level: 45, target: 80, why: 'Crucial for modern full-stack web applications and user interfaces.', actionTo: '/academic' },
      { name: 'Data Structures & Algorithms', desc: 'Arrays, trees, graphs, asymptotic complexity, and dynamic programming.', level: 40, target: 85, why: 'Key criteria in software house technical screening interviews in Pakistan.', actionTo: '/academic' },
      { name: 'System Design & Architecture', desc: 'Microservices, caching, API gateways, and scalability.', level: 25, target: 75, why: 'Differentiates entry-level applicants for mid-level growth trajectories.', actionTo: '/academic' },
    ]
  },
  'data-scientist': {
    title: 'Data Scientist',
    match: 88,
    skills: [
      { name: 'Statistics & Probability', desc: 'Distributions, hypothesis testing, and exploratory data analysis.', level: 80, target: 90, why: 'Foundation for understanding statistical significance and predictive modeling.', actionTo: '/academic' },
      { name: 'Python & Pandas', desc: 'Data cleaning, feature engineering, and pipeline automation.', level: 85, target: 95, why: 'Core daily toolkit for processing real-world data.', actionTo: '/academic' },
      { name: 'SQL & Data Warehousing', desc: 'Complex aggregate queries, views, and data pipelines.', level: 75, target: 85, why: 'Extracting clean data from production databases.', actionTo: '/academic' },
      { name: 'Machine Learning Models', desc: 'Regression, tree-based models, clustering, and evaluation metrics.', level: 50, target: 85, why: 'Required to build and deploy predictive ML solutions.', actionTo: '/academic' },
      { name: 'Data Visualization & Storytelling', desc: 'Matplotlib, Seaborn, and presenting insights to non-technical stakeholders.', level: 45, target: 80, why: 'Crucial for business impact and project presentation.', actionTo: '/academic' },
    ]
  },
  'ai-engineer': {
    title: 'AI Engineer',
    match: 89,
    skills: [
      { name: 'Python Programming', desc: 'Scientific computing, vectorization, and clean scripting.', level: 85, target: 95, why: 'Foundational language for all AI frameworks.', actionTo: '/academic' },
      { name: 'Linear Algebra & Calculus', desc: 'Matrix decompositions, gradient descent, and loss optimization.', level: 70, target: 85, why: 'Underpins backpropagation and deep learning theory.', actionTo: '/academic' },
      { name: 'PyTorch & Deep Learning Frameworks', desc: 'CNNs, Transformers, fine-tuning, and model evaluation.', level: 45, target: 85, why: 'Industry standard for building state-of-the-art AI applications.', actionTo: '/academic' },
      { name: 'LLM Fine-Tuning & Prompt Engineering', desc: 'RAG pipelines, vector databases, and embeddings.', level: 35, target: 80, why: 'Rapidly growing hiring demand in the Pakistani tech market.', actionTo: '/academic' },
      { name: 'MLOps & API Deployment', desc: 'FastAPI, Docker, model monitoring, and latency optimization.', level: 30, target: 75, why: 'Required to turn experimental models into reliable production services.', actionTo: '/academic' },
    ]
  }
};

export default function CareerSkillsPage() {
  const { profile, reports } = useApp();

  const careerReport = reports.find((r) => r.type === 'Career Report');
  const targetCareerKey = useMemo(() => {
    if (careerReport?.data?.top?.id) return careerReport.data.top.id;
    if (profile?.careerGoals?.[0]) {
      const cleaned = profile.careerGoals[0].toLowerCase().replace(/\s+/g, '-');
      if (careerSkillRequirements[cleaned]) return cleaned;
    }
    return 'software-engineer';
  }, [careerReport, profile]);

  const targetCareer = careerSkillRequirements[targetCareerKey] || careerSkillRequirements['software-engineer'];

  // Identify skills student already has vs needs to develop
  const studentSkills = useMemo(() => {
    const list = (profile?.skills || []).map((s) => s.toLowerCase().trim());
    if (list.length === 0) {
      // Sensible defaults if user hasn't typed their profile yet
      return ['python', 'sql', 'programming', 'git'];
    }
    return list;
  }, [profile]);

  const { haveSkills, developSkills } = useMemo(() => {
    const have = [];
    const develop = [];

    targetCareer.skills.forEach((skill) => {
      const match = studentSkills.some((s) =>
        skill.name.toLowerCase().includes(s) || s.includes(skill.name.toLowerCase().split(' ')[0])
      );

      if (match || skill.level >= 70) {
        have.push({ ...skill, level: Math.max(skill.level, 75) });
      } else {
        develop.push(skill);
      }
    });

    return { haveSkills: have, developSkills: develop };
  }, [targetCareer, studentSkills]);

  const readinessScore = Math.round(
    (haveSkills.reduce((acc, s) => acc + s.level, 0) +
     developSkills.reduce((acc, s) => acc + s.level, 0)) /
    (targetCareer.skills.length * 100) * 100
  );

  return (
    <AppLayout>
      <PageHeader
        kicker="Career Skill Gap"
        title="Career Skill Gap Analysis"
        subtitle={`Comparing your current capabilities against benchmarks for ${targetCareer.title}.`}
        breadcrumb={[{ label: 'Career Discovery', to: '/career' }, { label: 'Skill Gap' }]}
        actions={
          <Button variant="secondary" size="sm" to="/profile">
            Update Profile Skills
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        
        {/* ── Left Target Career Summary (4 cols) ── */}
        <div className="lg:col-span-4 space-y-4">
          <div className="card p-6">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)] mb-2">
              Target Career
            </p>
            <h3 className="font-manrope font-extrabold text-xl text-[var(--text-main)]">
              {targetCareer.title}
            </h3>
            
            <div className="inline-flex items-center gap-1.5 mt-2 px-2.5 py-1 rounded-md bg-[var(--soft-green,#E7EEE8)] text-[var(--primary-green,#536B5B)] text-xs font-bold">
              <TrendingUp size={13} /> {targetCareer.match}% Profile Match
            </div>

            <div className="mt-6 pt-5 border-t border-[var(--border-line)]">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-semibold text-[var(--text-muted)]">Current Readiness</span>
                <span className="text-sm font-extrabold text-[var(--primary-green,#536B5B)]">{readinessScore}%</span>
              </div>
              <ProgressBar value={readinessScore} color="sage" height={6} />
              <p className="text-[11px] text-[var(--text-secondary)] mt-2.5 leading-relaxed">
                Completing the {developSkills.length} target skills below will elevate your readiness to 100%.
              </p>
            </div>
          </div>

          <div className="card p-5">
            <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--text-muted)] mb-3">
              Action Priority
            </h4>
            <div className="space-y-2.5 text-xs">
              {developSkills.slice(0, 3).map((s, idx) => (
                <div key={s.name} className="flex items-center justify-between p-2 rounded-lg bg-[var(--bg-surface-elevated)] border border-[var(--border-line)]">
                  <span className="font-semibold text-[var(--text-main)] truncate mr-2">
                    {idx + 1}. {s.name.split(' ')[0]}
                  </span>
                  <Link to="/academic" className="text-[11px] font-bold text-[var(--primary-green,#536B5B)] hover:underline shrink-0">
                    Plan →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Right Detailed Comparison (8 cols) ── */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* 1. YOU ALREADY HAVE */}
          <div className="card p-6">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--border-line)]">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--primary-green,#536B5B)]">
                  Strengths
                </p>
                <h3 className="font-manrope font-bold text-base text-[var(--text-main)] mt-0.5">
                  YOU ALREADY HAVE
                </h3>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-[var(--soft-green,#E7EEE8)] text-[var(--primary-green,#536B5B)]">
                {haveSkills.length} Verified Skills
              </span>
            </div>

            <div className="space-y-4">
              {haveSkills.map((skill) => (
                <div key={skill.name} className="pb-3 border-b border-[var(--border-line)] last:border-0 last:pb-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <Check size={15} className="text-[var(--primary-green,#536B5B)] shrink-0" />
                        <h4 className="font-manrope font-bold text-sm text-[var(--text-main)]">{skill.name}</h4>
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] mt-1 ml-6 leading-relaxed">
                        {skill.desc}
                      </p>
                    </div>
                    <span className="text-xs font-bold text-[var(--primary-green,#536B5B)] shrink-0">
                      {skill.level}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. DEVELOP NEXT */}
          <div className="card p-6">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--border-line)]">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#B99652]">
                  Growth Areas
                </p>
                <h3 className="font-manrope font-bold text-base text-[var(--text-main)] mt-0.5">
                  DEVELOP NEXT
                </h3>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-md bg-[#F4EEDF] text-[#B99652]">
                {developSkills.length} Skills to Learn
              </span>
            </div>

            <div className="space-y-5">
              {developSkills.map((skill) => (
                <div key={skill.name} className="p-4 rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-line)]">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <h4 className="font-manrope font-bold text-sm text-[var(--text-main)]">{skill.name}</h4>
                      <p className="text-xs text-[var(--text-secondary)] mt-0.5">{skill.desc}</p>
                    </div>
                    <span className="text-[11px] font-bold uppercase px-2 py-0.5 rounded bg-[#F4EEDF] text-[#B99652] shrink-0">
                      Gap
                    </span>
                  </div>

                  {/* Progress Bar with Current vs Target */}
                  <div className="mt-3">
                    <div className="flex justify-between items-center text-[11px] text-[var(--text-muted)] mb-1.5 font-medium">
                      <span>Current: <strong className="text-[var(--text-main)]">{skill.level}%</strong></span>
                      <span>Target Benchmark: <strong className="text-[var(--primary-green,#536B5B)]">{skill.target}%</strong></span>
                    </div>
                    <ProgressBar value={skill.level} color="sage" height={6} />
                  </div>

                  {/* Why It Matters & Next Action */}
                  <div className="mt-3.5 pt-3 border-t border-[var(--border-line)] flex flex-wrap items-center justify-between gap-3 text-xs">
                    <span className="text-[var(--text-secondary)] text-[11px] flex-1 min-w-[200px]">
                      <strong>Why it matters:</strong> {skill.why}
                    </span>
                    <Button variant="secondary" size="xs" to={skill.actionTo} className="shrink-0">
                      Start Skill Plan →
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </AppLayout>
  );
}
