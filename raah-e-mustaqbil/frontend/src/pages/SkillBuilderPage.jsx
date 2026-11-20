import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const skillCategories = [
  {
    id: 'tech',
    icon: '💻',
    title: 'Technical Skills',
    color: '#C9A961',
    skills: [
      { name: 'Python', level: 'Beginner', progress: 25, courses: 8, estimatedTime: '4 weeks' },
      { name: 'JavaScript', level: 'Intermediate', progress: 55, courses: 12, estimatedTime: '6 weeks' },
      { name: 'React.js', level: 'Beginner', progress: 15, courses: 10, estimatedTime: '8 weeks' },
      { name: 'Data Structures', level: 'Beginner', progress: 10, courses: 6, estimatedTime: '6 weeks' },
      { name: 'Machine Learning', level: 'Beginner', progress: 5, courses: 15, estimatedTime: '12 weeks' },
      { name: 'SQL & Databases', level: 'Intermediate', progress: 60, courses: 5, estimatedTime: '3 weeks' },
    ],
  },
  {
    id: 'soft',
    icon: '🤝',
    title: 'Soft Skills',
    color: '#8FA28A',
    skills: [
      { name: 'Public Speaking', level: 'Beginner', progress: 20, courses: 4, estimatedTime: '2 weeks' },
      { name: 'Leadership', level: 'Intermediate', progress: 45, courses: 6, estimatedTime: '4 weeks' },
      { name: 'Time Management', level: 'Advanced', progress: 80, courses: 3, estimatedTime: '1 week' },
      { name: 'Teamwork', level: 'Intermediate', progress: 50, courses: 3, estimatedTime: '2 weeks' },
      { name: 'Critical Thinking', level: 'Intermediate', progress: 40, courses: 5, estimatedTime: '3 weeks' },
      { name: 'Communication', level: 'Intermediate', progress: 55, courses: 4, estimatedTime: '2 weeks' },
    ],
  },
  {
    id: 'career',
    icon: '💼',
    title: 'Career Skills',
    color: '#B5C4B1',
    skills: [
      { name: 'Resume Writing', level: 'Beginner', progress: 30, courses: 2, estimatedTime: '1 week' },
      { name: 'Interview Prep', level: 'Beginner', progress: 15, courses: 3, estimatedTime: '2 weeks' },
      { name: 'LinkedIn Profile', level: 'Intermediate', progress: 60, courses: 1, estimatedTime: '2 days' },
      { name: 'Portfolio Building', level: 'Beginner', progress: 20, courses: 4, estimatedTime: '3 weeks' },
      { name: 'Networking', level: 'Beginner', progress: 10, courses: 2, estimatedTime: '1 week' },
      { name: 'Freelancing', level: 'Beginner', progress: 5, courses: 6, estimatedTime: '4 weeks' },
    ],
  },
];

const resources = [
  { title: 'freeCodeCamp', type: 'Free', category: 'Coding', link: 'https://freecodecamp.org' },
  { title: 'Coursera', type: 'Free & Paid', category: 'All Skills', link: 'https://coursera.org' },
  { title: 'Khan Academy', type: 'Free', category: 'Academic', link: 'https://khanacademy.org' },
  { title: 'LinkedIn Learning', type: 'Paid', category: 'Career', link: 'https://linkedin.com/learning' },
  { title: 'YouTube', type: 'Free', category: 'All Skills', link: 'https://youtube.com' },
  { title: 'Udemy', type: 'Paid', category: 'Technical', link: 'https://udemy.com' },
];

const roadmapSteps = [
  { phase: 'Month 1-2', title: 'Foundation', skills: ['Python basics', 'HTML/CSS', 'Git & GitHub'], color: '#C9A961' },
  { phase: 'Month 3-4', title: 'Core Development', skills: ['JavaScript', 'React.js', 'Node.js'], color: '#8FA28A' },
  { phase: 'Month 5-6', title: 'Specialization', skills: ['Choose track', 'Build projects', 'Contribute to OSS'], color: '#B5C4B1' },
  { phase: 'Month 7-8', title: 'Career Prep', skills: ['Portfolio', 'Interview prep', 'Job applications'], color: '#E8D5A3' },
];

