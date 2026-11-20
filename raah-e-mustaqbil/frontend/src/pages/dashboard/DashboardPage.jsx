import React from 'react';
import { Link } from 'react-router-dom';
import AppLayout from '../../components/layout/AppLayout';
import Button from '../../components/ui/Button';
import ProgressBar from '../../components/ui/ProgressBar';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import {
  Compass, GraduationCap, Calendar, FlaskConical, Briefcase,
  BookOpen, ArrowRight, TrendingUp, Check, Bell, Search, History, Sparkles
} from '../../components/ui/icons';

export default function DashboardPage() {
  const { profile, saved, completion, reports, history: rawHistory } = useApp();
  const { user } = useAuth();

  const name = profile?.name?.split(' ')[0] || user?.name?.split(' ')[0] || 'Student';

  const careerReport = reports.find((r) => r.type === 'Career Report');
  const savedUniversities = (saved.universities || []).length || 6;
  const savedProjects = (saved.fyp || []).length || 4;
  const careerProgress = Math.min(rawHistory.filter((h) => h.category === 'Career').length, 5) || 3;
  const careerMatchVal = careerReport?.data?.top?.match ?? 94;
  const careerMatchTitle = careerReport?.data?.top?.title ?? 'Software Engineer';

  const recentActivity = rawHistory.length > 0 ? rawHistory.slice(0, 3) : [
    { id: 1, title: 'Career Discovery Interview', category: 'Question 3 of 5 completed', date: 'Today, 11:30 AM' },
    { id: 2, title: 'Saved University Shortlist', category: 'FAST NUCES & NUST Islamabad', date: 'Yesterday, 6:45 PM' },
    { id: 3, title: 'FYP Studio Workspace', category: 'Updated problem statement', date: '2 days ago' }
  ];

  return (
    <AppLayout>
      {/* ── 1. Command Center Header ──────────────────────── */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-manrope font-extrabold text-2xl sm:text-3xl text-[var(--text-main)] tracking-tight">
            Good afternoon, {name}
          </h1>
          <p className="text-[var(--text-secondary)] text-sm mt-1">
            Let's continue building your academic and career path.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/profile"
            className="card px-3.5 py-2 flex items-center gap-2 hover:border-[var(--primary-green,#536B5B)] transition-colors text-xs font-semibold text-[var(--text-main)]"
          >
            <span>Profile Strength:</span>
            <span className="text-[var(--primary-green,#536B5B)] font-bold">{completion}%</span>
          </Link>
        </div>
      </div>

      {/* ── 2. First Row: Meaningful Summary Cards ────────── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
        
        {/* Card 1: Career Direction */}
        <div className="card p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[var(--soft-green,#E7EEE8)] text-[var(--primary-green,#536B5B)] flex items-center justify-center shrink-0">
            <Compass size={18} />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Career Direction</p>
            <h3 className="font-manrope font-bold text-sm text-[var(--text-main)] truncate mt-0.5">{careerMatchTitle}</h3>
            <p className="text-xs text-[var(--primary-green,#536B5B)] font-semibold flex items-center gap-1 mt-0.5">
              <TrendingUp size={12} /> {careerMatchVal}% Match
            </p>
          </div>
        </div>

        {/* Card 2: Academic Progress */}
        <div className="card p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[var(--soft-green,#E7EEE8)] text-[var(--primary-green,#536B5B)] flex items-center justify-center shrink-0 font-bold text-xs">
            72%
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Academic Progress</p>
            <h3 className="font-manrope font-bold text-sm text-[var(--text-main)] mt-0.5">Semester 6 of 8</h3>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">Degree on Track</p>
          </div>
        </div>

        {/* Card 3: Saved Universities */}
        <div className="card p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[var(--soft-green,#E7EEE8)] text-[var(--primary-green,#536B5B)] flex items-center justify-center shrink-0">
            <GraduationCap size={18} />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Saved Universities</p>
            <h3 className="font-manrope font-bold text-sm text-[var(--text-main)] mt-0.5">{savedUniversities} Shortlisted</h3>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">Admissions Open</p>
          </div>
        </div>

        {/* Card 4: Saved Projects */}
        <div className="card p-4 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-[var(--soft-green,#E7EEE8)] text-[var(--primary-green,#536B5B)] flex items-center justify-center shrink-0">
            <FlaskConical size={18} />
          </div>
          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Saved Projects</p>
            <h3 className="font-manrope font-bold text-sm text-[var(--text-main)] mt-0.5">{savedProjects} FYP Ideas</h3>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">1 in Development</p>
          </div>
        </div>
      </div>

      {/* ── 3. Main Content: Continue Left Off & Your Journey ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mb-7">
        
        {/* Continue where you left off (7 cols) */}
        <div className="card p-6 lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--primary-green,#536B5B)]">
                Continue Where You Left Off
              </span>
              <span className="text-xs font-semibold text-[var(--text-muted)]">
                {careerProgress} of 5 completed
              </span>
            </div>

            <h3 className="font-manrope font-bold text-lg text-[var(--text-main)]">
              Career Discovery Interview
            </h3>
            <p className="text-xs text-[var(--text-secondary)] mt-1.5 leading-relaxed max-w-lg">
              Answer the remaining 2 questions regarding your preferred work environment to finalize your verified Career Match report.
            </p>

            <div className="mt-4 max-w-sm">
              <ProgressBar value={(careerProgress / 5) * 100} color="sage" height={6} />
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-[var(--border-line)] flex items-center justify-between">
            <Button variant="primary" size="sm" to="/career/interview" className="shadow-sm">
              Resume Interview →
            </Button>
            <span className="text-xs text-[var(--text-muted)]">Takes ~2 minutes</span>
          </div>
        </div>

        {/* Your Journey (5 cols) */}
        <div className="card p-6 lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)] mb-3">
              Your Journey Pipeline
            </p>

            {/* Step Sequence */}
            <div className="space-y-2.5">
              {[
                { stage: '1. Profile Setup', desc: '85% completed', status: 'done' },
                { stage: '2. Career Discovery', desc: 'In progress', status: 'active' },
                { stage: '3. University Match', desc: '6 saved options', status: 'done' },
                { stage: '4. FYP & Thesis Supporter', desc: 'Proposal draft ready', status: 'pending' },
                { stage: '5. Job Hunter Agent', desc: 'Matching active roles', status: 'pending' },
                { stage: '6. Career Future', desc: 'Long-term projection', status: 'pending' },
              ].map((step) => (
                <div key={step.stage} className="flex items-center justify-between text-xs py-1">
                  <div className="flex items-center gap-2.5">
                    <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold ${
                      step.status === 'done'
                        ? 'bg-[var(--primary-green,#536B5B)] text-white'
                        : step.status === 'active'
                          ? 'bg-[var(--soft-green,#E7EEE8)] border-2 border-[var(--primary-green,#536B5B)] text-[var(--primary-green,#536B5B)]'
                          : 'bg-[var(--border-line)] text-[var(--text-muted)]'
                    }`}>
                      {step.status === 'done' ? '✓' : ''}
                    </span>
                    <span className={`font-semibold ${step.status === 'active' ? 'text-[var(--primary-green,#536B5B)]' : 'text-[var(--text-main)]'}`}>
                      {step.stage}
                    </span>
                  </div>
                  <span className="text-[11px] text-[var(--text-muted)]">{step.desc}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 pt-3 border-t border-[var(--border-line)]">
            <Link to="/journey" className="text-xs font-semibold text-[var(--primary-green,#536B5B)] hover:underline inline-flex items-center gap-1">
              View Detailed Timeline <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>

      {/* ── 4. Four Core AI Agents ──────────────────────────── */}
      <div className="mb-7">
        <div className="flex items-center justify-between mb-3.5">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Four Core AI Agents
          </p>
          <span className="text-xs text-[var(--text-muted)]">Active Guidance</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Agent 1 */}
          <div className="card p-4 flex flex-col justify-between hover:border-[var(--primary-green,#536B5B)] transition-all">
            <div>
              <div className="w-9 h-9 rounded-xl bg-[var(--soft-green,#E7EEE8)] text-[var(--primary-green,#536B5B)] flex items-center justify-center">
                <Compass size={17} />
              </div>
              <h4 className="font-manrope font-bold text-sm text-[var(--text-main)] mt-3">Career Discovery</h4>
              <p className="text-xs text-[var(--text-secondary)] mt-1 leading-snug">Discover careers aligned with your natural strengths.</p>
            </div>
            <Link to="/career" className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--primary-green,#536B5B)] mt-4 hover:underline">
              Launch Agent <ArrowRight size={11} />
            </Link>
          </div>

          {/* Agent 2 */}
          <div className="card p-4 flex flex-col justify-between hover:border-[var(--primary-green,#536B5B)] transition-all">
            <div>
              <div className="w-9 h-9 rounded-xl bg-[var(--soft-green,#E7EEE8)] text-[var(--primary-green,#536B5B)] flex items-center justify-center">
                <GraduationCap size={17} />
              </div>
              <h4 className="font-manrope font-bold text-sm text-[var(--text-main)] mt-3">University Match</h4>
              <p className="text-xs text-[var(--text-secondary)] mt-1 leading-snug">Compare university cutoffs and your merit aggregate.</p>
            </div>
            <Link to="/universities" className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--primary-green,#536B5B)] mt-4 hover:underline">
              Match Universities <ArrowRight size={11} />
            </Link>
          </div>

          {/* Agent 3 */}
          <div className="card p-4 flex flex-col justify-between hover:border-[var(--primary-green,#536B5B)] transition-all">
            <div>
              <div className="w-9 h-9 rounded-xl bg-[var(--soft-green,#E7EEE8)] text-[var(--primary-green,#536B5B)] flex items-center justify-center">
                <FlaskConical size={17} />
              </div>
              <h4 className="font-manrope font-bold text-sm text-[var(--text-main)] mt-3">FYP & Thesis Supporter</h4>
              <p className="text-xs text-[var(--text-secondary)] mt-1 leading-snug">Market-relevant FYP ideas, document ingestion & thesis writer.</p>
            </div>
            <Link to="/fyp/studio" className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--primary-green,#536B5B)] mt-4 hover:underline">
              Open FYP Studio <ArrowRight size={11} />
            </Link>
          </div>

          {/* Agent 4 */}
          <div className="card p-4 flex flex-col justify-between hover:border-[var(--primary-green,#536B5B)] transition-all">
            <div>
              <div className="w-9 h-9 rounded-xl bg-[var(--soft-green,#E7EEE8)] text-[var(--primary-green,#536B5B)] flex items-center justify-center">
                <Briefcase size={17} />
              </div>
              <h4 className="font-manrope font-bold text-sm text-[var(--text-main)] mt-3">Job Hunter Agent</h4>
              <p className="text-xs text-[var(--text-secondary)] mt-1 leading-snug">Unified fresh grad & internship search across Pakistan.</p>
            </div>
            <Link to="/jobs" className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--primary-green,#536B5B)] mt-4 hover:underline">
              Search Jobs <ArrowRight size={11} />
            </Link>
          </div>

        </div>
      </div>

      {/* ── 5. Lower Section: Activity & Recommendations ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        
        {/* Recent Activity */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">
              Recent Activity
            </p>
            <Link to="/history" className="text-xs font-semibold text-[var(--primary-green,#536B5B)] hover:underline">
              View History
            </Link>
          </div>
          <div className="space-y-3.5">
            {recentActivity.map((item) => (
              <div key={item.id} className="flex justify-between items-start pb-3 border-b border-[var(--border-line)] last:border-0 last:pb-0">
                <div>
                  <h4 className="font-manrope font-bold text-xs text-[var(--text-main)]">{item.title}</h4>
                  <p className="text-[11px] text-[var(--text-muted)] mt-0.5">{item.category}</p>
                </div>
                <span className="text-[10px] text-[var(--text-muted)] shrink-0">{item.date}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recommended For You */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">
              Recommended For You
            </p>
            <span className="text-[10px] font-semibold text-[var(--primary-green,#536B5B)] bg-[var(--soft-green,#E7EEE8)] px-2 py-0.5 rounded">
              Actionable
            </span>
          </div>

          <div className="space-y-3.5">
            <div className="flex justify-between items-center gap-3 pb-3 border-b border-[var(--border-line)]">
              <div>
                <h4 className="font-manrope font-bold text-xs text-[var(--text-main)]">Complete your Career Discovery</h4>
                <p className="text-[11px] text-[var(--text-muted)] mt-0.5">Finalizing your interview unlocks full skill gap analysis.</p>
              </div>
              <Link to="/career/interview" className="text-xs font-semibold text-[var(--primary-green,#536B5B)] hover:underline shrink-0">
                Complete →
              </Link>
            </div>

            <div className="flex justify-between items-center gap-3 pb-3 border-b border-[var(--border-line)]">
              <div>
                <h4 className="font-manrope font-bold text-xs text-[var(--text-main)]">Review FAST NUCES admission deadline</h4>
                <p className="text-[11px] text-[var(--text-muted)] mt-0.5">Admissions close in 14 days for the BS CS fall session.</p>
              </div>
              <Link to="/universities" className="text-xs font-semibold text-[var(--primary-green,#536B5B)] hover:underline shrink-0">
                Review →
              </Link>
            </div>

            <div className="flex justify-between items-center gap-3">
              <div>
                <h4 className="font-manrope font-bold text-xs text-[var(--text-main)]">Develop testing strategy in FYP Studio</h4>
                <p className="text-[11px] text-[var(--text-muted)] mt-0.5">Strengthen your thesis proposal before supervisor review.</p>
              </div>
              <Link to="/fyp/studio" className="text-xs font-semibold text-[var(--primary-green,#536B5B)] hover:underline shrink-0">
                Open →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}