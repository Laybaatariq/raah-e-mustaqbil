import { studentAPI } from './api';
import { CONFIG } from './config';
import { mockDelay } from './mockClient';

/**
 * Demo student profile used in development mode.
 * Real authenticated profile data replaces this when a backend is connected.
 */
export const demoProfile = {
  id: 'demo-student',
  name: 'Malaika Asif',
  email: 'malaika@example.com',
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
      try {
        const { data } = await studentAPI.getProfile();
        return { ...data, source: 'live' };
      } catch {
        /* fall through to demo */
      }
    }
    await mockDelay(500);
    return { ...demoProfile, source: 'demo' };
  },

  async updateProfile(payload) {
    if (!CONFIG.preferMock) {
      try {
        const { data } = await studentAPI.updateProfile(payload);
        return { ...data, source: 'live' };
      } catch {
        /* fall through */
      }
    }
    await mockDelay(600);
    return { ...demoProfile, ...payload, source: 'demo' };
  },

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