import React, { useState } from 'react';
import AppLayout from '../../components/layout/AppLayout';
import Button from '../../components/ui/Button';
import ProgressBar from '../../components/ui/ProgressBar';
import { useToast } from '../../components/ui/Toast';
import {
  Compass, GraduationCap, Check, X, Star, ArrowRight,
  BookOpen, Pencil, Save, AlertCircle, Sparkles, FileText
} from '../../components/ui/icons';

const initialProject = {
  title: 'Personalized Academic & Career Guidance System for Pakistani Students',
  overview: 'A digital counseling platform designed to map Pakistani secondary and higher education milestones, computing merit eligibility across 50+ national universities, identifying skill gaps, and generating structured semester roadmaps.',
  problemStatement: 'Students across Pakistan frequently face critical guidance gaps between Matric/FSc and University entrance, leading to suboptimal career choices, uncalculated merit applications, and severe post-graduation skill mismatches.',
  objectives: '1. Build an accurate merit calculation engine for public and private Pakistani universities.\n2. Design dynamic career pathway simulators aligned with domestic industry trends.\n3. Create an academic planning and FYP management workspace.',
  scope: 'Focuses on secondary (Matric/O-Level), higher secondary (FSc/ICS/A-Level), and undergraduate computing/engineering students across Punjab, Sindh, KPK, and Islamabad.',
  methodology: 'Agile design-driven research utilizing student interviews, university admission dataset indexing, and heuristic evaluation of counseling interaction workflows.',
  modules: '1. Profile Assessment & Interest Mapping\n2. Career Discovery Questionnaire\n3. University Eligibility Calculator & Shortlisting Matrix\n4. Semester-by-Semester Academic Planner\n5. Final Year Project Studio Workspace',
  architecture: 'Client-side React SPA with localized state management, modular REST service abstraction, responsive Tailwind CSS design system tokens, and client-side PDF export compilation.',
  technology: 'React 18, Tailwind CSS, Framer Motion, Vite, Lucide Icons, LocalStorage persistence.',
  timeline: 'Semester 7: Literature Review & Proposal defense (Completed)\nSemester 8 Month 1-2: Core engine & Frontend development (In Progress)\nSemester 8 Month 3: Testing & User feedback\nSemester 8 Month 4: Final Thesis Defense & Documentation',
  testing: 'Unit test validation for merit calculation formulas, usability testing with 25 undergraduate students, cross-browser responsiveness testing, and accessibility audit.',
  documentation: 'Comprehensive IEEE-format thesis document, IEEE 830 SRS software requirement specifications, architectural diagram documentation, and user guidance manual.'
};

const navigationItems = [
  { key: 'overview', label: '1. Overview' },
  { key: 'problemStatement', label: '2. Problem Statement' },
  { key: 'objectives', label: '3. Objectives' },
  { key: 'scope', label: '4. Scope' },
  { key: 'methodology', label: '5. Methodology' },
  { key: 'modules', label: '6. Modules' },
  { key: 'architecture', label: '7. Architecture' },
  { key: 'technology', label: '8. Technology' },
  { key: 'timeline', label: '9. Timeline' },
  { key: 'testing', label: '10. Testing' },
  { key: 'documentation', label: '11. Documentation' },
];

