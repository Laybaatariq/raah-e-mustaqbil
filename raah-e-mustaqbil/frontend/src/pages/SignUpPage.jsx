import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';
import Navbar from '../components/common/Navbar';

const educationLevels = [
  'Pre-9th Grade',
  '9th-10th Grade (Matric)',
  '11th-12th Grade (Inter/FSc/A-Levels)',
  'University Student',
  'Final Year Student',
  'Graduate / Job Seeker',
  'Career Changer',
];

const SignUpPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    educationLevel: '',
    agreeTerms: false,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (!form.agreeTerms) {
      setError('Please agree to the Terms & Conditions.');
      return;
    }

    setLoading(true);
    try {
      await authAPI.register({
        name: form.name,
        email: form.email,
        password: form.password,
        educationLevel: form.educationLevel,
      });
      await login(form.email, form.password);
      navigate('/onboarding');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <div className="animated-gradient-bg" />
      <Navbar />

      <div className="min-h-screen flex items-center justify-center px-4 pt-20 pb-12 relative">
        <div className="geometric-pattern" />

        <div className="w-full max-w-md animate-fade-in-up" style={{ opacity: 0 }}>
          <div className="glass-card p-8 sm:p-10">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#C9A961]/20 to-[#E8D5A3]/10 border border-[#C9A961]/20 text-3xl mb-4">
                🚀
              </div>
              <h1 className="font-poppins font-bold text-2xl text-white">Start Your Journey</h1>
              <p className="text-sm text-white/50 mt-1">Create your account and begin your academic guidance</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-white/70 mb-1.5">Full Name</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C9A961]/50">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </span>
                  <input
                    type="text"
                    name="name"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#D9E4D6]/15 border border-white/10 text-white placeholder-white/30 focus:border-[#C9A961]/40 transition-all duration-300 text-sm"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/70 mb-1.5">Email Address</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C9A961]/50">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </span>
                  <input
                    type="email"
                    name="email"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#D9E4D6]/15 border border-white/10 text-white placeholder-white/30 focus:border-[#C9A961]/40 transition-all duration-300 text-sm"
                    placeholder="student@example.com"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/70 mb-1.5">Password</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C9A961]/50">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  </span>
                  <input
                    type="password"
                    name="password"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#D9E4D6]/15 border border-white/10 text-white placeholder-white/30 focus:border-[#C9A961]/40 transition-all duration-300 text-sm"
                    placeholder="Min 6 characters"
                    value={form.password}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/70 mb-1.5">Confirm Password</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C9A961]/50">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                  </span>
                  <input
                    type="password"
                    name="confirmPassword"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#D9E4D6]/15 border border-white/10 text-white placeholder-white/30 focus:border-[#C9A961]/40 transition-all duration-300 text-sm"
                    placeholder="Re-enter password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white/70 mb-1.5">Education Level</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C9A961]/50">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                      <path d="M6 12v5c3 3 12 3 12 0v-5" />
                    </svg>
                  </span>
                  <select
                    name="educationLevel"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#D9E4D6]/15 border border-white/10 text-white focus:border-[#C9A961]/40 transition-all duration-300 text-sm appearance-none"
                    value={form.educationLevel}
                    onChange={handleChange}
                    required
                  >
                    <option value="" className="bg-[#1A1A2E]">Select your current level</option>
                    {educationLevels.map(level => (
                      <option key={level} value={level} className="bg-[#1A1A2E]">{level}</option>
                    ))}
                  </select>
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#C9A961]/50 pointer-events-none">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </span>
                </div>
              </div>

              <label className="flex items-start gap-2 cursor-pointer pt-1">
                <div
                  className={`w-4 h-4 mt-0.5 rounded border transition-all duration-300 flex items-center justify-center shrink-0 ${
                    form.agreeTerms ? 'bg-[#C9A961] border-[#C9A961]' : 'border-white/20 bg-transparent'
                  }`}
                  onClick={() => setForm(prev => ({ ...prev, agreeTerms: !prev.agreeTerms }))}
                >
                  {form.agreeTerms && (
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#1A1A2E" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  )}
                </div>
                <span className="text-xs text-white/50 leading-relaxed">
                  I agree to the{' '}
                  <a href="#" className="text-[#C9A961]/70 hover:text-[#C9A961]">Terms & Conditions</a>
                  {' '}and{' '}
                  <a href="#" className="text-[#C9A961]/70 hover:text-[#C9A961]">Privacy Policy</a>
                </span>
              </label>

              {error && (
                <div className="px-4 py-3 rounded-xl bg-[#FF6B6B]/10 border border-[#FF6B6B]/20 text-sm text-[#FF6B6B]">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 rounded-xl font-poppins font-bold text-sm bg-gradient-to-r from-[#8FA28A] to-[#6B7D66] text-white hover:shadow-[0_0_20px_rgba(143,162,138,0.3)] hover:scale-[1.02] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? '⏳ Please wait...' : '🚀 Create Account'}
              </button>
            </form>

            <div className="mt-6 text-center">
              <span className="text-sm text-white/40">
                Already have an account?{' '}
              </span>
              <Link to="/login" className="text-sm font-semibold text-[#C9A961] hover:text-[#C9A961]/80 transition-colors">
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;