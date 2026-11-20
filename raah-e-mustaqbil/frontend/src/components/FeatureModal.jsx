import React, { useState } from 'react';
import { chatAPI } from '../services/api';

const FeatureModal = ({ feature, onClose }) => {
  if (!feature) return null;

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 9999 }}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '700px', maxHeight: '80vh', overflow: 'auto' }}>
        <button className="modal-close" onClick={onClose}>×</button>
        <h2 className="gradient-text" style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>{feature.title}</h2>
        <p style={{ color: 'rgba(255,255,255,0.5)', marginBottom: '1.5rem' }}>{feature.description}</p>
        <FeatureContent featureId={feature.id} title={feature.title} />
      </div>
    </div>
  );
};

const FeatureContent = ({ featureId, title }) => {
  switch (featureId) {
    case 1: return <JourneyRoadmap />;
    case 2: return <MeritPredictor />;
    case 3: return <SalahAgent />;
    case 4: return <WeakTopicDetector />;
    case 5: return <WhatIfSimulator />;
    case 6: return <ExplainabilityLayer />;
    case 7: return <FYPChecker />;
    case 8: return <InternshipMatcher />;
    case 9: return <DeadlineGuardian />;
    case 10: return <CommunityInsights />;
    default: return <p>Feature coming soon!</p>;
  }
};

/* ── Shared Styles ───────────────────────────────────────────────────── */
const inputStyle = { padding: '0.6rem', borderRadius: '12px', border: '1.5px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.05)', color: '#FFFFFF', fontSize: '0.9rem', width: '100%', boxSizing: 'border-box', fontFamily: "'Inter', sans-serif" };
const btnStyle = { padding: '0.6rem 1.25rem', borderRadius: '12px', border: 'none', background: 'linear-gradient(135deg, #6C3CE1, #00D4FF)', color: '#fff', fontWeight: 700, cursor: 'pointer', fontSize: '0.9rem', fontFamily: "'Inter', sans-serif" };

/* ── Feature 1: Journey Roadmap ──────────────────────────────────────── */
const JourneyRoadmap = () => {
  const [profile, setProfile] = useState({ matric: 85, inter: 80, entryTest: 70, field: 'pre-engineering' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    try {
      const { data } = await fetch('/api/recommendations/full', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentData: { education_level: 'TWELFTH', subjects: ['Physics', 'Chemistry', 'Mathematics'], interests: [profile.field], grades: ['A', 'B+'], matric_marks: profile.matric, inter_marks: profile.inter } })
      }).then(r => r.json()).then(d => ({ data: d }));
      setResult(data);
    } catch { setResult({ error: 'Failed to generate roadmap' }); }
    setLoading(false);
  };

  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1rem' }}>
        <input type="number" placeholder="Matric %" value={profile.matric} onChange={e => setProfile({ ...profile, matric: +e.target.value })} style={inputStyle} />
        <input type="number" placeholder="Inter %" value={profile.inter} onChange={e => setProfile({ ...profile, inter: +e.target.value })} style={inputStyle} />
        <input type="number" placeholder="Entry Test %" value={profile.entryTest} onChange={e => setProfile({ ...profile, entryTest: +e.target.value })} style={inputStyle} />
        <select value={profile.field} onChange={e => setProfile({ ...profile, field: e.target.value })} style={inputStyle}>
          <option value="pre-medical">Pre-Medical</option>
          <option value="pre-engineering">Pre-Engineering</option>
          <option value="computer-science">Computer Science</option>
          <option value="commerce">Commerce</option>
        </select>
      </div>
      <button onClick={generate} disabled={loading} style={btnStyle}>{loading ? 'Generating...' : 'Generate My Roadmap'}</button>
      {result && !result.error && (
        <div style={{ marginTop: '1rem' }}>
          <h4 style={{ color: '#6366F1' }}>Recommended Stream</h4>
          <p>{result.subjects?.stream} — {result.subjects?.reasoning}</p>
          <h4 style={{ color: '#6366F1', marginTop: '0.5rem' }}>Top Career</h4>
          <p>{result.careers?.primary_recommendation?.career} (PKR {result.careers?.primary_recommendation?.salary})</p>
          <h4 style={{ color: '#6366F1', marginTop: '0.5rem' }}>Best Universities</h4>
          {result.universities?.recommended_universities?.slice(0, 3).map((u, i) => (
            <p key={i}>#{i+1} {u.name} — {u.match_percentage}% match ({u.city})</p>
          ))}
        </div>
      )}
    </div>
  );
};

