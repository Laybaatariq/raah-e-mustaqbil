import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { studentAPI } from '../services/api';

const totalSteps = 5;

const educationLevels = [
  { value: 'pre-9th', label: 'Pre-9th Grade (I\'m in primary/middle school)' },
  { value: '9th-10th', label: '9th-10th Grade (I\'m in Matric)' },
  { value: '11th-12th', label: '11th-12th Grade (I\'m in Inter/FSc/A-Levels)' },
  { value: 'university', label: 'University Student (I\'m doing my Bachelor\'s)' },
  { value: 'final-year', label: 'Final Year Student (I\'m in my last year)' },
  { value: 'graduate', label: 'Graduate (I\'ve completed my degree)' },
  { value: 'career-changer', label: 'Career Changer (I\'m exploring new paths)' },
];

const subjects = [
  'Biology', 'Chemistry', 'Physics', 'Mathematics',
  'Computer Science', 'English/Urdu', 'Commerce/Business', 'Arts/Humanities',
];

const careerFields = [
  'Medicine & Healthcare', 'Engineering & Technology', 'Computer Science & IT',
  'Business & Finance', 'Arts & Design', 'Education & Teaching',
  'Law & Politics', 'Social Sciences', 'Other',
];

const strengths = [
  'Problem Solving', 'Creative Thinking', 'Communication',
  'Analytical Skills', 'Leadership', 'Teamwork',
  'Attention to Detail', 'Adaptability', 'Research', 'Technical Skills',
];

const OnboardingPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState({
    educationLevel: '',
    subjects: [],
    marks: 75,
    interests: [],
    strengths: [],
  });
  const [loading, setLoading] = useState(false);

  const toggleArrayItem = (field, item) => {
    setProfile(prev => ({
      ...prev,
      [field]: prev[field].includes(item)
        ? prev[field].filter(i => i !== item)
        : [...prev[field], item],
    }));
  };

  const canProceed = () => {
    switch (step) {
      case 1: return profile.educationLevel !== '';
      case 2: return profile.subjects.length > 0;
      case 3: return true;
      case 4: return profile.interests.length > 0;
      case 5: return profile.strengths.length > 0;
      default: return false;
    }
  };

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
    else handleSubmit();
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await studentAPI.updateProfile(profile);
    } catch {
      // Profile update is optional - navigate anyway
    } finally {
      navigate('/dashboard');
      setLoading(false);
    }
  };

  const ProgressBar = () => (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-white/50">Step {step} of {totalSteps}</span>
        <span className="text-sm font-medium text-[#C9A961]">{Math.round((step / totalSteps) * 100)}%</span>
      </div>
      <div className="progress-bar">
        <div className="progress-bar-fill" style={{ width: `${(step / totalSteps) * 100}%` }} />
      </div>
    </div>
  );

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div>
            <h3 className="font-poppins font-bold text-xl text-white mb-2">📚 What is your current education level?</h3>
            <p className="text-sm text-white/50 mb-6">Select the option that best describes where you are now.</p>
            <div className="space-y-3">
              {educationLevels.map(level => (
                <label key={level.value} className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                  profile.educationLevel === level.value
                    ? 'border-[#C9A961] bg-[#C9A961]/10'
                    : 'border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]'
                }`}>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                    profile.educationLevel === level.value
                      ? 'border-[#C9A961] bg-[#C9A961]'
                      : 'border-white/30'
                  }`}>
                    {profile.educationLevel === level.value && (
                      <div className="w-2 h-2 rounded-full bg-[#1A1A2E]" />
                    )}
                  </div>
                  <span className="text-sm text-white/80">{level.label}</span>
                </label>
              ))}
            </div>
          </div>
        );

      case 2:
        return (
          <div>
            <h3 className="font-poppins font-bold text-xl text-white mb-2">🎯 What are your main subjects?</h3>
            <p className="text-sm text-white/50 mb-6">Select all that apply.</p>
            <div className="grid grid-cols-2 gap-3">
              {subjects.map(subject => (
                <button
                  key={subject}
                  onClick={() => toggleArrayItem('subjects', subject)}
                  className={`p-4 rounded-xl border-2 text-left text-sm transition-all duration-300 ${
                    profile.subjects.includes(subject)
                      ? 'border-[#C9A961] bg-[#C9A961]/10 text-[#C9A961]'
                      : 'border-white/10 bg-white/[0.02] text-white/60 hover:border-white/20'
                  }`}
                >
                  <span className="mr-2">{profile.subjects.includes(subject) ? '✓' : '○'}</span>
                  {subject}
                </button>
              ))}
            </div>
          </div>
        );

      case 3:
        return (
          <div>
            <h3 className="font-poppins font-bold text-xl text-white mb-2">📊 What are your marks/grades?</h3>
            <p className="text-sm text-white/50 mb-6">This helps us match you with the right universities.</p>
            <div className="text-center">
              <div className="font-poppins font-bold text-6xl gradient-text mb-4">{profile.marks}%</div>
              <input
                type="range"
                min="0"
                max="100"
                value={profile.marks}
                onChange={(e) => setProfile(prev => ({ ...prev, marks: parseInt(e.target.value) }))}
                className="w-full h-2 rounded-full appearance-none cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #C9A961 ${profile.marks}%, rgba(255,255,255,0.1) ${profile.marks}%)`,
                }}
              />
              <div className="flex justify-between text-xs text-white/30 mt-2">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div>
            <h3 className="font-poppins font-bold text-xl text-white mb-2">💡 What career fields interest you?</h3>
            <p className="text-sm text-white/50 mb-6">Select all that apply.</p>
            <div className="grid grid-cols-2 gap-3">
              {careerFields.map(field => (
                <button
                  key={field}
                  onClick={() => toggleArrayItem('interests', field)}
                  className={`p-4 rounded-xl border-2 text-left text-sm transition-all duration-300 ${
                    profile.interests.includes(field)
                      ? 'border-[#8FA28A] bg-[#8FA28A]/10 text-[#8FA28A]'
                      : 'border-white/10 bg-white/[0.02] text-white/60 hover:border-white/20'
                  }`}
                >
                  <span className="mr-2">{profile.interests.includes(field) ? '✓' : '○'}</span>
                  {field}
                </button>
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div>
            <h3 className="font-poppins font-bold text-xl text-white mb-2">💪 What are your strengths?</h3>
            <p className="text-sm text-white/50 mb-6">Select all that apply.</p>
            <div className="grid grid-cols-2 gap-3">
              {strengths.map(strength => (
                <button
                  key={strength}
                  onClick={() => toggleArrayItem('strengths', strength)}
                  className={`p-4 rounded-xl border-2 text-left text-sm transition-all duration-300 ${
                    profile.strengths.includes(strength)
                      ? 'border-[#B5C4B1] bg-[#B5C4B1]/10 text-[#B5C4B1]'
                      : 'border-white/10 bg-white/[0.02] text-white/60 hover:border-white/20'
                  }`}
                >
                  <span className="mr-2">{profile.strengths.includes(strength) ? '✓' : '○'}</span>
                  {strength}
                </button>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen">
      <div className="animated-gradient-bg" />

      {/* Simple header */}
      <div className="bg-[#1A1A2E]/95 backdrop-blur-xl border-b border-[#C9A961]/10">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#8FA28A] to-[#6B7D66] flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-white">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="currentColor"/>
            </svg>
          </div>
          <span className="font-poppins font-bold text-white">
            Raah-e-Mustaqbil <span className="text-[#C9A961]">AI</span>
          </span>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="glass-card p-8 sm:p-10">
          <ProgressBar />

          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#C9A961]/10 border border-[#C9A961]/20 mb-4">
              <span className="text-lg">🎓</span>
              <span className="text-xs font-semibold text-[#C9A961]">Let's Get to Know You</span>
            </div>
            <p className="text-sm text-white/50">We'll ask a few questions to personalize your guidance</p>
          </div>

          {renderStep()}

          <div className="flex gap-4 mt-8 pt-6 border-t border-white/5">
            {step > 1 && (
              <button
                onClick={handleBack}
                className="flex-1 py-3 rounded-xl text-sm font-semibold text-white/70 border border-white/10 hover:bg-white/5 transition-all duration-300"
              >
                ← Back
              </button>
            )}
            <button
              onClick={handleNext}
              disabled={!canProceed() || loading}
              className="flex-1 py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-[#8FA28A] to-[#6B7D66] text-white hover:shadow-[0_0_20px_rgba(143,162,138,0.3)] transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              {loading ? '⏳ Saving...' : step === totalSteps ? '🚀 Complete Setup' : 'Continue →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;