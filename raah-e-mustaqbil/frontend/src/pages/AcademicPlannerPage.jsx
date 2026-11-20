import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const semesters = [
  { id: 1, name: 'Semester 1', courses: ['Programming Fundamentals', 'Calculus I', 'Physics I', 'English Composition', 'Linear Algebra'] },
  { id: 2, name: 'Semester 2', courses: ['Object-Oriented Programming', 'Calculus II', 'Physics II', 'Technical Writing', 'Discrete Mathematics'] },
  { id: 3, name: 'Semester 3', courses: ['Data Structures', 'Probability & Statistics', 'Digital Logic', 'Database Systems', 'Pakistan Studies'] },
  { id: 4, name: 'Semester 4', courses: ['Algorithms', 'Computer Architecture', 'Operating Systems', 'Software Engineering', 'Islamic Studies'] },
  { id: 5, name: 'Semester 5', courses: ['AI & Machine Learning', 'Computer Networks', 'Theory of Computation', 'Web Development', 'Elective I'] },
  { id: 6, name: 'Semester 6', courses: ['Deep Learning', 'Cloud Computing', 'Compiler Design', 'Mobile App Dev', 'Elective II'] },
  { id: 7, name: 'Semester 7', courses: ['Final Year Project I', 'Cybersecurity', 'Blockchain Tech', 'Elective III', 'Elective IV'] },
  { id: 8, name: 'Semester 8', courses: ['Final Year Project II', 'Professional Ethics', 'Entrepreneurship', 'Elective V', 'Elective VI'] },
];

const tips = [
  { icon: '📅', title: 'Plan Ahead', desc: 'Map out your entire semester in the first week' },
  { icon: '⏰', title: 'Time Blocking', desc: 'Dedicate 2-3 hour blocks for focused study' },
  { icon: '🔄', title: 'Spaced Repetition', desc: 'Review material at increasing intervals' },
  { icon: '📝', title: 'Active Note-Taking', desc: 'Use Cornell method or mind maps' },
  { icon: '🤝', title: 'Study Groups', desc: 'Collaborate with peers for complex topics' },
  { icon: '🎯', title: 'Prioritize', desc: 'Focus on high-impact courses first' },
];

const milestones = [
  { semester: '1-2', goal: 'Build Programming Foundation', tasks: ['Master basic programming concepts', 'Learn problem-solving patterns', 'Build 5+ small projects', 'Understand OOP principles'] },
  { semester: '3-4', goal: 'Core CS Skills', tasks: ['Master data structures & algorithms', 'Build a database project', 'Learn OS fundamentals', 'Start competitive programming'] },
  { semester: '5-6', goal: 'Specialization & Projects', tasks: ['Choose your specialization', 'Build 2 major projects', 'Contribute to open source', 'Start internship preparation'] },
  { semester: '7-8', goal: 'Career Launch', tasks: ['Complete FYP with distinction', 'Build portfolio website', 'Apply for jobs/internships', 'Network with industry professionals'] },
];