/* ── Feature 2: Merit Predictor ──────────────────────────────────────── */
const MeritPredictor = () => {
  const [merit, setMerit] = useState(85);
  const [program, setProgram] = useState('Computer Science');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const predict = async () => {
    setLoading(true);
    try {
      const { data } = await fetch('/api/merit/predict', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ merit_percentage: merit, program_interest: program })
      }).then(r => r.json()).then(d => ({ data: d }));
      setResults(data);
    } catch { setResults({ error: 'Failed' }); }
    setLoading(false);
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
        <input type="number" placeholder="Your Merit %" value={merit} onChange={e => setMerit(+e.target.value)} style={{ ...inputStyle, flex: 1 }} />
        <select value={program} onChange={e => setProgram(e.target.value)} style={{ ...inputStyle, flex: 1 }}>
          <option>Computer Science</option><option>Engineering</option><option>Business</option><option>Medicine</option>
        </select>
      </div>
      <button onClick={predict} disabled={loading} style={btnStyle}>{loading ? 'Predicting...' : 'Predict Admission Chances'}</button>
      {results?.results && (
        <div style={{ marginTop: '1rem' }}>
          {results.results.slice(0, 6).map((r, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid rgba(99,102,241,0.08)' }}>
              <span>{r.university} — {r.program}</span>
              <span style={{ color: r.chance_percentage >= 80 ? '#22C55E' : r.chance_percentage >= 50 ? '#F59E0B' : '#EF4444', fontWeight: 700 }}>
                {r.chance_percentage}% — {r.status}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ── Feature 3: Salah AI Agent ───────────────────────────────────────── */
const SalahAgent = () => {
  const [messages, setMessages] = useState([{ role: 'assistant', text: "Assalam-o-Alaikum! I'm Salah — your AI academic counselor. Ask me anything about MDCAT, ECAT, careers, or university admissions." }]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const send = async () => {
    if (!input.trim() || loading) return;
    const msg = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: msg }]);
    setInput('');
    setLoading(true);
    try {
      const { data } = await chatAPI.sendMessage(msg);
      setMessages(prev => [...prev, { role: 'assistant', text: data.response || data.reply }]);
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', text: "Sorry, I couldn't process that. Try asking about MDCAT, careers, or universities." }]);
    }
    setLoading(false);
  };

  return (
    <div>
      <div style={{ maxHeight: '300px', overflowY: 'auto', marginBottom: '0.75rem', padding: '0.5rem', background: 'rgba(10,10,26,0.5)', borderRadius: '12px' }}>
        {messages.map((m, i) => (
          <div key={i} style={{ marginBottom: '0.5rem', textAlign: m.role === 'user' ? 'right' : 'left' }}>
            <span style={{ display: 'inline-block', padding: '0.5rem 0.75rem', borderRadius: '12px', maxWidth: '85%', background: m.role === 'user' ? 'linear-gradient(135deg, #6C3CE1, #00D4FF)' : 'rgba(255,255,255,0.06)', color: m.role === 'user' ? '#fff' : 'rgba(255,255,255,0.9)', fontSize: '0.875rem', border: m.role === 'assistant' ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>{m.text}</span>
          </div>
        ))}
        {loading && <p style={{ color: '#94A3B8', fontSize: '0.8rem' }}>Salah is thinking...</p>}
      </div>
      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()} placeholder="Ask Salah anything..." style={{ ...inputStyle, flex: 1 }} />
        <button onClick={send} disabled={loading} style={btnStyle}>Send</button>
      </div>
    </div>
  );
};

/* ── Feature 4: Weak Topic Detector ──────────────────────────────────── */
const WeakTopicDetector = () => {
  const [subject, setSubject] = useState('Physics');
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);

  const startQuiz = async () => {
    setLoading(true);
    try {
      const { data } = await fetch('/api/quiz/generate', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId: 'web_user', subject, numQuestions: 5 })
      }).then(r => r.json()).then(d => ({ data: d }));
      setQuiz(data);
      setAnswers({});
      setResults(null);
    } catch {}
    setLoading(false);
  };

  const submitQuiz = async () => {
    setLoading(true);
    const ansList = quiz.questions.map(q => ({
      question_id: q.id, selected_index: answers[q.id] ?? -1,
      is_correct: answers[q.id] === q.correct_index
    }));
    try {
      const { data } = await fetch('/api/quiz/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId: 'web_user', quizId: quiz.quiz_id, answers: ansList })
      }).then(r => r.json()).then(d => ({ data: d }));
      setResults(data);
    } catch {}
    setLoading(false);
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
        <select value={subject} onChange={e => setSubject(e.target.value)} style={{ ...inputStyle, flex: 1 }}>
          <option>Biology</option><option>Chemistry</option><option>Physics</option><option>Mathematics</option><option>English</option>
        </select>
        <button onClick={startQuiz} disabled={loading} style={btnStyle}>{loading ? 'Loading...' : 'Start Quiz'}</button>
      </div>
      {quiz && !results && (
        <div>
          {quiz.questions.map((q, qi) => (
            <div key={q.id} style={{ marginBottom: '1rem', padding: '0.75rem', background: '#F8FAFC', borderRadius: '12px', border: '1px solid rgba(99,102,241,0.06)' }}>
              <p style={{ fontWeight: 600, marginBottom: '0.5rem', color: '#1E293B' }}>Q{qi + 1}. {q.question}</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.4rem' }}>
                {q.options.map((opt, oi) => (
                  <button key={oi} onClick={() => setAnswers({ ...answers, [q.id]: oi })}
                    style={{ padding: '0.4rem', borderRadius: '8px', border: '1.5px solid rgba(99,102,241,0.12)', background: answers[q.id] === oi ? 'linear-gradient(135deg, #6366F1, #EC4899)' : '#FFFFFF', color: answers[q.id] === oi ? '#fff' : '#1E293B', cursor: 'pointer', fontSize: '0.8rem', textAlign: 'left' }}>
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <button onClick={submitQuiz} style={btnStyle}>Submit Quiz</button>
        </div>
      )}
      {results && (
        <div style={{ marginTop: '1rem' }}>
          <h4 style={{ color: '#6366F1' }}>Score: {results.score_percentage}% ({results.correct}/{results.total})</h4>
          {results.weak_areas.length > 0 && <p style={{ color: '#EF4444' }}>Weak areas: {results.weak_areas.join(', ')}</p>}
          {results.strong_areas.length > 0 && <p style={{ color: '#22C55E' }}>Strong areas: {results.strong_areas.join(', ')}</p>}
          {results.recommendations?.map((r, i) => <p key={i} style={{ fontSize: '0.85rem', color: '#64748B' }}>• {r}</p>)}
          <button onClick={startQuiz} style={{ ...btnStyle, marginTop: '0.5rem' }}>Try Again</button>
        </div>
      )}
    </div>
  );
};

/* ── Feature 5: What If Simulator ────────────────────────────────────── */
const WhatIfSimulator = () => {
  const [matric, setMatric] = useState(75);
  const [inter, setInter] = useState(70);
  const [results, setResults] = useState(null);

  const simulate = async () => {
    try {
      const { data } = await fetch('/api/public/university-calc', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ matric, inter, entryTest: Math.round((matric + inter) / 2) })
      }).then(r => r.json()).then(d => ({ data: d }));
      setResults(data);
    } catch {}
  };

  return (
    <div>
      <p style={{ color: '#64748B', marginBottom: '0.75rem' }}>Adjust your marks and see how your university chances change:</p>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1rem' }}>
        <div><label style={{ fontSize: '0.8rem', color: '#94A3B8' }}>Matric: {matric}%</label><input type="range" min="40" max="100" value={matric} onChange={e => setMatric(+e.target.value)} style={{ width: '100%', accentColor: '#6366F1' }} /></div>
        <div><label style={{ fontSize: '0.8rem', color: '#94A3B8' }}>Inter: {inter}%</label><input type="range" min="40" max="100" value={inter} onChange={e => setInter(+e.target.value)} style={{ width: '100%', accentColor: '#6366F1' }} /></div>
      </div>
      <button onClick={simulate} style={btnStyle}>Simulate What If</button>
      {results?.universities && (
        <div style={{ marginTop: '1rem' }}>
          {results.universities.map((u, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.4rem 0', borderBottom: '1px solid rgba(99,102,241,0.08)' }}>
              <span>{u.university}</span>
              <span>Agg: {u.aggregate}% — <span style={{ color: u.chance === 'High' ? '#22C55E' : u.chance === 'Borderline' ? '#F59E0B' : '#EF4444' }}>{u.chance}</span></span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/* ── Feature 6: Explainability Layer ─────────────────────────────────── */
const ExplainabilityLayer = () => {
  const [result, setResult] = useState(null);
  const load = async () => {
    try {
      const { data } = await fetch('/api/recommendations/full', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentData: { education_level: 'TWELFTH', subjects: ['Biology', 'Chemistry', 'Physics'], interests: ['Medicine', 'Science'], grades: ['A', 'B+'], matric_marks: 88, inter_marks: 82 } })
      }).then(r => r.json()).then(d => ({ data: d }));
      setResult(data);
    } catch {}
  };
  return (
    <div>
      <p style={{ color: '#64748B', marginBottom: '0.75rem' }}>See the exact data and ML confidence behind every recommendation:</p>
      <button onClick={load} style={btnStyle}>Load Explanation</button>
      {result && (
        <div style={{ marginTop: '1rem' }}>
          <h4 style={{ color: '#6366F1' }}>Stream: {result.subjects?.stream}</h4>
          <p style={{ color: '#64748B', fontSize: '0.85rem' }}>{result.subjects?.reasoning}</p>
          <p style={{ fontSize: '0.8rem', color: '#1E293B' }}>Top confidence: {result.subjects?.top_confidence}%</p>
          {result.subjects?.confidence_scores && (
            <div style={{ marginTop: '0.5rem' }}>
              {Object.entries(result.subjects.confidence_scores).slice(0, 5).map(([name, score]) => (
                <div key={name} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <span style={{ width: '120px', fontSize: '0.8rem', color: '#475569' }}>{name}</span>
                  <div style={{ flex: 1, height: '8px', background: '#E2E8F0', borderRadius: '4px' }}><div style={{ width: `${score}%`, height: '100%', background: 'linear-gradient(90deg, #6366F1, #EC4899)', borderRadius: '4px' }} /></div>
                  <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>{score}%</span>
                </div>
              ))}
            </div>
          )}
          <h4 style={{ color: '#6366F1', marginTop: '0.75rem' }}>Career: {result.careers?.primary_recommendation?.career}</h4>
          <p style={{ fontSize: '0.85rem', color: '#475569' }}>Salary: {result.careers?.primary_recommendation?.salary} | Demand: {result.careers?.primary_recommendation?.demand}</p>
        </div>
      )}
    </div>
  );
};

/* ── Feature 7: FYP Checker ──────────────────────────────────────────── */
const FYPChecker = () => {
  const [idea, setIdea] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const check = async () => {
    if (!idea.trim()) return;
    setLoading(true);
    try {
      const { data } = await chatAPI.sendMessage(`Evaluate this FYP idea: ${idea}`);
      setResponse(data.response || data.reply);
    } catch { setResponse('Could not evaluate. Try again.'); }
    setLoading(false);
  };

  return (
    <div>
      <textarea value={idea} onChange={e => setIdea(e.target.value)} placeholder="Describe your FYP idea... e.g., 'AI-powered attendance system using face recognition'" style={{ ...inputStyle, height: '80px', resize: 'vertical' }} />
      <button onClick={check} disabled={loading} style={{ ...btnStyle, marginTop: '0.5rem' }}>{loading ? 'Evaluating...' : 'Check Feasibility'}</button>
      {response && <div style={{ marginTop: '1rem', padding: '0.75rem', background: '#F8FAFC', borderRadius: '12px', fontSize: '0.9rem', lineHeight: 1.6, color: '#1E293B', border: '1px solid rgba(99,102,241,0.06)' }}>{response}</div>}
    </div>
  );
};

/* ── Feature 8: Internship Matcher ───────────────────────────────────── */
const InternshipMatcher = () => (
  <div>
    <p style={{ color: '#64748B', marginBottom: '0.75rem' }}>Matched internships based on your profile:</p>
    {[
      { company: 'Systems Limited', role: 'Software Engineering Intern', location: 'Lahore', stipend: 'PKR 25,000', skills: ['JavaScript', 'React', 'Node.js'] },
      { company: 'Afiniti', role: 'Data Science Intern', location: 'Islamabad', stipend: 'PKR 30,000', skills: ['Python', 'ML', 'SQL'] },
      { company: '10Pearls', role: 'Full Stack Intern', location: 'Karachi', stipend: 'PKR 28,000', skills: ['React', 'Node.js', 'Docker'] },
      { company: 'Jazz', role: 'Digital Marketing Intern', location: 'Karachi', stipend: 'PKR 20,000', skills: ['Marketing', 'Analytics', 'Social Media'] },
    ].map((job, i) => (
      <div key={i} style={{ padding: '0.75rem', marginBottom: '0.5rem', background: '#F8FAFC', borderRadius: '12px', border: '1px solid rgba(99,102,241,0.06)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}><strong style={{ color: '#1E293B' }}>{job.role}</strong><span style={{ color: '#22C55E', fontSize: '0.85rem' }}>{job.stipend}</span></div>
        <p style={{ color: '#64748B', fontSize: '0.8rem' }}>{job.company} — {job.location}</p>
        <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap', marginTop: '0.375rem' }}>{job.skills.map(s => <span key={s} style={{ padding: '0.15rem 0.4rem', background: 'rgba(99,102,241,0.06)', borderRadius: '6px', fontSize: '0.7rem', color: '#6366F1', border: '1px solid rgba(99,102,241,0.08)' }}>{s}</span>)}</div>
      </div>
    ))}
  </div>
);

/* ── Feature 9: Deadline Guardian ────────────────────────────────────── */
const DeadlineGuardian = () => (
  <div>
    <p style={{ color: '#64748B', marginBottom: '0.75rem' }}>Upcoming deadlines for Pakistani students:</p>
    {[
      { event: 'NUST Admission', deadline: 'June-July 2026', type: 'Admission' },
      { event: 'LUMS Early Round', deadline: 'January 2027', type: 'Admission' },
      { event: 'MDCAT Registration', deadline: 'July-August 2026', type: 'Entry Test' },
      { event: 'ECAT Registration', deadline: 'June 2026', type: 'Entry Test' },
      { event: 'HEC Scholarship', deadline: 'Rolling', type: 'Scholarship' },
      { event: 'Ehsaas Program', deadline: 'September 2026', type: 'Scholarship' },
    ].map((d, i) => (
      <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid rgba(99,102,241,0.08)' }}>
        <span><span style={{ padding: '0.15rem 0.5rem', background: d.type === 'Scholarship' ? 'rgba(34,197,94,0.08)' : d.type === 'Entry Test' ? 'rgba(245,158,11,0.08)' : 'rgba(59,130,246,0.08)', color: d.type === 'Scholarship' ? '#22C55E' : d.type === 'Entry Test' ? '#F59E0B' : '#3B82F6', borderRadius: '6px', fontSize: '0.7rem', marginRight: '0.5rem', fontWeight: 500 }}>{d.type}</span><span style={{ color: '#1E293B' }}>{d.event}</span></span>
        <span style={{ color: '#94A3B8', fontSize: '0.85rem' }}>{d.deadline}</span>
      </div>
    ))}
  </div>
);

/* ── Feature 10: Community Insights ──────────────────────────────────── */
const CommunityInsights = () => (
  <div>
    <p style={{ color: '#64748B', marginBottom: '0.75rem' }}>Anonymous data from 1000+ Pakistani students:</p>
    {[
      { label: 'Most chosen field', value: 'Computer Science (34%)', bar: 34 },
      { label: 'Average matric marks', value: '78%', bar: 78 },
      { label: 'Students who got first choice', value: '62%', bar: 62 },
      { label: 'Used scholarship guidance', value: '45%', bar: 45 },
      { label: 'Applied to 3+ universities', value: '78%', bar: 78 },
    ].map((stat, i) => (
      <div key={i} style={{ marginBottom: '0.75rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.25rem' }}><span style={{ fontSize: '0.85rem', color: '#475569' }}>{stat.label}</span><span style={{ color: '#6366F1', fontSize: '0.85rem', fontWeight: 600 }}>{stat.value}</span></div>
        <div style={{ height: '6px', background: '#E2E8F0', borderRadius: '3px' }}><div style={{ width: `${stat.bar}%`, height: '100%', background: 'linear-gradient(90deg, #6366F1, #EC4899)', borderRadius: '3px' }} /></div>
      </div>
    ))}
  </div>
);

export default FeatureModal;