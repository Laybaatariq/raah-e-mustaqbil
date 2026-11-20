import { jobs, jobFilters } from '../data/mockJobs';
import { mockDelay } from './mockClient';

/** Demo match analysis — how well a job fits a given student profile. */
function analyze(job, profile = {}) {
  const profileSkills = (profile.skills || []).map((s) => s.toLowerCase());

  const skillHits = job.skills.filter((s) => profileSkills.some((ps) => s.toLowerCase().includes(ps) || ps.includes(s.toLowerCase())));
  const skillScore = job.skills.length ? Math.round((skillHits.length / job.skills.length) * 100) : 60;

  const educationScore = job.degree === 'Any degree' || !job.degree ? 90 : 78;
  const experienceScore = job.experience === 'Fresh graduate' ? 95 : 70;
  const locationScore = 85;

  const match = Math.round(skillScore * 0.45 + educationScore * 0.2 + experienceScore * 0.2 + locationScore * 0.15);
  const missingSkills = job.skills.filter((s) => !skillHits.includes(s));

  return {
    job,
    match,
    breakdown: [
      { key: 'skills', label: 'Skills', score: skillScore, detail: `${skillHits.length} of ${job.skills.length} matched skills` },
      { key: 'education', label: 'Education', score: educationScore, detail: job.degree === 'Any degree' ? 'Open to all degrees' : `Suitable for ${job.degree}` },
      { key: 'experience', label: 'Experience', score: experienceScore, detail: job.experience },
      { key: 'location', label: 'Location', score: locationScore, detail: job.location },
    ],
    missingSkills,
    recommendedImprovements: [
      ...missingSkills.slice(0, 3).map((s) => `Build a foundation in ${s}`),
      'Strengthen your portfolio with a real-world project',
      'Add quantifiable outcomes to your CV (e.g. metrics, scale)',
    ],
    source: 'demo',
  };
}

export const jobService = {
  async getFilters() {
    await mockDelay(200);
    return { ...jobFilters, source: 'demo' };
  },

  async getJobs(filters = {}) {
    await mockDelay(900);
    let list = [...jobs];
    if (filters.query) {
      const q = filters.query.toLowerCase();
      list = list.filter((j) => j.title.toLowerCase().includes(q) || j.skills.some((s) => s.toLowerCase().includes(q)));
    }
    if (filters.city) list = list.filter((j) => j.location === filters.city);
    if (filters.type) list = list.filter((j) => j.type === filters.type);
    if (filters.experience) list = list.filter((j) => j.experience === filters.experience);
    return { results: list, source: 'demo' };
  },

  async getJobById(id) {
    await mockDelay(300);
    return jobs.find((j) => j.id === id) || null;
  },

  async getMatchAnalysis(jobId, profile) {
    await mockDelay(1200);
    const job = jobs.find((j) => j.id === jobId);
    if (!job) return null;
    return analyze(job, profile);
  },
};