export default function FYPStudioPage() {
  const toast = useToast();
  const [project, setProject] = useState(initialProject);
  const [activeSection, setActiveSection] = useState('overview');
  const [editingSection, setEditingSection] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  const handleStartEdit = (key) => {
    setEditingSection(key);
    setEditValue(project[key] || '');
  };

  const handleSaveEdit = (key) => {
    setProject((prev) => ({ ...prev, [key]: editValue }));
    setEditingSection(null);
    toast.success('Section Updated', 'Your thesis section draft has been saved.');
  };

  const handleAiAction = (actionType) => {
    if (!editingSection) return;
    setAiLoading(true);

    setTimeout(() => {
      let updated = editValue;
      if (actionType === 'academic') {
        updated = editValue + ' This framework strictly complies with HEC undergraduate thesis guidelines and standard software engineering practices.';
      } else if (actionType === 'expand') {
        updated = editValue + '\n\nFurthermore, the module evaluates operational feasibility, stakeholder feedback loops, and scalability within Pakistani academic institutions.';
      } else if (actionType === 'shorten') {
        const sentences = editValue.split('. ');
        updated = sentences.slice(0, Math.max(1, Math.floor(sentences.length / 2))).join('. ') + '.';
      }

      setEditValue(updated);
      setAiLoading(false);
      toast.success('Refinement Applied', 'Content styled with academic precision.');
    }, 600);
  };

  return (
    <AppLayout>
      {/* ── Studio Header ── */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="kicker mb-1">Final Year Project Workspace</p>
          <h1 className="font-manrope font-extrabold text-2xl sm:text-3xl text-[var(--text-main)]">
            FYP Studio
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-1">
            Develop and organize your project proposal, architecture, and thesis chapters in a structured academic environment.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => toast.info('Export Ready', 'Thesis draft compiled for review.')}
          >
            Export Proposal (PDF)
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => toast.success('Saved', 'All 11 workspace sections saved.')}
          >
            Save All Changes
          </Button>
        </div>
      </div>

      {/* ── 3-Column Professional Academic Workspace ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* ── 1. Left Navigation (3 cols) ── */}
        <div className="lg:col-span-3 space-y-4">
          <div className="card p-4">
            <div className="pb-3 mb-3 border-b border-[var(--border-line)]">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Thesis Sections
              </p>
              <h3 className="font-manrope font-bold text-xs text-[var(--text-main)] mt-1 truncate">
                {project.title}
              </h3>
            </div>

            <nav className="space-y-1" aria-label="Thesis sections navigation">
              {navigationItems.map((item) => {
                const isActive = activeSection === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      setActiveSection(item.key);
                      if (editingSection) setEditingSection(null);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-all flex items-center justify-between ${
                      isActive
                        ? 'bg-[var(--soft-green,#E7EEE8)] text-[var(--primary-green,#536B5B)] font-bold shadow-xs'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-elevated)] hover:text-[var(--text-main)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {project[item.key] && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary-green,#536B5B)]" />
                    )}
                  </button>
                );
              })}
            </nav>

            <div className="mt-4 pt-3 border-t border-[var(--border-line)]">
              <div className="flex justify-between items-center text-xs mb-1.5">
                <span className="text-[var(--text-muted)] font-medium">Thesis Progress</span>
                <span className="font-bold text-[var(--primary-green,#536B5B)]">75%</span>
              </div>
              <ProgressBar value={75} color="sage" height={5} />
            </div>
          </div>
        </div>

        {/* ── 2. Center Main Editor (6 cols) ── */}
        <div className="lg:col-span-6 space-y-4">
          <div className="card p-6 min-h-[480px] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[var(--border-line)]">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--primary-green,#536B5B)]">
                    Active Chapter
                  </span>
                  <h2 className="font-manrope font-bold text-lg text-[var(--text-main)] capitalize mt-0.5">
                    {activeSection.replace(/([A-Z])/g, ' $1')}
                  </h2>
                </div>

                {editingSection !== activeSection && (
                  <Button
                    variant="secondary"
                    size="xs"
                    onClick={() => handleStartEdit(activeSection)}
                  >
                    <Pencil size={12} /> Edit Section
                  </Button>
                )}
              </div>

              {editingSection === activeSection ? (
                <div className="space-y-4">
                  <textarea
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    rows={12}
                    className="w-full p-4 text-sm text-[var(--text-main)] bg-[var(--bg-surface)] border border-[var(--border-line)] rounded-xl outline-none focus:border-[var(--primary-green,#536B5B)] focus:ring-2 focus:ring-[var(--primary-green,#536B5B)]/15 leading-relaxed font-normal"
                    placeholder="Write or refine this section..."
                  />

                  {/* Contextual Academic Helpers */}
                  <div className="flex flex-wrap items-center gap-2 p-2.5 rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-line)]">
                    <span className="text-[11px] font-semibold text-[var(--text-muted)] flex items-center gap-1.5 mr-1">
                      Academic Assistant:
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAiAction('academic')}
                      disabled={aiLoading}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--bg-surface)] text-[var(--text-main)] border border-[var(--border-line)] hover:border-[var(--primary-green,#536B5B)] transition-all"
                    >
                      Academic Polish
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAiAction('expand')}
                      disabled={aiLoading}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--bg-surface)] text-[var(--text-main)] border border-[var(--border-line)] hover:border-[var(--primary-green,#536B5B)] transition-all"
                    >
                      Expand Detail
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAiAction('shorten')}
                      disabled={aiLoading}
                      className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--bg-surface)] text-[var(--text-main)] border border-[var(--border-line)] hover:border-[var(--primary-green,#536B5B)] transition-all"
                    >
                      Summarize
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-2">
                  <p className="text-sm text-[var(--text-main)] leading-relaxed whitespace-pre-wrap font-normal">
                    {project[activeSection] || 'No content written for this section yet. Click Edit Section to begin drafting.'}
                  </p>
                </div>
              )}
            </div>

            {editingSection === activeSection && (
              <div className="mt-6 pt-4 border-t border-[var(--border-line)] flex items-center justify-end gap-2.5">
                <Button variant="ghost" size="sm" onClick={() => setEditingSection(null)}>
                  Cancel
                </Button>
                <Button variant="primary" size="sm" onClick={() => handleSaveEdit(activeSection)}>
                  Save Section
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* ── 3. Right Insights Panel (3 cols) ── */}
        <div className="lg:col-span-3 space-y-4">
          
          {/* Project Health Card */}
          <div className="card p-5">
            <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--text-muted)] mb-3.5">
              Thesis Health
            </h4>
            <div className="space-y-3 text-xs">
              {[
                { label: 'Proposal & Scope', val: 100 },
                { label: 'System Architecture', val: 85 },
                { label: 'Testing Methodology', val: 50 },
                { label: 'Final Documentation', val: 40 },
              ].map((row) => (
                <div key={row.label}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-[var(--text-secondary)] font-medium">{row.label}</span>
                    <span className="font-bold text-[var(--text-main)]">{row.val}%</span>
                  </div>
                  <ProgressBar value={row.val} color="sage" height={4} />
                </div>
              ))}
            </div>
          </div>

          {/* Supervisor Information */}
          <div className="card p-5">
            <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--text-muted)] mb-3">
              Supervisor Details
            </h4>
            <p className="text-xs font-bold text-[var(--text-main)]">Dr. Arshad Ali</p>
            <p className="text-[11px] text-[var(--text-muted)] mt-0.5">Department of Computer Science</p>
            <div className="mt-3 pt-2.5 border-t border-[var(--border-line)] text-[11px] text-[var(--text-secondary)]">
              Next Review: <strong>Thursday, 3:00 PM</strong>
            </div>
          </div>

          {/* What's Missing Checklist */}
          <div className="card p-5">
            <div className="flex items-center gap-1.5 mb-2.5">
              <AlertCircle size={14} className="text-[#B99652]" />
              <h4 className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                Next Deliverables
              </h4>
            </div>
            <ul className="space-y-2 text-xs text-[var(--text-secondary)]">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B99652] mt-1.5 shrink-0" />
                <span>Formalize test cases for calculation engine</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B99652] mt-1.5 shrink-0" />
                <span>Complete bibliography references in IEEE style</span>
              </li>
            </ul>
          </div>

        </div>

      </div>
    </AppLayout>
  );
}