export default function SkillBuilderPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState('tech');
  const [selectedSkill, setSelectedSkill] = useState(null);

  const currentCategory = skillCategories.find(c => c.id === activeCategory);

  const getLevelColor = (level) => {
    if (level === 'Advanced') return '#8FA28A';
    if (level === 'Intermediate') return '#C9A961';
    return '#E8D5A3';
  };

  return (
    <div className="min-h-screen">
      <div className="animated-gradient-bg" />
      {/* Header */}
      <div className="bg-[#1A1A2E]/95 backdrop-blur-xl border-b border-[#C9A961]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/dashboard')} className="text-white/50 hover:text-[#C9A961] transition-colors">
              ← Dashboard
            </button>
            <span className="text-white/20">|</span>
            <span className="font-poppins font-bold text-white">🚀 Skill Builder</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#8FA28A]/20 border border-[#C9A961]/10">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#8FA28A] to-[#6B7D66] flex items-center justify-center text-white text-xs font-bold">
              {user?.name?.charAt(0) || 'U'}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Banner */}
        <div className="glass-card p-6 mb-8">
          <h1 className="font-poppins font-bold text-2xl text-white mb-2">🚀 Skill Builder</h1>
          <p className="text-white/50">Learn new skills, track your progress, and build a competitive profile for your dream career</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {skillCategories.map(cat => {
              const totalProgress = Math.round(cat.skills.reduce((a, s) => a + s.progress, 0) / cat.skills.length);
              return (
                <span key={cat.id} className="tag" style={{ background: `${cat.color}18`, color: cat.color, borderColor: `${cat.color}30` }}>
                  {cat.icon} {cat.title}: {totalProgress}%
                </span>
              );
            })}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Category Tabs */}
            <div className="flex gap-2">
              {skillCategories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => { setActiveCategory(cat.id); setSelectedSkill(null); }}
                  className={`flex-1 p-4 rounded-xl text-center transition-all duration-300 ${
                    activeCategory === cat.id
                      ? 'border-2 shadow-lg'
                      : 'bg-white/5 border-2 border-transparent hover:bg-white/10'
                  }`}
                  style={activeCategory === cat.id ? {
                    background: `${cat.color}15`,
                    borderColor: cat.color,
                  } : {}}
                >
                  <div className="text-2xl mb-1">{cat.icon}</div>
                  <div className="text-xs font-semibold" style={{ color: activeCategory === cat.id ? cat.color : 'rgba(255,255,255,0.6)' }}>
                    {cat.title}
                  </div>
                </button>
              ))}
            </div>

            {/* Skills List */}
            <div className="glass-card p-6">
              <h2 className="font-poppins font-bold text-lg text-white mb-4">
                {currentCategory.icon} {currentCategory.title}
              </h2>
              <div className="space-y-3">
                {currentCategory.skills.map((skill) => (
                  <div
                    key={skill.name}
                    onClick={() => setSelectedSkill(selectedSkill === skill.name ? null : skill.name)}
                    className="p-4 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 cursor-pointer transition-all duration-300"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-sm text-white">{skill.name}</span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{
                          background: `${getLevelColor(skill.level)}18`,
                          color: getLevelColor(skill.level),
                          border: `1px solid ${getLevelColor(skill.level)}30`
                        }}>
                          {skill.level}
                        </span>
                      </div>
                      <span className="text-xs font-semibold" style={{ color: currentCategory.color }}>
                        {skill.progress}%
                      </span>
                    </div>
                    <div className="progress-bar mb-2">
                      <div className="progress-bar-fill" style={{
                        width: `${skill.progress}%`,
                        background: `linear-gradient(90deg, ${currentCategory.color}, ${currentCategory.color}CC)`
                      }} />
                    </div>
                    {selectedSkill === skill.name && (
                      <div className="mt-3 pt-3 border-t border-white/5 grid grid-cols-3 gap-2">
                        <div className="text-center">
                          <div className="text-xs text-white/40">Courses</div>
                          <div className="text-sm font-bold" style={{ color: currentCategory.color }}>{skill.courses}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-xs text-white/40">Est. Time</div>
                          <div className="text-sm font-bold text-white">{skill.estimatedTime}</div>
                        </div>
                        <div className="text-center">
                          <div className="text-xs text-white/40">Action</div>
                          <button className="text-xs font-bold" style={{ color: currentCategory.color }}>Start →</button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Learning Roadmap */}
            <div className="glass-card p-6">
              <h2 className="font-poppins font-bold text-lg text-white mb-4">🗺️ Learning Roadmap</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {roadmapSteps.map((step, i) => (
                  <div key={i} className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                    <span className="text-xs font-bold px-2 py-1 rounded-full" style={{
                      background: `${step.color}18`,
                      color: step.color,
                    }}>
                      {step.phase}
                    </span>
                    <h4 className="font-poppins font-semibold text-sm text-white mt-2 mb-2">{step.title}</h4>
                    <div className="space-y-1">
                      {step.skills.map((s, j) => (
                        <div key={j} className="text-xs text-white/50 flex items-center gap-1.5">
                          <span className="w-1 h-1 rounded-full" style={{ background: step.color }} />
                          {s}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Resources */}
            <div className="glass-card p-6">
              <h3 className="font-poppins font-bold text-sm text-white mb-4">📚 Learning Resources</h3>
              <div className="space-y-2">
                {resources.map((r, i) => (
                  <a key={i} href={r.link} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] transition-all duration-300">
                    <div className="w-8 h-8 rounded-lg bg-[#C9A961]/10 flex items-center justify-center text-xs font-bold text-[#C9A961]">
                      {r.title.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="text-xs font-semibold text-white">{r.title}</div>
                      <div className="text-[10px] text-white/40">{r.type} · {r.category}</div>
                    </div>
                    <span className="text-[#C9A961]/40">↗</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Overall Stats */}
            <div className="glass-card p-6">
              <h3 className="font-poppins font-bold text-sm text-white mb-4">📊 Your Stats</h3>
              <div className="space-y-3">
                {[
                  { label: 'Total Skills', value: '18', color: '#C9A961' },
                  { label: 'In Progress', value: '12', color: '#E8D5A3' },
                  { label: 'Completed', value: '2', color: '#8FA28A' },
                  { label: 'Learning Hours', value: '45', color: '#B5C4B1' },
                ].map((stat, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02]">
                    <span className="text-xs text-white/50">{stat.label}</span>
                    <span className="text-sm font-bold" style={{ color: stat.color }}>{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Disclaimer */}
            <div className="text-center">
              <p className="text-xs text-white/20">💡 Consistent practice beats talent. Start learning today!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}