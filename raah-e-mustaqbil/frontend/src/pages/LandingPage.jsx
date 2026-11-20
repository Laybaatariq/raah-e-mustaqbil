import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/common/Navbar';
import Footer from '../components/common/Footer';
import BackendTest from '../components/BackendTest';

/* ========== Animated Counter ========== */
const AnimatedCounter = ({ end, suffix = '', duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true); },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let startTime;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor((1 - Math.pow(1 - progress, 3)) * end));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [started, end, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
};

/* ========== Floating Particles ========== */
const Particles = () => {
  const particles = Array.from({ length: 25 }, (_, i) => ({
    id: i,
      left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 10}s`,
    duration: `${8 + Math.random() * 12}s`,
    size: `${2 + Math.random() * 4}px`,
    color: ['#C9A961', '#E8D5A3', '#8FA28A', '#6B7D66'][Math.floor(Math.random() * 4)],
  }));
  return (
    <div className="particles-container">
      {particles.map(p => (
        <div key={p.id} className="particle" style={{
          left: p.left, animationDelay: p.delay, animationDuration: p.duration,
          width: p.size, height: p.size, background: p.color,
        }} />
      ))}
    </div>
  );
};

/* ========== Hero Path Animation ========== */
const HeroPathAnimation = () => {
  return (
    <div className="relative w-full max-w-lg mx-auto h-64 mt-8">
      {/* Glowing path upward */}
      <svg viewBox="0 0 300 250" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pathGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#C9A961" stopOpacity="0.1"/>
            <stop offset="50%" stopColor="#C9A961" stopOpacity="0.6"/>
            <stop offset="100%" stopColor="#E8D5A3" stopOpacity="1"/>
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        {/* Curved path going upward */}
        <path d="M 40 230 Q 80 180 100 150 Q 130 110 160 90 Q 200 65 230 40 Q 250 25 270 15"
          stroke="url(#pathGrad)" strokeWidth="3" fill="none" filter="url(#glow)"
          strokeDasharray="500" strokeDashoffset="500"
          style={{ animation: 'pathDraw 2.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards' }} />
        {/* Dotted trail */}
        <path d="M 40 230 Q 80 180 100 150 Q 130 110 160 90 Q 200 65 230 40 Q 250 25 270 15"
          stroke="#C9A961" strokeWidth="1" fill="none" opacity="0.2"
          strokeDasharray="4 8" />
        {/* Star at the top */}
        <circle cx="270" cy="15" r="8" fill="#C9A961" opacity="0.8" filter="url(#glow)"
          style={{ animation: 'pulseGlow 2s ease-in-out infinite' }} />
        <circle cx="270" cy="15" r="4" fill="#E8D5A3" />
        {/* Steps along the path */}
        {[
          { x: 40, y: 230, label: '1' },
          { x: 100, y: 150, label: '2' },
          { x: 160, y: 90, label: '3' },
          { x: 230, y: 40, label: '4' },
        ].map((step, i) => (
          <g key={i}>
            <circle cx={step.x} cy={step.y} r="12" fill-[var(--bg-main)] stroke="#C9A961" strokeWidth="2" opacity="0"
              style={{ animation: `fadeIn 0.5s ease forwards ${0.5 + i * 0.4}s` }} />
            <text x={step.x} y={step.y + 4} textAnchor="middle" fill="#C9A961" fontSize="10" fontFamily="Poppins" fontWeight="bold" opacity="0"
              style={{ animation: `fadeIn 0.5s ease forwards ${0.5 + i * 0.4}s` }}>{step.label}</text>
          </g>
        ))}
        {/* Floating particles along path */}
        {[0, 1, 2].map(i => (
          <circle key={`p${i}`} r="2" fill="#C9A961" opacity="0.5"
            style={{ animation: `particleFloat ${4 + i * 2}s linear infinite ${i * 1.5}s` }}>
            <animateMotion dur={`${4 + i * 2}s`} repeatCount="indefinite" begin={`${i * 1.5}s`}>
              <mpath href="#motionPath" />
            </animateMotion>
          </circle>
        ))}
        <path id="motionPath" d="M 40 230 Q 80 180 100 150 Q 130 110 160 90 Q 200 65 230 40 Q 250 25 270 15" fill="none" />
      </svg>
      <style>{`
        @keyframes pathDraw {
          to { stroke-dashoffset: 0; }
        }
      `}</style>
    </div>
  );
};

/* ========== Data ========== */
const stats = [
  { value: 60, suffix: '%+', label: 'Students Guided', icon: '🎓' },
  { value: 250, suffix: '+', label: 'Partner Universities', icon: '🏛️' },
  { value: 50, suffix: 'M+', label: 'Scholarship Value', icon: '💰' },
  { value: 10, suffix: 'K+', label: 'Students Helped', icon: '🤝' },
];

const bots = [
  { id: 'career', icon: '🎯', title: 'Career Guide', desc: 'Discover your perfect career path through AI interview and real-time job market analysis.', color: '#8FA28A' },
  { id: 'university', icon: '🏛️', title: 'University Suggester', desc: 'Find the perfect university based on your marks, budget, and preferences.', color: '#B5C4B1' },
  { id: 'fyp', icon: '📚', title: 'FYP Guide', desc: 'Discover FYP topics with research papers from Google Scholar, IEEE, and arXiv.', color: '#C9A961' },
  { id: 'job', icon: '💼', title: 'Job Portal', desc: 'Match your skills to live job and internship opportunities from top Pakistani portals.', color: '#E8D5A3' },
  { id: 'job', icon: '🔍', title: 'Job Hunter', desc: 'Hunt for jobs and internships that match your skills and career goals with AI-powered matching.', color: '#6B7D66' },
];

const steps = [
  { num: '01', title: 'Create Your Profile', desc: 'Tell us about your education level, subjects, and goals. Takes just 2 minutes.', icon: '📝', time: '2 minutes' },
  { num: '02', title: 'AI Profile Interview', desc: 'Our AI interviews you about your academic background, interests, strengths, and aspirations.', icon: '🤖', time: '5 minutes' },
  { num: '03', title: 'Access Your Dashboard', desc: 'See your personalized dashboard with 4 specialized AI bots tailored to YOUR needs.', icon: '🎯', time: '1 click' },
  { num: '04', title: 'Get Personalized Guidance', desc: 'Use any bot for instant, personalized recommendations. Career, university, FYP, jobs — all in ONE platform.', icon: '🚀', time: 'Under 1 hour' },
];

const testimonials = [
  { name: 'Ayesha Khan', role: 'FSc Pre-Medical, UHS Lahore', initials: 'AK', text: 'Raah helped me find the right university. I got into UHS with their merit guidance! The AI interview was so natural and helpful.', color: '#C9A961' },
  { name: 'Ali Raza', role: 'BS Computer Science, FAST', initials: 'AR', text: 'The FYP feasibility checker saved me from a project that would have failed. The research paper suggestions were spot on!', color: '#8FA28A' },
  { name: 'Fatima Noor', role: 'MPhil Graduate, LUMS', initials: 'FN', text: 'I used the Job Matcher bot and got 3 internship offers in one week. The match percentages were incredibly accurate.', color: '#B5C4B1' },
];

/* ========== Main Component ========== */
const LandingPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleGetStarted = () => {
    if (isAuthenticated) navigate('/dashboard');
    else navigate('/signup');
  };

  return (
    <div className="min-h-screen">
      <div className="animated-gradient-bg" />
      <Particles />
      <Navbar />

      {/* ==================== HERO SECTION ==================== */}
      <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
        <div className="geometric-pattern" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#C9A961]/10 border border-[#C9A961]/20 mb-6 animate-fade-in" style={{ animationDelay: '0.2s' }}>
                <span className="w-2 h-2 rounded-full bg-[#8FA28A] animate-pulse" />
                <span className="text-sm font-medium text-[#C9A961]">Har Pakistani Student Ka Haq Hai Guidance</span>
              </div>

              <h1 className="font-poppins font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-tight mb-6 animate-fade-in-up" style={{ animationDelay: '0.4s', opacity: 0 }}>
                <span className="text-[var(--text-main)] block">Your AI-Powered</span>
                <span className="gradient-text block">Academic & Career Guide</span>
              </h1>

              <p className="text-[color:var(--text-main)] opacity-60 text-lg sm:text-xl mb-4 max-w-xl mx-auto lg:mx-0 animate-fade-in-up" style={{ animationDelay: '0.6s', opacity: 0 }}>
                Discover your perfect career path, find the right university, get FYP support, and land your dream job — all in one place.
              </p>

              <p className="text-[#C9A961]/60 text-base font-nastaliq mb-8 animate-fade-in-up" style={{ animationDelay: '0.7s', opacity: 0 }}>
                ہر پاکستانی طالب علم کا حق ہے رہنمائی
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in-up" style={{ animationDelay: '0.8s', opacity: 0 }}>
                <button onClick={handleGetStarted} className="mag-btn mag-btn-primary text-lg px-8 py-4">
                  Start Your Journey
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </button>
                <Link to="/how-it-works">
                  <button className="mag-btn mag-btn-secondary text-lg px-8 py-4">
                    See How It Works
                  </button>
                </Link>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-4 gap-4 mt-10 animate-fade-in-up" style={{ animationDelay: '1s', opacity: 0 }}>
                {stats.map((stat, i) => (
                  <div key={i} className="text-center lg:text-left">
                    <div className="font-poppins font-bold text-xl sm:text-2xl text-[#C9A961]">
                      <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-[11px] sm:text-xs text-[color:var(--text-main)] opacity-40 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual */}
            <div className="hidden lg:flex justify-center animate-fade-in" style={{ animationDelay: '0.6s', opacity: 0 }}>
              <HeroPathAnimation />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-gentle">
          <div className="w-6 h-10 rounded-full border-2 border-[#C9A961]/30 flex items-start justify-center pt-2">
            <div className="w-1.5 h-3 rounded-full bg-[#C9A961]/60 animate-pulse" />
          </div>
        </div>
      </section>

      {/* ==================== GOLD DIVIDER ==================== */}
      <div className="gold-line max-w-xl mx-auto" />

      {/* ==================== FOUR AI BOTS ==================== */}
      <section className="py-20 lg:py-28 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="tag tag-gold mb-4 inline-flex">✨ Our AI Services</span>
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-[var(--text-main)] mb-4">
              Your AI <span className="gradient-text">Counselors</span>
            </h2>
            <p className="text-[color:var(--text-main)] opacity-50 text-lg max-w-2xl mx-auto">
              Four specialized agents to guide your journey. Unlike ChatGPT's passive Q&A, our agents proactively guide you.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bots.map((bot, i) => (
              <div key={bot.id} className="glass-card p-6 group cursor-pointer animate-fade-in-up"
                style={{ animationDelay: `${0.1 + i * 0.1}s`, opacity: 0 }}
                onClick={handleGetStarted}>
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${bot.color}15`, border: `1px solid ${bot.color}30` }}>
                  {bot.icon}
                </div>
                <h3 className="font-poppins font-bold text-lg text-[var(--text-main)] mb-2">{bot.title}</h3>
                <p className="text-sm text-[color:var(--text-main)] opacity-50 leading-relaxed mb-4">{bot.desc}</p>
                <span className="text-sm font-semibold transition-colors duration-300" style={{ color: bot.color }}>
                  Try Now →
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== HOW IT WORKS ==================== */}
      <section className="py-20 lg:py-28 relative">
        <div className="geometric-pattern" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="tag tag-sage mb-4 inline-flex">🔄 How It Works</span>
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-[var(--text-main)] mb-4">
              How It <span className="gradient-text">Works</span>
            </h2>
            <p className="text-[color:var(--text-main)] opacity-50 text-lg max-w-2xl mx-auto">
              Your journey to success starts here — complete guidance in under 1 hour
            </p>
          </div>

          <div className="relative">
            {/* Connection line */}
            <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-[#C9A961]/0 via-[#C9A961]/30 to-[#C9A961]/0" />

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, i) => (
                <div key={i} className="relative animate-fade-in-up" style={{ animationDelay: `${0.1 + i * 0.15}s`, opacity: 0 }}>
                  <div className="glass-card p-6 text-center h-full">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#C9A961]/20 to-[#E8D5A3]/10 border border-[#C9A961]/20 text-2xl mb-4 relative">
                      {step.icon}
                      <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-[#C9A961] text-[var(--bg-main)] text-xs font-bold flex items-center justify-center">
                        {step.num}
                      </span>
                    </div>
                    <h3 className="font-poppins font-bold text-lg text-[var(--text-main)] mb-2">{step.title}</h3>
                    <p className="text-sm text-[color:var(--text-main)] opacity-50 leading-relaxed mb-3">{step.desc}</p>
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#8FA28A]/10 border border-[#8FA28A]/20 text-xs font-semibold text-[#8FA28A]">
                      ⏱️ {step.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Time Comparison */}
          <div className="mt-16 glass-card p-8 max-w-4xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.6s', opacity: 0 }}>
            <h3 className="font-poppins font-bold text-xl text-center text-[var(--text-main)] mb-6">⏱️ Time Saved Comparison</h3>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-[#FF6B6B]/5 border border-[#FF6B6B]/20">
                <div className="text-2xl mb-2">😟</div>
                <h4 className="font-poppins font-semibold text-[#FF6B6B] mb-2">Without Raah-e-Mustaqbil</h4>
                <ul className="text-sm text-[color:var(--text-main)] opacity-50 space-y-1">
                  <li>• Visit 20+ websites (36+ hours)</li>
                  <li>• Confused, overwhelmed, uncertain</li>
                  <li>• No personalized guidance</li>
                </ul>
              </div>
              <div className="p-5 rounded-2xl bg-[#8FA28A]/5 border border-[#8FA28A]/20">
                <div className="text-2xl mb-2">😊</div>
                <h4 className="font-poppins font-semibold text-[#8FA28A] mb-2">With Raah-e-Mustaqbil</h4>
                <ul className="text-sm text-[color:var(--text-main)] opacity-50 space-y-1">
                  <li>• Use 1 platform (55 minutes)</li>
                  <li>• Clear, confident, ready for the future</li>
                  <li>• AI-personalized recommendations</li>
                </ul>
                <div className="mt-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#8FA28A]/20 text-xs font-bold text-[#8FA28A]">
                  ✅ SAVE 35+ HOURS
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== TESTIMONIALS ==================== */}
      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="tag tag-gold mb-4 inline-flex">💬 Testimonials</span>
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl lg:text-5xl text-[var(--text-main)] mb-4">
              What Students <span className="gradient-text">Say</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="glass-card p-6 animate-fade-in-up" style={{ animationDelay: `${0.1 + i * 0.15}s`, opacity: 0 }}>
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} width="16" height="16" viewBox="0 0 24 24" fill="#C9A961">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                  ))}
                </div>
                <p className="text-[color:var(--text-main)] opacity-70 text-sm leading-relaxed mb-6 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-[var(--bg-main)]"
                    style={{ background: t.color }}>
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-poppins font-semibold text-sm text-[var(--text-main)]">{t.name}</div>
                    <div className="text-xs text-[color:var(--text-main)] opacity-40">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CTA SECTION ==================== */}
      <section className="py-20 lg:py-28 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-card p-10 sm:p-14 text-center relative overflow-hidden animate-fade-in-up" style={{ opacity: 0 }}>
            <div className="absolute inset-0 bg-gradient-to-br from-[#C9A961]/5 to-[#8FA28A]/5" />
            <div className="relative z-10">
              <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-[var(--text-main)] mb-4">
                Ready to Find Your <span className="gradient-text">Path?</span>
              </h2>
              <p className="text-[color:var(--text-main)] opacity-50 text-lg mb-8 max-w-lg mx-auto">
                Join thousands of Pakistani students who found their way. Start your journey today — it's completely free.
              </p>
              <button onClick={handleGetStarted} className="mag-btn mag-btn-primary text-lg px-10 py-4 mb-4">
                🚀 Start Your Journey — It's Free
              </button>
              <p className="text-xs text-[color:var(--text-main)] opacity-30">No credit card required · 5 minutes setup · Free forever</p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== ABOUT SECTION ==================== */}
      <section className="py-20 lg:py-28 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="tag tag-blue mb-4 inline-flex">📖 About</span>
            <h2 className="font-poppins font-bold text-3xl sm:text-4xl text-[var(--text-main)] mb-4">
              About Raah-e-Mustaqbil AI
            </h2>
          </div>
          <div className="glass-card p-8 sm:p-10 text-center">
            <p className="text-[color:var(--text-main)] opacity-70 text-lg leading-relaxed mb-4">
              Raah-e-Mustaqbil AI is a free, web-based, AI-powered academic and career counseling platform designed for <span className="text-[#C9A961] font-semibold">Pakistani students</span>.
            </p>
            <p className="text-[color:var(--text-main)] opacity-50 leading-relaxed mb-6">
              It combines machine learning, deep learning, and natural language processing to provide personalized guidance that ChatGPT simply cannot match.
            </p>
            <p className="font-poppins font-semibold text-xl text-[color:var(--text-main)] opacity-80 mb-6">
              <span className="gradient-text">"ChatGPT answers questions. Raah guides journeys."</span>
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {['Machine Learning', 'Deep Learning', 'NLP', 'Free for Students', 'Made in Pakistan'].map(tag => (
                <span key={tag} className="tag tag-gold">{tag}</span>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-white/5">
              <p className="text-xs text-[color:var(--text-main)] opacity-30">
                <span className="font-semibold text-[#C9A961]/50">Team:</span>{' '}
                Malaika Asif Majeed (Group Leader) · Mahi Arif · Ayesha Khalid
              </p>
              <p className="text-xs text-[color:var(--text-main)] opacity-30 mt-1">
                <span className="font-semibold text-[#C9A961]/50">Supervisor:</span>{' '}
                Professor Nauman Akhtar (MS SE, MPhil) | University of Education, Lahore | Session 2022-2026
              </p>
            </div>
          </div>
        </div>
      </section>

      <BackendTest />
      <Footer />
    </div>
  );
};

export default LandingPage;