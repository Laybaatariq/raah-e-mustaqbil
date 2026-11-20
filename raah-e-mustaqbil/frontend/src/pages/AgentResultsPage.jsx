import React, { useMemo, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/* ========== AGENT METADATA ========== */
const AGENT_META = {
  careerGuide: {
    icon: '🎯',
    title: 'Career Guide',
    color: '#8FA28A',
    description: 'AI interviews you to find your ideal career path',
  },
  universitySuggester: {
    icon: '🏛️',
    title: 'University Suggester',
    color: '#B5C4B1',
    description: 'Find the best university match for your profile',
  },
  fypAssistant: {
    icon: '📚',
    title: 'FYP Guide',
    color: '#C9A961',
    description: 'Discover the perfect FYP topic with research papers',
  },
  academicPlanner: {
    icon: '💼',
    title: 'Job Portal',
    color: '#E8D5A3',
    description: 'Match your skills to real job opportunities',
  },
};

/* ========== CAREER DISCOVERY INTERVIEW ========== */
const careerSteps = [
  {
    title: 'Career Interests',
    question: 'What fields interest you the most?',
    multi: true,
    options: [
      { icon: '🏥', label: 'Medicine & Health' },
      { icon: '💻', label: 'Technology & IT' },
      { icon: '📈', label: 'Business & Finance' },
      { icon: '🎨', label: 'Arts & Design' },
      { icon: '📚', label: 'Education & Teaching' },
      { icon: '⚖️', label: 'Law & Politics' },
      { icon: '🏗️', label: 'Engineering' },
      { icon: '🔬', label: 'Research & Science' },
    ],
  },
  {
    title: 'Academic Strengths',
    question: 'Which subjects are you strongest in?',
    multi: true,
    options: [
      { icon: '📐', label: 'Mathematics' },
      { icon: '🧬', label: 'Biology' },
      { icon: '⚗️', label: 'Chemistry' },
      { icon: '⚛️', label: 'Physics' },
      { icon: '📝', label: 'English' },
      { icon: '💻', label: 'Computer Science' },
      { icon: '📊', label: 'Economics' },
      { icon: '📖', label: 'Urdu' },
    ],
  },
  {
    title: 'Work Style',
    question: 'What kind of work environment do you prefer?',
    multi: false,
    options: [
      { icon: '🏥', label: 'Hospital/Clinic' },
      { icon: '🏢', label: 'Corporate Office' },
      { icon: '🔬', label: 'Laboratory' },
      { icon: '🏠', label: 'Remote/Freelance' },
      { icon: '🎓', label: 'Academic Institution' },
      { icon: '🏗️', label: 'Field/On-site' },
    ],
  },
  {
    title: 'Salary Goals',
    question: 'What is your expected salary range (PKR/month)?',
    multi: false,
    options: [
      { icon: '💰', label: '50K-100K' },
      { icon: '💰', label: '100K-200K' },
      { icon: '💰', label: '200K-500K' },
      { icon: '💰', label: '500K+' },
    ],
  },
  {
    title: 'Motivation',
    question: 'What motivates you the most?',
    multi: false,
    options: [
      { icon: '❤️', label: 'Helping People' },
      { icon: '💡', label: 'Innovation & Technology' },
      { icon: '📊', label: 'Financial Success' },
      { icon: '🎓', label: 'Knowledge & Research' },
      { icon: '🌍', label: 'Social Impact' },
      { icon: '🏆', label: 'Leadership' },
    ],
  },
];

const careerResults = [
  { title: 'Medicine', match: 92, color: '#8FA28A', strengths: ['Strong Biology grades', 'Interest in helping people', 'Good analytical skills'], path: ['FSc Pre-Medical', 'MDCAT Entry Test', 'MBBS/BDS'], universities: ['King Edward Medical (93%)', 'LUMS (90%)', 'NUST (88%)'], salary: 'PKR 150K-300K/month', outlook: 'High demand in Pakistan' },
  { title: 'Computer Science', match: 78, color: '#B5C4B1', strengths: ['Strong Math skills', 'Interest in technology', 'Problem solving ability'], path: ['FSc Pre-Engineering/ICS', 'University Entry Test', 'BS Computer Science'], universities: ['LUMS (88%)', 'FAST (84%)', 'NUST (86%)'], salary: 'PKR 80K-200K/month', outlook: 'Fastest growing sector' },
  { title: 'Engineering', match: 65, color: '#C9A961', strengths: ['Strong Physics & Math', 'Analytical thinking', 'Technical aptitude'], path: ['FSc Pre-Engineering', 'ECAT Entry Test', 'BS Engineering'], universities: ['UET Lahore (85%)', 'NUST (87%)', 'GIKI (82%)'], salary: 'PKR 70K-180K/month', outlook: 'Steady demand' },
  { title: 'Business', match: 52, color: '#E8D5A3', strengths: ['Good communication', 'Leadership potential', 'Strategic thinking'], path: ['Intermediate (Commerce)', 'SAT/NTS Test', 'BBA/MBA'], universities: ['LUMS (90%)', 'IBA Karachi (88%)', 'CBM (80%)'], salary: 'PKR 60K-150K/month', outlook: 'Growing opportunities' },
];

/* ========== UNIVERSITY EXPLORER ========== */
const universityResults = [
  { name: 'LUMS', match: 92, risk: 'Target', merit: '85-95%', prevMerit: '88%', program: 'BS Computer Science', location: 'Lahore', fees: 'PKR 500K/year', scholarship: 'Need-based', deadline: 'Dec 2026', link: 'https://lums.edu.pk', alternatives: ['BS Software Eng (84%)', 'BS AI (88%)'] },
  { name: 'FAST NUCES', match: 95, risk: 'Safe', merit: '80-90%', prevMerit: '84%', program: 'BS Computer Science', location: 'Lahore', fees: 'PKR 300K/year', scholarship: 'Merit-based', deadline: 'Dec 2026', link: 'https://nu.edu.pk', alternatives: ['BS Data Science (82%)'] },
  { name: 'NUST', match: 90, risk: 'Target', merit: '82-92%', prevMerit: '86%', program: 'BS Computer Science', location: 'Islamabad', fees: 'PKR 350K/year', scholarship: 'Merit & Need-based', deadline: 'Nov 2026', link: 'https://nust.edu.pk', alternatives: ['BS Software Eng (85%)', 'BS AI (87%)'] },
  { name: 'UET Lahore', match: 88, risk: 'Safe', merit: '78-88%', prevMerit: '80%', program: 'BS Computer Science', location: 'Lahore', fees: 'PKR 100K/year', scholarship: 'Government funded', deadline: 'Jan 2027', link: 'https://uet.edu.pk', alternatives: ['BS Information Technology (76%)'] },
];

/* ========== FYP TOPICS ========== */
const fypTopics = [
  { title: 'AI-Based Student Counselor', description: 'Build an AI system that interviews students and provides academic/career guidance', tech: 'Python, React, BERT, Random Forest', difficulty: 'Medium', duration: '6 months', papers: 3, supervisor: 'Dr. Nauman Akhtar' },
  { title: 'Smart Scholarship Matcher', description: 'ML system that matches students with scholarships based on profile analysis', tech: 'Python, TensorFlow, Flask, React', difficulty: 'Medium', duration: '4 months', papers: 2, supervisor: 'Dr. Ayesha Naz' },
  { title: 'University Merit Predictor', description: 'Predict admission chances using historical merit data and student profiles', tech: 'Python, scikit-learn, React, Node.js', difficulty: 'Easy-Medium', duration: '4 months', papers: 4, supervisor: 'Dr. Hamid Khan' },
];

const researchPapers = [
  { title: 'AI-Based Academic Career Counselor', authors: 'Naeem et al. (2025)', publisher: 'International Journal of Innovations in Science', relevance: 92, link: '#' },
  { title: 'Machine Learning Framework for Career Prediction', authors: 'Nawaz & Amin (2025)', publisher: 'Preprints', relevance: 85, link: '#' },
  { title: 'Deep Learning for Student Performance Prediction', authors: 'Ahmed et al. (2024)', publisher: 'IEEE Access', relevance: 78, link: '#' },
];

/* ========== JOB MATCHES ========== */
const jobMatches = [
  { title: 'Software Engineer - AI Division', company: 'Systems Limited', location: 'Lahore', match: 95, salary: 'PKR 120K-180K/month', posted: '2 days ago', skills: ['Python', 'React', 'ML'], link: '#', type: 'Full-time' },
  { title: 'AI/ML Internship', company: 'PITB', location: 'Lahore', match: 88, salary: 'PKR 30K-50K/month', posted: '5 days ago', skills: ['Python', 'ML'], link: '#', type: 'Internship' },
  { title: 'Frontend Developer', company: 'Techlogix', location: 'Lahore', match: 82, salary: 'PKR 80K-120K/month', posted: '1 week ago', skills: ['React', 'JavaScript', 'CSS'], link: '#', type: 'Full-time' },
  { title: 'Data Analyst Intern', company: 'Jazz', location: 'Islamabad', match: 75, salary: 'PKR 25K-40K/month', posted: '3 days ago', skills: ['Python', 'SQL', 'Excel'], link: '#', type: 'Internship' },
];

/* ========== MAIN COMPONENT ========== */
export default function AgentResultsPage() {
  const { agentId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showInterview, setShowInterview] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [selections, setSelections] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [compareList, setCompareList] = useState([]);

  const agent = AGENT_META[agentId] || AGENT_META.careerGuide;
  const name = user?.name || user?.email?.split('@')[0] || 'Student';

  const handleSelect = (stepIdx, option, multi) => {
    setSelections(prev => {
      const current = prev[stepIdx] || (multi ? [] : null);
      if (multi) {
        const exists = current.includes(option);
        return { ...prev, [stepIdx]: exists ? current.filter(c => c !== option) : [...current, option] };
      }
      return { ...prev, [stepIdx]: option };
    });
  };

  const nextStep = () => {
    if (currentStep < careerSteps.length - 1) setCurrentStep(s => s + 1);
    else { setShowInterview(false); setShowResults(true); }
  };

  const prevStep = () => { if (currentStep > 0) setCurrentStep(s => s - 1); };

  const toggleCompare = (name) => {
    setCompareList(prev => prev.includes(name) ? prev.filter(n => n !== name) : prev.length < 3 ? [...prev, name] : prev);
  };

  /* ===== RENDER: Career Discovery Interview Mode ===== */
  if (agentId === 'careerGuide' && showInterview) {
    const step = careerSteps[currentStep];
    const progress = ((currentStep + 1) / careerSteps.length) * 100;

    return (
      <DashboardShell agent={agent} name={name} onBack={() => navigate('/dashboard')}>
        <div className="workflow-container">
          {/* Progress */}
          <div className="workflow-progress">
            <span style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.5)', marginRight: '1rem' }}>
              Step {currentStep + 1} of {careerSteps.length}
            </span>
            <div className="progress-bar" style={{ flex: 1 }}>
              <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
            </div>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#8FA28A', marginLeft: '1rem' }}>{Math.round(progress)}%</span>
          </div>

          {/* Step Dots */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginBottom: '2rem' }}>
            {careerSteps.map((_, i) => (
              <div key={i} className={`step-dot ${i < currentStep ? 'completed' : i === currentStep ? 'active' : ''}`} />
            ))}
          </div>

          {/* AI Message */}
          <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #8FA28A, #6B7D66)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1rem', flexShrink: 0,
              }}>🤖</div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: '#8FA28A', marginBottom: '0.25rem' }}>AI Career Guide</div>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.9375rem', lineHeight: 1.6 }}>
                  "Assalam-o-Alaikum! Let's discover your ideal career path! I'll ask you a few questions to understand your strengths and interests."
                </p>
              </div>
            </div>
          </div>

          {/* Question */}
          <div style={{ marginBottom: '0.5rem' }}>
            <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.125rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '0.5rem' }}>
              📝 Step {currentStep + 1}: {step.title}
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9375rem', marginBottom: '1.5rem' }}>
              {step.question}
            </p>
          </div>

          {/* Options Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '0.75rem', marginBottom: '2rem' }}>
            {step.options.map((opt) => {
              const selected = (selections[currentStep] || (step.multi ? [] : null));
              const isSelected = step.multi ? selected.includes(opt.label) : selected === opt.label;
              return (
                <div key={opt.label}
                  className={`selection-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleSelect(currentStep, opt.label, step.multi)}>
                  <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{opt.icon}</div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 500, color: isSelected ? '#FFFFFF' : 'rgba(255,255,255,0.7)' }}>{opt.label}</div>
                  {isSelected && <div style={{ marginTop: '0.5rem', color: '#8FA28A', fontSize: '0.75rem', fontWeight: 600 }}>✓ Selected</div>}
                </div>
              );
            })}
          </div>

          {/* Navigation */}
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <button className="mag-btn mag-btn-secondary" onClick={prevStep} disabled={currentStep === 0} style={{ opacity: currentStep === 0 ? 0.3 : 1 }}>← Previous</button>
            <button className="mag-btn mag-btn-primary" onClick={nextStep}>
              {currentStep === careerSteps.length - 1 ? '✨ See Results' : 'Continue →'}
            </button>
          </div>

          <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>
            💡 Tip: {step.multi ? 'Select all that apply' : 'Choose one option'} - we'll narrow down based on your answers
          </p>
        </div>
      </DashboardShell>
    );
  }

  /* ===== RENDER: Career Discovery Results ===== */
  if (agentId === 'careerGuide') {
    return (
      <DashboardShell agent={agent} name={name} onBack={() => navigate('/dashboard')}>
        <div style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: '#FFFFFF' }}>
            🎉 Your Career Report is Ready!
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: '0.5rem' }}>Based on your responses, here are your top career matches.</p>
        </div>

        {/* Match Bars */}
        <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '1rem' }}>📊 Your Career Matches</h3>
          {careerResults.map((r, i) => (
            <div key={r.title} className="result-bar">
              <span className="result-bar-label">{r.title}</span>
              <div className="result-bar-track">
                <div className={`result-bar-fill ${i === 1 ? '' : i === 2 ? 'green' : i === 3 ? 'golden' : 'coral'}`} style={{ width: `${r.match}%` }} />
              </div>
              <span className="result-bar-value">{r.match}%</span>
            </div>
          ))}
        </div>

        {/* Detailed Results */}
        {careerResults.map((r) => (
          <div key={r.title} className="glass-card" style={{ padding: '1.5rem', marginBottom: '1rem', borderLeft: `3px solid ${r.color}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.125rem', fontWeight: 700, color: '#FFFFFF' }}>
                {r.title} <span style={{ fontSize: '0.875rem', color: r.color }}>({r.match}% Match)</span>
              </h3>
              <span className="tag tag-success" style={{ background: `${r.color}18`, color: r.color, border: `1px solid ${r.color}30` }}>{r.match}%</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Your Strengths</div>
                {r.strengths.map(s => <div key={s} style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)', marginBottom: '0.25rem' }}>✅ {s}</div>)}
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Recommended Path</div>
                {r.path.map((p, i) => <div key={p} style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)', marginBottom: '0.25rem' }}>{i + 1}. {p}</div>)}
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Top Universities</div>
                {r.universities.map(u => <div key={u} style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)', marginBottom: '0.25rem' }}>🏛️ {u}</div>)}
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 600, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>Career Outlook</div>
                <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)', marginBottom: '0.25rem' }}>💰 {r.salary}</div>
                <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>📈 {r.outlook}</div>
              </div>
            </div>
          </div>
        ))}

        {/* Next Steps */}
        <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1rem' }}>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '0.75rem' }}>📋 Suggested Next Steps</h3>
          <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)', lineHeight: 2 }}>
            <div>1. 🎓 Focus on your top-matched field with 90%+ target</div>
            <div>2. 📝 Start preparation plan (6-month timeline)</div>
            <div>3. 🏛️ Research universities and deadlines</div>
            <div>4. 📄 Prepare application documents</div>
          </div>
        </div>

        <ActionButtons agentId="careerGuide" onRetake={() => { setShowInterview(true); setCurrentStep(0); setSelections({}); }} />
      </DashboardShell>
    );
  }

  /* ===== RENDER: University Explorer ===== */
  if (agentId === 'universitySuggester') {
    return (
      <DashboardShell agent={agent} name={name} onBack={() => navigate('/dashboard')}>
        {/* Input Form */}
        {!showResults && (
          <>
            <div style={{ marginBottom: '1.5rem' }}>
              <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: '#FFFFFF' }}>📝 Tell Us About Your Academic Profile</h2>
            </div>
            <div className="glass-card" style={{ padding: '2rem', marginBottom: '1.5rem' }}>
              <div style={{ marginBottom: '1.25rem' }}>
                <label className="form-label">📊 Inter/Intermediate Marks (%)</label>
                <input type="range" min="0" max="100" defaultValue="82" style={{ width: '100%', accentColor: '#8FA28A' }} />
                <div style={{ textAlign: 'center', color: '#B5C4B1', fontWeight: 700, fontSize: '1.25rem', marginTop: '0.5rem' }}>82%</div>
              </div>
              <div style={{ marginBottom: '1.25rem' }}>
                <label className="form-label">🎯 Field of Study</label>
                <select className="form-select" defaultValue="cs">
                  <option value="cs">Computer Science</option>
                  <option value="eng">Engineering</option>
                  <option value="med">Medicine</option>
                  <option value="bus">Business</option>
                </select>
              </div>
              <div style={{ marginBottom: '1.25rem' }}>
                <label className="form-label">💰 Budget Preference</label>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  {['Low (Government)', 'Medium (Private)', 'High (Premium)', 'No Preference'].map(b => (
                    <div key={b} className="selection-card" style={{ padding: '0.5rem 1rem', fontSize: '0.8125rem', flex: '1 1 auto', minWidth: '120px' }}>{b}</div>
                  ))}
                </div>
              </div>
              <div style={{ marginBottom: '1.25rem' }}>
                <label className="form-label">📍 Location Preference</label>
                <select className="form-select" defaultValue="all">
                  <option value="all">All Pakistan</option>
                  <option value="lahore">Lahore</option>
                  <option value="karachi">Karachi</option>
                  <option value="islamabad">Islamabad</option>
                </select>
              </div>
              <button className="btn-primary" style={{ width: '100%' }} onClick={() => setShowResults(true)}>🔍 Find Universities</button>
              <p style={{ textAlign: 'center', marginTop: '0.75rem', fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>💡 Real-time merit data from IlmKiDunya, Eduvision, and university sites</p>
            </div>
          </>
        )}

        {/* Results */}
        {showResults && (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: '#FFFFFF' }}>🏛️ Your University Matches</h2>
                <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.875rem' }}>Your Marks: 82% · Field: Computer Science · {universityResults.length} Found</p>
              </div>
              <button className="btn-secondary" onClick={() => setShowResults(false)} style={{ padding: '0.5rem 1rem', fontSize: '0.8125rem' }}>← Modify Search</button>
            </div>

            {universityResults.map((u) => (
              <div key={u.name} className="glass-card" style={{ padding: '1.5rem', marginBottom: '1rem', borderLeft: `3px solid ${u.match >= 95 ? '#8FA28A' : u.match >= 88 ? '#C9A961' : '#E8D5A3'}` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.125rem', fontWeight: 700, color: '#FFFFFF' }}>🏛️ {u.name}</h3>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <span className={`risk-${u.risk.toLowerCase()}`} style={{ padding: '0.25rem 0.625rem', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 600 }}>{u.risk} University</span>
                    <span style={{ background: `${u.match >= 90 ? '#8FA28A' : '#C9A961'}18`, color: u.match >= 90 ? '#8FA28A' : '#C9A961', padding: '0.25rem 0.625rem', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 600, border: `1px solid ${u.match >= 90 ? '#8FA28A' : '#C9A961'}30` }}>Match: {u.match}%</span>
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.75rem', marginBottom: '0.75rem' }}>
                  <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>📋 {u.program}</div>
                  <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>📊 Merit: {u.merit}</div>
                  <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>📍 {u.location}</div>
                  <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>💰 {u.fees}</div>
                  <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>🎓 {u.scholarship}</div>
                  <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>⏰ Deadline: {u.deadline}</div>
                </div>

                {u.alternatives.length > 0 && (
                  <div style={{ marginBottom: '0.75rem' }}>
                    <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.4)', fontWeight: 600 }}>ALTERNATIVE DEGREES:</span>
                    {u.alternatives.map(a => <div key={a} style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.6)' }}>• {a}</div>)}
                  </div>
                )}

                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <button className="btn-secondary" style={{ padding: '0.4rem 0.875rem', fontSize: '0.75rem' }} onClick={() => toggleCompare(u.name)}>
                    {compareList.includes(u.name) ? '✓ Comparing' : '+ Compare'}
                  </button>
                  <a href={u.link} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: '0.4rem 0.875rem', fontSize: '0.75rem', textDecoration: 'none' }}>Apply →</a>
                </div>
              </div>
            ))}

            {/* Comparison Table */}
            {compareList.length > 0 && (
              <div className="glass-card" style={{ padding: '1.5rem', marginTop: '1rem' }}>
                <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '1rem' }}>📊 Compare Selected</h3>
                <div style={{ overflowX: 'auto' }}>
                  <table className="compare-table">
                    <thead>
                      <tr>
                        <th>University</th><th>Merit</th><th>Match</th><th>Fees</th><th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {compareList.map(name => {
                        const u = universityResults.find(ur => ur.name === name);
                        if (!u) return null;
                        return (
                          <tr key={name}>
                            <td style={{ fontWeight: 600, color: '#FFFFFF' }}>{u.name}</td>
                            <td style={{ color: 'rgba(255,255,255,0.7)' }}>{u.merit}</td>
                            <td style={{ color: '#8FA28A', fontWeight: 600 }}>{u.match}%</td>
                            <td style={{ color: 'rgba(255,255,255,0.7)' }}>{u.fees}</td>
                            <td><button className="btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.6875rem' }}>View</button></td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>
              💡 Tip: Apply to 3 universities: 1 Dream, 2 Target, 1 Safe
            </p>
          </>
        )}
      </DashboardShell>
    );
  }

  /* ===== RENDER: FYP/Thesis Finder ===== */
  if (agentId === 'fypAssistant') {
    return (
      <DashboardShell agent={agent} name={name} onBack={() => navigate('/dashboard')}>
        <div style={{ marginBottom: '1.5rem' }}>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: '#FFFFFF' }}>📚 FYP/Thesis Finder</h2>
          <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: '0.5rem' }}>Find your perfect FYP topic backed by research papers</p>
        </div>

        {/* Profile Summary */}
        <div className="glass-card" style={{ padding: '1.25rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>YOUR PROFILE</span>
            <span className="tag tag-purple">Major: Computer Science</span>
            <span className="tag tag-cyan">Python, React, ML</span>
            <span className="tag tag-success">Difficulty: Medium</span>
          </div>
        </div>

        {/* Research Papers */}
        <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '1rem' }}>🔬 Research Papers (Google Scholar)</h3>
          {researchPapers.map((p, i) => (
            <div key={i} style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', marginBottom: '0.5rem', border: '1px solid rgba(255,255,255,0.04)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 600, color: '#FFFFFF' }}>📄 {p.title}</div>
                  <div style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.5)', marginTop: '0.25rem' }}>{p.authors} · {p.publisher}</div>
                </div>
                <span className="tag tag-cyan">Relevance: {p.relevance}%</span>
              </div>
            </div>
          ))}
        </div>

        {/* Suggested FYP Topics */}
        <div className="glass-card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '1rem' }}>💡 Suggested FYP Topics</h3>
          {fypTopics.map((topic, i) => (
            <div key={i} style={{ padding: '1.25rem', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', marginBottom: '0.75rem', border: '1px solid rgba(255,255,255,0.06)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <h4 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', fontWeight: 600, color: '#FFFFFF' }}>📋 Topic {i + 1}: {topic.title}</h4>
                <span className={`tag ${topic.difficulty === 'Easy-Medium' ? 'tag-success' : 'tag-golden'}`}>{topic.difficulty}</span>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6, marginBottom: '0.75rem' }}>{topic.description}</p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                {topic.tech.split(', ').map(t => <span key={t} className="tag tag-purple" style={{ fontSize: '0.6875rem' }}>{t}</span>)}
              </div>
              <div style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.5)' }}>
                ⏱️ {topic.duration} · 📄 {topic.papers} papers · 👨‍🏫 {topic.supervisor}
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.75rem' }}>
                <button className="btn-secondary" style={{ padding: '0.375rem 0.875rem', fontSize: '0.75rem' }}>💾 Save Topic</button>
                <button className="btn-secondary" style={{ padding: '0.375rem 0.875rem', fontSize: '0.75rem' }}>📄 View Papers</button>
                <button className="btn-secondary" style={{ padding: '0.375rem 0.875rem', fontSize: '0.75rem' }}>🔄 Get Similar</button>
              </div>
            </div>
          ))}
        </div>
      </DashboardShell>
    );
  }

  /* ===== RENDER: Job/Internship Matcher ===== */
  return (
    <DashboardShell agent={agent} name={name} onBack={() => navigate('/dashboard')}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: '#FFFFFF' }}>💼 Job/Internship Matcher</h2>
        <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: '0.5rem' }}>Find your dream job matched to your skills</p>
      </div>

      {/* Skills Profile */}
      <div className="glass-card" style={{ padding: '1.25rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>YOUR SKILLS</span>
          {['Python', 'React', 'Machine Learning', 'JavaScript'].map(s => (
            <span key={s} className="tag tag-cyan">{s}</span>
          ))}
          <span className="tag tag-purple">📍 Lahore</span>
          <span className="tag tag-golden">💼 Full-time</span>
        </div>
      </div>

      {/* Job Results */}
      {jobMatches.map((job, i) => (
        <div key={i} className="glass-card" style={{ padding: '1.25rem', marginBottom: '1rem', borderLeft: `3px solid ${job.match >= 90 ? '#8FA28A' : job.match >= 80 ? '#C9A961' : '#E8D5A3'}` }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <div>
              <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: '1rem', fontWeight: 600, color: '#FFFFFF' }}>💼 {job.title}</h3>
              <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)', marginTop: '0.25rem' }}>{job.company} · {job.location} · {job.type}</div>
            </div>
            <span style={{ background: `${job.match >= 90 ? '#8FA28A' : '#C9A961'}18`, color: job.match >= 90 ? '#8FA28A' : '#C9A961', padding: '0.25rem 0.625rem', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 600, border: `1px solid ${job.match >= 90 ? '#8FA28A' : '#C9A961'}30` }}>
              Match: {job.match}%
            </span>
          </div>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>💰 {job.salary}</span>
            <span style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.5)' }}>Posted: {job.posted}</span>
          </div>

          <div style={{ display: 'flex', gap: '0.375rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
            {job.skills.map(s => (
              <span key={s} className="tag tag-purple" style={{ fontSize: '0.6875rem' }}>{s}</span>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <a href={job.link} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ padding: '0.375rem 0.875rem', fontSize: '0.75rem', textDecoration: 'none' }}>Apply Now →</a>
            <button className="btn-secondary" style={{ padding: '0.375rem 0.875rem', fontSize: '0.75rem' }}>💾 Save</button>
          </div>
        </div>
      ))}
    </DashboardShell>
  );
}

/* ========== SHARED LAYOUT WRAPPER ========== */
function DashboardShell({ agent, name, onBack, children }) {
  return (
    <div>
      <div className="animated-gradient-bg" />
      {/* Top Navbar */}
      <nav className="navbar scrolled">
        <div className="nav-container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button onClick={onBack} style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', fontSize: '1rem', padding: '0.5rem' }}>← Back to Dashboard</button>
          </div>
          <div className="nav-links">
            <span style={{ fontSize: '1.25rem' }}>{agent.icon}</span>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#FFFFFF' }}>{agent.title}</span>
          </div>
          <div className="nav-links">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{
                width: '28px', height: '28px', borderRadius: '50%',
                background: 'linear-gradient(135deg, #8FA28A, #6B7D66)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.6875rem', fontWeight: 700, color: '#FFFFFF',
              }}>{name.charAt(0).toUpperCase()}</div>
            </div>
          </div>
        </div>
      </nav>

      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '6rem 1.5rem 2rem' }}>
        {children}
      </div>
    </div>
  );
}

function ActionButtons({ agentId, onRetake }) {
  const navigate = useNavigate();
  return (
    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '1.5rem' }}>
      <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.8125rem' }} onClick={() => navigate('/dashboard')}>📊 Track Progress</button>
      <button className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8125rem' }} onClick={() => navigate('/results/universitySuggester')}>🏛️ University Suggestions</button>
      <button className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.8125rem' }} onClick={onRetake}>🔄 Retake Assessment</button>
    </div>
  );
}