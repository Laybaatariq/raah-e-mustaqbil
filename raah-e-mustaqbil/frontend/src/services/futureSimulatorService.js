import { CONFIG } from './config';
import { studentAPI } from './api';
import { mockDelay } from './mockClient';

// Demo-mode option cards only. Live options and journeys come from the backend.
const DEMO_OPTIONS = [
  {
    careerId: 'software-engineer',
    title: 'Software Engineering',
    match: 94,
    why: 'Your analytical strengths and interest in programming provide a strong foundation.',
  },
  {
    careerId: 'ai-engineer',
    title: 'AI Engineering & Machine Learning',
    match: 89,
    why: 'Strong mathematical aptitude and problem-solving skills match current demand for ML.',
  },
  {
    careerId: 'data-scientist',
    title: 'Data Science & Analytics',
    match: 86,
    why: 'Combines computational thinking with business statistics for decision intelligence.',
  },
];

export const futureSimulatorService = {
  async getOptions() {
    if (!CONFIG.preferMock) {
      const { data } = await studentAPI.getFutureSimulator();
      return data;
    }
    await mockDelay(300);
    return { options: DEMO_OPTIONS, answersSaved: true, source: 'demo' };
  },

  async getDetail(careerId) {
    if (!CONFIG.preferMock) {
      const { data } = await studentAPI.getFutureSimulator(careerId);
      return data;
    }
    return null;
  },
};