import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const bots = [
  {
    id: 'careerGuide',
    icon: '🎯',
    title: 'Career Guide',
    description: 'Discover your perfect career path through AI-powered interviews and real-time job market analysis.',
    color: '#8FA28A',
    route: '/results/careerGuide',
    status: 'Ready',
  },
  {
    id: 'universitySuggester',
    icon: '🏛️',
    title: 'University Suggester',
    description: 'Find the best university match for your marks, budget, and preferences.',
    color: '#B5C4B1',
    route: '/results/universitySuggester',
    status: 'Ready',
  },
  {
    id: 'fypAssistant',
    icon: '📚',
    title: 'FYP Guide',
    description: 'Discover the perfect FYP topic with research papers from Google Scholar and IEEE.',
    color: '#C9A961',
    route: '/results/fypAssistant',
    status: 'Ready',
  },
  {
    id: 'academicPlanner',
    icon: '💼',
    title: 'Job Portal',
    description: 'Match your skills to real job and internship opportunities from top Pakistani portals.',
    color: '#E8D5A3',
    route: '/results/academicPlanner',
    status: 'Ready',
  },
  {
    id: 'jobHunter',
    icon: '🔍',
    title: 'Job Hunter',
    description: 'Hunt for jobs and internships that match your skills and career goals with AI-powered matching.',
    color: '#6B7D66',
    route: '/jobs',
    status: 'New',
  },
  {
    id: 'scholarshipFinder',
    icon: '💰',
    title: 'Scholarship Finder',
    description: 'Find scholarships that match your profile. Don\'t miss out on funding opportunities!',
    color: '#C9A961',
    route: '/scholarship',
    status: 'New',
  },
  {
    id: 'skillBuilder',
    icon: '🚀',
    title: 'Skill Builder',
    description: 'Learn new skills, track progress, and build a competitive profile.',
    color: '#8FA28A',
    route: '/skill-builder',
    status: 'New',
  },
];

const recentActivity = [
  { icon: '🎯', text: 'Career Assessment completed', time: '2 days ago', color: '#8FA28A' },
  { icon: '🏛️', text: '5 universities suggested', time: '1 week ago', color: '#B5C4B1' },
  { icon: '📚', text: '3 FYP topics saved', time: '3 days ago', color: '#C9A961' },
  { icon: '💰', text: 'New scholarship alert', time: '1 day ago', color: '#C9A961' },
];

const quickTips = [
  'Complete your profile for better recommendations!',
  'Try the Career Discovery bot to explore your options.',
  'Check out university merit predictions before applying.',
  'Save interesting FYP topics for later review.',
  'Apply to at least 5 scholarships to increase your chances.',
  'Build your skills portfolio with the Skill Builder.',
];

const StudentDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [tipIndex] = useState(Math.floor(Math.random() * quickTips.length));

  const profileCompleteness = 80;
  const assessmentsCompleted = 75;
  const achievements = 45;

  return (
    <div className="min-h-screen">
      <div className="animated-gradient-bg" />

      {/* Dashboard Header */}
      <div className="bg-[#1A1A2E]/95 backdrop-blur-xl border-b border-[#C9A961]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#8FA28A] to-[#6B7D66] flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-white">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="currentColor"/>
              </svg>
            </div>
            <span className="font-poppins font-bold text-white">
              Raah-e-Mustaqbil <span className="text-[#C9A961]">AI</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/profile')}
              className="relative p-2 rounded-lg text-white/50 hover:text-[#C9A961] hover:bg-white/5 transition-all">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#C9A961]" />
            </button>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#8FA28A]/20 border border-[#C9A961]/10">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#8FA28A] to-[#6B7D66] flex items-center justify-center text-white text-xs font-bold">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <span className="text-sm font-medium text-white hidden sm:block">{user?.name || 'Student'}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Banner */}
        <div className="glass-card p-6 sm:p-8 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h1 className="font-poppins font-bold text-2xl sm:text-3xl text-white mb-1">
                Welcome back, {user?.name?.split(' ')[0] || 'Student'}! 👋
              </h1>
              <p className="text-white/50">Your academic journey continues. Let's find your path!</p>
            </div>
            <button
              onClick={() => navigate('/profile')}
              className="mag-btn mag-btn-secondary text-sm px-4 py-2"
            >
              Edit Profile
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* 7 AI Agent Cards */}
            <div>
              <h2 className="font-poppins font-bold text-lg text-white mb-4">🤖 Your AI Counselors</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {bots.map((bot) => (
                  <div
                    key={bot.id}
                    className="glass-card p-5 cursor-pointer group"
                    onClick={() => navigate(bot.route)}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shrink-0 transition-transform duration-300 group-hover:scale-110"
                        style={{ background: `${bot.color}15`, border: `1px solid ${bot.color}30` }}
                      >
                        {bot.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-poppins font-bold text-sm text-white">{bot.title}</h3>
                          <span className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            bot.status === 'New'
                              ? 'bg-[#FF6B6B]/10 text-[#FF6B6B]'
                              : 'bg-[#00A86B]/10 text-[#00A86B]'
                          }`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${
                              bot.status === 'New' ? 'bg-[#FF6B6B]' : 'bg-[#00A86B]'
                            }`} />
                            {bot.status}
                          </span>
                        </div>
                        <p className="text-xs text-white/40 leading-relaxed">{bot.description}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-1 text-xs font-semibold" style={{ color: bot.color }}>
                      <span>Start Now</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7"/>
                      </svg>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div>
              <h2 className="font-poppins font-bold text-lg text-white mb-4">📋 Recent Activity</h2>
              <div className="glass-card divide-y divide-white/5">
                {recentActivity.map((activity, i) => (
                  <div key={i} className="flex items-center gap-3 p-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0"
                      style={{ background: `${activity.color}15` }}
                    >
                      {activity.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-white/80">{activity.text}</p>
                      <p className="text-xs text-white/30">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Progress Card */}
            <div className="glass-card p-6">
              <h3 className="font-poppins font-bold text-sm text-white mb-4">📊 Your Progress</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-white/50">Profile Completeness</span>
                    <span className="text-xs font-semibold text-[#C9A961]">{profileCompleteness}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-bar-fill" style={{ width: `${profileCompleteness}%` }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-white/50">Assessments</span>
                    <span className="text-xs font-semibold text-[#8FA28A]">{assessmentsCompleted}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-bar-fill" style={{ width: `${assessmentsCompleted}%`, background: 'linear-gradient(90deg, #8FA28A, #B5C4B1)' }} />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-white/50">Achievements</span>
                    <span className="text-xs font-semibold text-[#B5C4B1]">{achievements}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-bar-fill" style={{ width: `${achievements}%`, background: 'linear-gradient(90deg, #B5C4B1, #D9E4D6)' }} />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Tip */}
            <div className="glass-card p-6">
              <h3 className="font-poppins font-bold text-sm text-white mb-3">💡 Tip of the Day</h3>
              <p className="text-sm text-white/60 leading-relaxed">{quickTips[tipIndex]}</p>
            </div>

            {/* Quick Actions */}
            <div className="glass-card p-6">
              <h3 className="font-poppins font-bold text-sm text-white mb-3">⚡ Quick Actions</h3>
              <div className="space-y-2">
                {[
                  { label: 'Complete Profile', icon: '📝', action: () => navigate('/onboarding') },
                  { label: 'View Results', icon: '📊', action: () => navigate('/results/careerGuide') },
                  { label: 'Find Universities', icon: '🏛️', action: () => navigate('/results/universitySuggester') },
                  { label: 'Find FYP Topics', icon: '📚', action: () => navigate('/results/fypAssistant') },
                  { label: 'Find Scholarships', icon: '💰', action: () => navigate('/scholarship') },
                  { label: 'Build Skills', icon: '🚀', action: () => navigate('/skill-builder') },
                ].map((item, i) => (
                  <button
                    key={i}
                    onClick={item.action}
                    className="w-full flex items-center gap-3 p-3 rounded-xl text-left text-sm text-white/60 hover:text-white hover:bg-white/5 transition-all duration-300"
                  >
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-auto text-[#F5F5F0]/20">
                      <path d="M9 18l6-6-6-6"/>
                    </svg>
                  </button>
                ))}
              </div>
            </div>

            {/* Stats Summary */}
            <div className="glass-card p-6">
              <h3 className="font-poppins font-bold text-sm text-white mb-3">🏆 Your Stats</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Agents Used', value: '4/7', color: '#C9A961' },
                  { label: 'Saved Items', value: '5', color: '#8FA28A' },
                  { label: 'Scholarships', value: '2', color: '#E8D5A3' },
                  { label: 'Skills Started', value: '8', color: '#B5C4B1' },
                ].map((stat, i) => (
                  <div key={i} className="text-center p-3 rounded-xl bg-white/[0.02]">
                    <div className="text-lg font-bold" style={{ color: stat.color }}>{stat.value}</div>
                    <div className="text-[10px] text-white/40">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-8 text-center">
          <p className="text-xs text-white/20">
            ⚠️ AI-generated guidance — Always verify with official sources
          </p>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;