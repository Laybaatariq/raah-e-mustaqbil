import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';

const steps = [
  {
    num: '01',
    title: 'Create Your Profile',
    description: 'Tell us about your education level, subjects, marks, and career goals. All information is secure and private.',
    icon: '📝',
    time: '2 minutes',
    details: [
      'Select your current education level',
      'Enter your subjects and marks/grades',
      'Tell us about your career interests',
      'Set your budget and location preferences',
    ],
  },
  {
    num: '02',
    title: 'Your AI Profile Interview',
    description: 'Our AI interviews you about your academic background, interests, strengths, and career aspirations. You just answer questions — AI handles the rest.',
    icon: '🤖',
    time: '5 minutes',
    details: [
      'Natural conversation with AI interviewer',
      'Probes your strengths and weaknesses',
      'Identifies your learning style',
      'Builds a complete academic profile',
    ],
  },
  {
    num: '03',
    title: 'Access Your Dashboard',
    description: 'See your personalized dashboard with 5 specialized AI agents. Each agent is tailored to YOUR specific needs based on your profile.',
    icon: '🎯',
    time: '1 click',
    details: [
      'Personalized dashboard overview',
      '5 AI agents ready to help',
      'Progress tracking and achievements',
      'Quick access to all recommendations',
    ],
  },
  {
    num: '04',
    title: 'Get Personalized Guidance',
    description: 'Use any agent to get instant, personalized recommendations. Career path → University matches → FYP topics → Jobs — all in ONE platform.',
    icon: '🚀',
    time: 'Under 1 hour',
    details: [
      'Career Discovery with live job data',
      'University matching with merit prediction',
      'FYP topics with research papers',
      'Job/Internship matching with skill analysis',
    ],
  },
];

const comparisonData = {
  without: {
    title: 'Without Raah-e-Mustaqbil',
    emoji: '😟',
    color: '#FF6B6B',
    items: [
      'Visit 20+ different websites',
      'Spend 36+ hours researching',
      'Get confused by conflicting info',
      'Miss important deadlines',
      'No personalized guidance',
      'Uncertain about decisions',
    ],
    time: '36+ hours',
  },
  with_: {
    title: 'With Raah-e-Mustaqbil',
    emoji: '😊',
    color: '#8FA28A',
    items: [
      'Use 1 unified platform',
      'Complete in 55 minutes',
      'AI-personalized for your profile',
      'Never miss a deadline',
      'Real-time data from 10+ sources',
      'Clear, confident decisions',
    ],
    time: '55 minutes',
  },
};

const features = [
  { icon: '🤖', title: 'AI Agents, Not Chatbots', desc: 'Our agents actively interview you and gather data — they don\'t just wait for questions.' },
  { icon: '🔗', title: 'Live Data Scraping', desc: 'Real-time data from Rozee.pk, LinkedIn, university websites, and academic databases.' },
  { icon: '🎯', title: 'Personalization', desc: 'Every recommendation is based on YOUR specific profile, marks, interests, and goals.' },
  { icon: '📊', title: 'Explainability', desc: 'Every recommendation shows the exact data and reasoning behind the decision.' },
  { icon: '⏰', title: 'Deadline Guardian', desc: 'Never miss an admission, scholarship, or application deadline with smart alerts.' },
  { icon: '🔒', title: 'Privacy First', desc: 'Your data is encrypted and secure. We never sell your information.' },
];

const HowItWorksPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      <div className="animated-gradient-bg" />
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="geometric-pattern" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="tag tag-emerald mb-4 inline-flex">🔄 How It Works</span>
          <h1 className="font-poppins font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
            Your Journey to <span className="gradient-text">Clarity</span>
          </h1>
          <p className="text-white/50 text-lg max-w-2xl mx-auto">
            From confusion to clarity in 4 simple steps — your personalized academic guidance in under 1 hour
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#C9A961]/50 via-[#8FA28A]/50 to-[#B5C4B1]/50 hidden sm:block" />

            <div className="space-y-12">
              {steps.map((step, i) => (
                <div key={i} className="relative animate-fade-in-up" style={{ animationDelay: `${i * 0.15}s`, opacity: 0 }}>
                  {/* Step number circle */}
                  <div className="absolute left-0 sm:left-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-[#8FA28A] to-[#6B7D66] flex items-center justify-center text-white font-poppins font-bold text-xl z-10 hidden sm:flex">
                    {step.num}
                  </div>

                  <div className="sm:ml-24 glass-card p-6 lg:p-8">
                    <div className="flex items-center gap-3 mb-3 sm:hidden">
                      <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8FA28A] to-[#6B7D66] flex items-center justify-center text-white font-poppins font-bold text-sm">
                        {step.num}
                      </span>
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#8FA28A]/10 border border-[#8FA28A]/20 text-xs font-semibold text-[#8FA28A]">
                        ⏱️ {step.time}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-3xl">{step.icon}</span>
                      <div>
                        <h3 className="font-poppins font-bold text-xl text-white">{step.title}</h3>
                      </div>
                      <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#8FA28A]/10 border border-[#8FA28A]/20 text-xs font-semibold text-[#8FA28A] ml-auto">
                        ⏱️ {step.time}
                      </span>
                    </div>

                    <p className="text-white/60 leading-relaxed mb-4">{step.description}</p>

                    <div className="grid sm:grid-cols-2 gap-2">
                      {step.details.map((detail, j) => (
                        <div key={j} className="flex items-center gap-2 text-sm text-white/50">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#C9A961]/40 shrink-0" />
                          {detail}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Time Comparison */}
      <section className="py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="tag tag-gold mb-4 inline-flex">⏱️ Time Saved</span>
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-white mb-4">
              Save <span className="gradient-text">35+ Hours</span> of Research
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-center">
            {/* Without */}
            <div className="glass-card p-6 text-center">
              <div className="text-4xl mb-3">{comparisonData.without.emoji}</div>
              <h3 className="font-poppins font-bold text-lg text-[#FF6B6B] mb-4">{comparisonData.without.title}</h3>
              <ul className="space-y-2 text-sm text-white/50 text-left">
                {comparisonData.without.items.map((item, j) => (
                  <li key={j} className="flex items-center gap-2">
                    <span className="text-[#FF6B6B]">✗</span> {item}
                  </li>
                ))}
              </ul>
              <div className="mt-4 px-4 py-2 rounded-xl bg-[#FF6B6B]/10 border border-[#FF6B6B]/20">
                <span className="font-poppins font-bold text-[#FF6B6B]">{comparisonData.without.time}</span>
              </div>
            </div>

            {/* Arrow */}
            <div className="flex flex-col items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#8FA28A] to-[#6B7D66] flex items-center justify-center text-3xl animate-pulse-glow mb-4">
                →
              </div>
              <span className="font-poppins font-bold text-2xl gradient-text">SAVE 35+ HOURS</span>
              <p className="text-sm text-white/40 mt-1">That's almost a full work week!</p>
            </div>

            {/* With */}
            <div className="glass-card p-6 text-center border-[#8FA28A]/20">
              <div className="text-4xl mb-3">{comparisonData.with_.emoji}</div>
              <h3 className="font-poppins font-bold text-lg text-[#8FA28A] mb-4">{comparisonData.with_.title}</h3>
              <ul className="space-y-2 text-sm text-white/50 text-left">
                {comparisonData.with_.items.map((item, j) => (
                  <li key={j} className="flex items-center gap-2">
                    <span className="text-[#8FA28A]">✓</span> {item}
                  </li>
                ))}
              </ul>
              <div className="mt-4 px-4 py-2 rounded-xl bg-[#8FA28A]/10 border border-[#8FA28A]/20">
                <span className="font-poppins font-bold text-[#8FA28A]">{comparisonData.with_.time}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Differentiators */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="tag tag-gold mb-4 inline-flex">✨ Why Us</span>
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-white mb-4">
              What Makes Raah <span className="gradient-text">Different</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feat, i) => (
              <div key={i} className="glass-card p-6 animate-fade-in-up" style={{ animationDelay: `${i * 0.1}s`, opacity: 0 }}>
                <span className="text-3xl block mb-3">{feat.icon}</span>
                <h3 className="font-poppins font-bold text-lg text-white mb-2">{feat.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-10 sm:p-14 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-[#C9A961]/5 to-[#8FA28A]/5" />
            <div className="relative z-10">
              <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-white mb-4">
                Ready to <span className="gradient-text">Get Started?</span>
              </h2>
              <p className="text-white/50 text-lg mb-8 max-w-lg mx-auto">
                Join thousands of Pakistani students who transformed their academic journey.
              </p>
              <button
                onClick={() => isAuthenticated ? navigate('/dashboard') : navigate('/signup')}
                className="mag-btn mag-btn-primary text-lg px-10 py-4"
              >
                🚀 Start Your Journey — It's Free
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HowItWorksPage;