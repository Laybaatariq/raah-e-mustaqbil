import { degreeOptions, careerGoalOptions, academicSkills, roadmaps, buildFallbackRoadmap } from '../data/mockAcademic';
import { mockDelay } from './mockClient';

export const academicService = {
  async getSetupOptions() {
    await mockDelay(300);
    return { degrees: degreeOptions, goals: careerGoalOptions, skills: academicSkills, source: 'demo' };
  },

  async buildRoadmap({ degree, currentSemester = 1, careerGoal = '', skills = [] }) {
    await mockDelay(1500);
    const custom = roadmaps[degree];
    const semesters = custom
      ? custom.map((s) => ({ ...s }))
      : buildFallbackRoadmap(degree, currentSemester);

    // Annotate with the career goal where provided.
    const plan = {
      degree,
      currentSemester,
      careerGoal,
      skills,
      semesters,
      totalCredits: 132,
      graduationYear: '2029',
      source: 'demo',
    };
    return plan;
  },
};