export default function AcademicPlannerPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedSemester, setSelectedSemester] = useState(1);
  const [completedCourses, setCompletedCourses] = useState([]);

  const toggleCourse = (course) => {
    setCompletedCourses(prev =>
      prev.includes(course) ? prev.filter(c => c !== course) : [...prev, course]
    );
  };

  const progress = Math.round((completedCourses.length / 40) * 100);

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
            <span className="font-poppins font-bold text-white">🔍 Job Hunter</span>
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
          <h1 className="font-poppins font-bold text-2xl text-white mb-2">🔍 Job Hunter</h1>
          <p className="text-white/50">Plan your semester, track your courses, and stay on top of your academic journey</p>
          <div className="mt-4 flex items-center gap-4">
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-white/50">Overall Progress</span>
                <span className="text-xs font-semibold text-[#C9A961]">{progress}%</span>
              </div>
              <div className="progress-bar">
                <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
              </div>
            </div>
            <span className="text-sm text-white/40">{completedCourses.length}/40 courses</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Semester Selector */}
            <div className="glass-card p-6">
              <h2 className="font-poppins font-bold text-lg text-white mb-4">📚 Select Semester</h2>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {semesters.map(sem => (
                  <button
                    key={sem.id}
                    onClick={() => setSelectedSemester(sem.id)}
                    className={`p-3 rounded-xl text-center transition-all duration-300 ${
                      selectedSemester === sem.id
                        ? 'bg-[#C9A961] text-[#1A1A2E] font-bold shadow-gold'
                        : 'bg-white/5 text-white/60 hover:bg-white/10 border border-white/10'
                    }`}
                  >
                    <div className="text-lg font-bold">{sem.id}</div>
                    <div className="text-[10px]">Sem</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Courses for Selected Semester */}
            <div className="glass-card p-6">
              <h2 className="font-poppins font-bold text-lg text-white mb-4">
                📖 Semester {selectedSemester} Courses
              </h2>
              <div className="space-y-3">
                {semesters[selectedSemester - 1].courses.map((course, i) => {
                  const isCompleted = completedCourses.includes(course);
                  return (
                    <div
                      key={course}
                      onClick={() => toggleCourse(course)}
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                        isCompleted
                          ? 'border-[#8FA28A] bg-[#8FA28A]/10'
                          : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold transition-all ${
                        isCompleted ? 'bg-[#8FA28A] text-white' : 'bg-white/10 text-white/50'
                      }`}>
                        {isCompleted ? '✓' : i + 1}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-sm text-white">{course}</div>
                        <div className="text-xs text-white/40">3 Credit Hours</div>
                      </div>
                      <div className={`text-xs font-semibold px-3 py-1 rounded-full ${
                        isCompleted ? 'bg-[#8FA28A]/20 text-[#8FA28A]' : 'bg-[#C9A961]/10 text-[#C9A961]'
                      }`}>
                        {isCompleted ? 'Completed' : 'In Progress'}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Milestones */}
            <div className="glass-card p-6">
              <h2 className="font-poppins font-bold text-lg text-white mb-4">🎯 Academic Milestones</h2>
              <div className="space-y-4">
                {milestones.map((m, i) => (
                  <div key={i} className="p-4 rounded-xl bg-white/[0.02] border border-white/5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-bold text-[#C9A961] bg-[#C9A961]/10 px-2 py-1 rounded-full">
                        Sem {m.semester}
                      </span>
                      <span className="font-poppins font-semibold text-sm text-white">{m.goal}</span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-1">
                      {m.tasks.map((task, j) => (
                        <div key={j} className="text-xs text-white/50 flex items-center gap-1.5">
                          <span className="w-1 h-1 rounded-full bg-[#C9A961]/40" />
                          {task}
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
            {/* Study Tips */}
            <div className="glass-card p-6">
              <h3 className="font-poppins font-bold text-sm text-white mb-4">💡 Study Tips</h3>
              <div className="space-y-3">
                {tips.map((tip, i) => (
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
                  { label: 'Find FYP Topics', icon: '📚', action: () => navigate('/results/fypAssistant') },
                  { label: 'View Career Path', icon: '🎯', action: () => navigate('/results/careerGuide') },
                  { label: 'Find Scholarships', icon: '💰', action: () => navigate('/scholarship') },
                ].map((item, i) => (
                  <button key={i} onClick={item.action}
                    className="w-full flex items-center gap-3 p-3 rounded-xl text-left text-sm text-white/60 hover:text-white hover:bg-white/5 transition-all duration-300">
                    <span>{item.icon}</span>
                    <span>{item.label}</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-auto text-white/20">
                      <path d="M9 18l6-6-6-6"/>
                    </svg>
                  </button>
                ))}
              </div>
            </div>

            {/* Disclaimer */}
            <div className="text-center">
              <p className="text-xs text-white/20">⚠️ Plan is based on common CS curriculum. Verify with your university.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}