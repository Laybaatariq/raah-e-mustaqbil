import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const services = [
  {
    id: 'career',
    icon: '🎯',
    title: 'Career Guide Bot',
    subtitle: 'Find your ideal career path',
    description: 'Our AI interviews you step-by-step, scrapes live data from Rozee.pk and LinkedIn, and provides personalized career matches with percentages and salary insights.',
    color: '#8FA28A',
    features: [
      'Proactive AI interviews you step-by-step',
      'Scrapes live data from Rozee.pk, LinkedIn',
      'Personalized career matches with percentages',
      'Salary insights and job market trends',
    ],
    audience: 'Students at ANY stage — before/after graduation, after schooling, after Inter, career changers',
    dataSources: ['Rozee.pk', 'LinkedIn', 'Indeed Pakistan', 'Job Market Data'],
  },
  {
    id: 'university',
    icon: '🏛️',
    title: 'University Suggester Bot',
    subtitle: 'Find your perfect university',
    description: 'Enter your marks and preferences — our AI scrapes IlmKiDunya, Eduvision, HEC, and university sites to find your best matches with previous year merit data.',
    color: '#B5C4B1',
    features: [
      'Enter your marks → Get instant university matches',
      'Scrapes IlmKiDunya, Eduvision, HEC, university sites',
      'Shows previous year merit for comparison',
      'Direct links to official admission pages',
    ],
    audience: 'Students after Inter/A-Levels, or ANY level looking for university matching',
    dataSources: ['IlmKiDunya', 'Eduvision', 'HEC', 'University Websites'],
  },
  {
    id: 'fyp',
    icon: '📚',
    title: 'FYP Guide Bot',
    subtitle: 'Discover research topics',
    description: 'Get FYP topic suggestions based on your major and interests, with related research papers from Google Scholar, IEEE, and arXiv — plus tech stack recommendations.',
    color: '#C9A961',
    features: [
      'Topic suggestions based on your major and interests',
      'Searches Google Scholar, IEEE, arXiv, Springer',
      'Related research papers with direct links',
      'Tech stack recommendations',
    ],
    audience: 'Final-year students, graduate students, researchers at ANY level',
    dataSources: ['Google Scholar', 'IEEE Xplore', 'arXiv', 'Springer'],
  },
  {
    id: 'job',
    icon: '💼',
    title: 'Job Portal Bot',
    subtitle: 'Match skills to opportunities',
    description: 'Enter your skills and get instant job/internship matches from Rozee.pk, LinkedIn, Indeed, and PITB Jobs — each with a match percentage and direct application links.',
    color: '#E8D5A3',
    features: [
      'Enter your skills → Get instant job matches',
      'Scrapes Rozee.pk, LinkedIn, Indeed, PITB Jobs',
      'Match percentage for each opportunity',
      'Direct application links',
    ],
    audience: 'Students at ANY level — internships before graduation, jobs after, career changers',
    dataSources: ['Rozee.pk', 'LinkedIn', 'Indeed', 'PITB Jobs'],
  },
];

const coverageMatrix = [
  { stage: 'Pre-9th Grade', career: true, university: false, fyp: false, job: false },
  { stage: '9th - 10th Grade', career: true, university: false, fyp: false, job: false },
  { stage: '11th - 12th Grade', career: true, university: true, fyp: false, job: false },
  { stage: 'University Student', career: true, university: true, fyp: true, job: true },
  { stage: 'Final Year Student', career: true, university: true, fyp: true, job: true },
  { stage: 'Graduate / Job Seeker', career: true, university: false, fyp: false, job: true },
];

const ServicesPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleTryBot = (botId) => {
    if (isAuthenticated) navigate(`/results/${botId}`);
    else navigate('/signup');
  };

  return (
    <div className="min-h-screen">
      <div className="animated-gradient-bg" />
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="geometric-pattern" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="tag tag-gold mb-4 inline-flex">🎯 Our AI Services</span>
          <h1 className="font-poppins font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
            Five Specialized <span className="gradient-text">AI Agents</span>
          </h1>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            Five specialized AI agents, each designed for a specific stage of your academic journey. Unlike ChatGPT's passive Q&A, our agents proactively guide you.
          </p>
        </div>
      </section>

      {/* Service Cards */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {services.map((service, i) => (
            <div key={service.id} className={`glass-card overflow-hidden animate-fade-in-up`}
              style={{ animationDelay: `${i * 0.1}s`, opacity: 0 }}>
              <div className="p-8 lg:p-10">
                <div className="grid lg:grid-cols-3 gap-8">
                  {/* Left - Info */}
                  <div className="lg:col-span-2">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl"
                        style={{ background: `${service.color}15`, border: `2px solid ${service.color}30` }}>
                        {service.icon}
                      </div>
                      <div>
                        <h2 className="font-poppins font-bold text-2xl text-[#F5F5F0]">{service.title}</h2>
                        <p className="text-sm text-[#F5F5F0]/50">{service.subtitle}</p>
                      </div>
                    </div>

                    <p className="text-[#F5F5F0]/60 leading-relaxed mb-6 text-lg">{service.description}</p>

                    {/* Features */}
                    <div className="grid sm:grid-cols-2 gap-3 mb-6">
                      {service.features.map((feature, j) => (
                        <div key={j} className="flex items-start gap-2 text-sm text-[#F5F5F0]/70">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8FA28A" strokeWidth="2.5" className="mt-0.5 shrink-0">
                            <polyline points="20 6 9 17 4 12"/>
                          </svg>
                          {feature}
                        </div>
                      ))}
                    </div>

                    {/* Target Audience */}
                    <div className="flex items-start gap-2 px-4 py-3 rounded-xl bg-[#8FA28A]/15 border border-white/5">
                      <span className="text-lg">👥</span>
                      <div>
                        <span className="text-xs font-semibold text-[#C9A961]/70 uppercase tracking-wider">For</span>
                        <p className="text-sm text-[#F5F5F0]/60">{service.audience}</p>
                      </div>
                    </div>
                  </div>

                  {/* Right - CTA + Sources */}
                  <div className="flex flex-col justify-between">
                    <div>
                      <h4 className="text-xs font-semibold text-[#C9A961]/50 uppercase tracking-wider mb-3">Data Sources</h4>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {service.dataSources.map((src, j) => (
                          <span key={j} className="tag tag-gold">{src}</span>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => handleTryBot(service.id)}
                      className="w-full py-4 rounded-2xl font-poppins font-bold text-lg transition-all duration-300 hover:scale-[1.02]"
                      style={{
                        background: `linear-gradient(135deg, ${service.color}, ${service.color}CC)`,
                        color: '#1A1A2E',
                        boxShadow: `0 4px 20px ${service.color}30`,
                      }}
                    >
                      {isAuthenticated ? `Try ${service.title.split(' ')[0]} Bot` : 'Sign Up to Try'} →
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Coverage Matrix */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="tag tag-emerald mb-4 inline-flex">📊 Coverage Matrix</span>
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-[#F5F5F0] mb-4">
              Who Each Bot <span className="gradient-text">Serves</span>
            </h2>
            <p className="text-[#F5F5F0]/50">See which bots are available at each education stage</p>
          </div>

          <div className="glass-card p-6 lg:p-8 overflow-x-auto">
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left font-poppins font-semibold text-sm text-[#C9A961]/70 pb-4 pr-4">Stage</th>
                  <th className="text-center font-poppins font-semibold text-sm text-[#C9A961]/70 pb-4 px-4">🎯 Career</th>
                  <th className="text-center font-poppins font-semibold text-sm text-[#8FA28A]/70 pb-4 px-4">🏛️ University</th>
                  <th className="text-center font-poppins font-semibold text-sm text-[#B5C4B1]/70 pb-4 px-4">📚 FYP</th>
                  <th className="text-center font-poppins font-semibold text-sm text-[#E8D5A3]/70 pb-4 px-4">💼 Job</th>
                </tr>
              </thead>
              <tbody>
                {coverageMatrix.map((row, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="py-3 pr-4 text-sm font-medium text-[#F5F5F0]/80">{row.stage}</td>
              {['career', 'university', 'fyp', 'job'].map(bot => (
                      <td key={bot} className="py-3 px-4 text-center">
                        {row[bot] ? (
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#8FA28A]/20 text-[#8FA28A]">✓</span>
                        ) : (
                          <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/5 text-[#F5F5F0]/20">—</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage;