import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const scholarships = [
  {
    id: 1,
    name: 'HEC Need-Based Scholarship',
    provider: 'Higher Education Commission',
    amount: 'Up to PKR 60,000/year',
    deadline: 'December 2026',
    eligibility: ['Matric 60%+', 'Financial need', 'Public university student'],
    type: 'Need-Based',
    status: 'Open',
    description: 'Financial assistance for students from low-income backgrounds studying in public universities.',
    color: '#C9A961',
  },
  {
    id: 2,
    name: 'PEEF Master Scholarship',
    provider: 'Punjab Educational Endowment Fund',
    amount: 'PKR 30,000/month stipend',
    deadline: 'January 2027',
    eligibility: ['Punjab domicile', 'Matric/Inter 60%+', 'Under 28 years'],
    type: 'Merit + Need',
    status: 'Open',
    description: 'Scholarship for Punjab students pursuing Master\'s degree at selected universities.',
    color: '#8FA28A',
  },
  {
    id: 3,
    name: 'USAID Merit Scholarship',
    provider: 'USAID / US Embassy',
    amount: 'Full tuition + stipend',
    deadline: 'March 2027',
    eligibility: ['Pakistani citizen', 'Bachelor\'s degree', 'GRE/GMAT required'],
    type: 'Merit',
    status: 'Upcoming',
    description: 'Fully funded scholarship for Pakistani students to study at top US universities.',
    color: '#B5C4B1',
  },
  {
    id: 4,
    name: 'LUMS National Outreach Program',
    provider: 'LUMS',
    amount: 'Full tuition waiver',
    deadline: 'November 2026',
    eligibility: ['Matric/Inter 80%+', 'Financial need', 'Strong academics'],
    type: 'Merit + Need',
    status: 'Open',
    description: 'Full tuition scholarship for talented students from all over Pakistan.',
    color: '#C9A961',
  },
  {
    id: 5,
    name: 'Ehsaas Undergraduate Scholarship',
    provider: 'Government of Pakistan',
    amount: 'PKR 40,000/year',
    deadline: 'Rolling',
    eligibility: ['Pakistani citizen', 'Need-based', 'Public university'],
    type: 'Need-Based',
    status: 'Open',
    description: 'Government scholarship for undergraduate students from low-income families.',
    color: '#E8D5A3',
  },
  {
    id: 6,
    name: 'FAST Merit Scholarship',
    provider: 'FAST-NUCES',
    amount: 'Up to 100% tuition',
    deadline: 'December 2026',
    eligibility: ['NUST admission test', 'Top performers', 'Full-time student'],
    type: 'Merit',
    status: 'Open',
    description: 'Merit-based scholarship for top performers in FAST admission test.',
    color: '#6B7D66',
  },
];

const filterOptions = ['All', 'Need-Based', 'Merit', 'Merit + Need'];

export default function ScholarshipFinderPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('All');
  const [savedIds, setSavedIds] = useState([]);

  const filtered = activeFilter === 'All' ? scholarships : scholarships.filter(s => s.type === activeFilter);

  const toggleSave = (id) => {
    setSavedIds(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  };

  const getStatusColor = (status) => {
    if (status === 'Open') return '#8FA28A';
    if (status === 'Upcoming') return '#C9A961';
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
            <span className="font-poppins font-bold text-white">💰 Scholarship Finder</span>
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
          <h1 className="font-poppins font-bold text-2xl text-white mb-2">💰 Scholarship Finder</h1>
          <p className="text-white/50">Find scholarships that match your profile. Don't miss out on funding opportunities!</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="tag tag-gold">{scholarships.filter(s => s.status === 'Open').length} Open Scholarships</span>
            <span className="tag tag-emerald">{savedIds.length} Saved</span>
            <span className="tag tag-blue">Total Value: PKR 50M+</span>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {filterOptions.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-[#C9A961] text-[#1A1A2E] shadow-gold'
                  : 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-4">
            {filtered.map((scholarship) => (
              <div key={scholarship.id} className="glass-card p-6" style={{ borderLeft: `3px solid ${scholarship.color}` }}>
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-poppins font-bold text-lg text-white">{scholarship.name}</h3>
                    <p className="text-sm text-white/50">{scholarship.provider}</p>
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full" style={{
                    background: `${getStatusColor(scholarship.status)}18`,
                    color: getStatusColor(scholarship.status),
                    border: `1px solid ${getStatusColor(scholarship.status)}30`
                  }}>
                    {scholarship.status}
                  </span>
                </div>

                <p className="text-sm text-white/60 mb-4 leading-relaxed">{scholarship.description}</p>

                <div className="grid sm:grid-cols-2 gap-2 mb-4">
                  <div className="text-sm text-white/70">💰 {scholarship.amount}</div>
                  <div className="text-sm text-white/70">⏰ Deadline: {scholarship.deadline}</div>
                  <div className="text-sm text-white/70">📋 Type: {scholarship.type}</div>
                </div>

                <div className="mb-4">
                  <div className="text-xs font-semibold text-white/40 mb-2">ELIGIBILITY</div>
                  <div className="flex flex-wrap gap-2">
                    {scholarship.eligibility.map((e, i) => (
                      <span key={i} className="text-xs px-3 py-1 rounded-full bg-white/5 text-white/60 border border-white/10">
                        ✓ {e}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button onClick={() => toggleSave(scholarship.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${
                      savedIds.includes(scholarship.id)
                        ? 'bg-[#C9A961]/20 text-[#C9A961] border border-[#C9A961]/30'
                        : 'bg-white/5 text-white/60 border border-white/10 hover:bg-white/10'
                    }`}>
                    {savedIds.includes(scholarship.id) ? '✓ Saved' : '💾 Save'}
                  </button>
                  <button className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#8FA28A] to-[#6B7D66] text-white hover:shadow-gold transition-all duration-300">
                    Apply Now →
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Tips */}
            <div className="glass-card p-6">
              <h3 className="font-poppins font-bold text-sm text-white mb-4">💡 Scholarship Tips</h3>
              <div className="space-y-3">
                {[
                  { icon: '📝', title: 'Start Early', desc: 'Begin applications 3-4 months before deadline' },
                  { icon: '🎯', title: 'Apply to Multiple', desc: 'Apply to at least 5 scholarships to increase chances' },
                  { icon: '📄', title: 'Prepare Documents', desc: 'Keep transcripts, recommendation letters ready' },
                  { icon: '✍️', title: 'Strong Essay', desc: 'Write compelling personal statement' },
                  { icon: '🔍', title: 'Check Eligibility', desc: 'Read requirements carefully before applying' },
                ].map((tip, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02]">
                    <span className="text-lg">{tip.icon}</span>
                    <div>
                      <div className="text-xs font-semibold text-white">{tip.title}</div>
                      <div className="text-[11px] text-white/40">{tip.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="glass-card p-6">
              <h3 className="font-poppins font-bold text-sm text-white mb-3">⚡ Quick Actions</h3>
              <div className="space-y-2">
                {[
                  { label: 'Find Universities', icon: '🏛️', action: () => navigate('/results/universitySuggester') },
                  { label: 'View Saved', icon: '💾', action: () => {} },
                  { label: 'Career Guide', icon: '🎯', action: () => navigate('/results/careerGuide') },
                ].map((item, i) => (
                  <button key={i} onClick={item.action}
                    className="w-full flex items-center gap-3 p-3 rounded-xl text-left text-sm text-white/60 hover:text-white hover:bg-white/5 transition-all duration-300">
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Disclaimer */}
            <div className="text-center">
              <p className="text-xs text-white/20">⚠️ Always verify scholarship details from official sources</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}