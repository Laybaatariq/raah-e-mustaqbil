import { studentAPI } from './api';
import { CONFIG } from './config';
import { mockDelay } from './mockClient';

const readSessionUser = () => {
  try {
    return JSON.parse(localStorage.getItem('user') || 'null');
  } catch {
    return null;
  }
};

/** Demo student profile, used only when VITE_USE_MOCK is true. */
export const demoProfile = {
  id: 'demo-student',
  name: 'Demo Student',
  email: 'student@example.com',
  role: 'student',
  educationLevel: 'University',
  currentStudy: 'BS Computer Science',
  semester: 3,
  cgpa: 3.5,
  aggregate: 78.5,
  matricMarks: 1058,
  interMarks: 980,
  city: 'Lahore',
  preferredCities: ['Lahore', 'Islamabad'],
  subjects: ['Computer Science', 'Mathematics'],
  interests: ['Coding & technology', 'Reading & writing'],
  careerGoals: ['Software Engineer'],
  skills: ['Python', 'JavaScript', 'SQL', 'Problem Solving'],
  budget: 'mid',
  entryTest: 'NAT (NTS)',
  profileCompletion: 85,
};

export const studentService = {
  async getProfile() {
    if (!CONFIG.preferMock) {
      // Live: errors are thrown, never replaced by demo data.
      const { data } = await studentAPI.getProfile();
      return { ...data, source: 'live' };
    }
    await mockDelay(500);
    const sessionUser = readSessionUser();
    return {
      ...demoProfile,
      name: sessionUser?.name || demoProfile.name,
      email: sessionUser?.email || demoProfile.email,
      source: 'demo',
    };
  },

  async updateProfile(payload) {
    if (!CONFIG.preferMock) {
      const { data } = await studentAPI.updateProfile(payload);
      return { ...data, source: 'live' };
    }
    await mockDelay(600);
    return { ...demoProfile, ...payload, source: 'demo' };
  },

  // Journey progress has no backend route yet, so it stays demo data in both modes.
  async getJourneyProgress() {
    await mockDelay(700);
    return {
      sections: [
        { id: 'career', title: 'Career Exploration', progress: 70, completedTasks: 4, nextAction: 'Review your career report and save your top match.' },
        { id: 'university', title: 'University Research', progress: 45, completedTasks: 3, nextAction: 'Complete the university questionnaire to see your matches.' },
        { id: 'academic', title: 'Academic Planning', progress: 60, completedTasks: 5, nextAction: 'Generate your semester roadmap.' },
        { id: 'fyp', title: 'FYP Preparation', progress: 30, completedTasks: 2, nextAction: 'Run the FYP guide to shortlist project ideas.' },
        { id: 'jobs', title: 'Job Readiness', progress: 20, completedTasks: 1, nextAction: 'Explore matching jobs and check your match analysis.' },
      ],
      overall: 45,
      source: 'demo',
    };
  },
};