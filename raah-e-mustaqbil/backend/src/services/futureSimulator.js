import { scoreCareer } from './careerScoring.js';
import { futurePaths } from '../data/futurePaths.js';

export function startingPoint(profile) {
  const study = profile?.currentStudy || 'Current study not set';
  if (profile?.aggregate != null) return { study, marks: `Aggregate: ${profile.aggregate}%` };
  if (profile?.cgpa != null && profile.cgpa !== '') return { study, marks: `CGPA: ${profile.cgpa}` };
  return { study, marks: 'Add your marks in Profile to personalise this path' };
}

export function rankOptions(careerDocs, answers) {
  return careerDocs
    .filter((doc) => futurePaths[doc.careerId])
    .map((doc) => {
      const { score } = scoreCareer({ field: doc.field, match: doc.baseMatch }, answers);
      return {
        careerId: doc.careerId,
        title: futurePaths[doc.careerId].title,
        match: score,
        why: futurePaths[doc.careerId].why,
      };
    })
    .sort((a, b) => b.match - a.match);
}

export function buildDetail(careerDoc, profile, answers) {
  const path = futurePaths[careerDoc.careerId];
  const { score, reasons } = scoreCareer({ field: careerDoc.field, match: careerDoc.baseMatch }, answers);
  const start = startingPoint(profile);

  return {
    careerId: careerDoc.careerId,
    title: path.title,
    match: score,
    why: path.why,
    reasons,
    answersSaved: Boolean(profile?.careerAnswers),
    details: {
      degree: path.degree,
      skills: path.skills,
      projects: path.projects,
      fyp: path.fyp,
      experience: path.experience,
      roles: path.roles,
    },
    milestones: [
      { label: 'Current starting point', title: 'Academic Profile & Foundation', detail: `${start.study} · ${start.marks}` },
      { label: 'Target career', title: careerDoc.title, detail: `Demand: ${careerDoc.data?.demand ?? 'see career details'}` },
      { label: 'Degree program', title: path.degree, detail: path.accreditation },
      { label: 'Core skills', title: 'Skills to build', detail: path.skills.join(', ') },
      { label: 'Projects', title: 'Portfolio projects', detail: path.projects.join(' · ') },
      { label: 'Final year project', title: path.fyp, detail: 'Your FYP topic for this path' },
      { label: 'Experience', title: 'Internship', detail: path.experience },
      { label: 'Career roles', title: 'Roles you can reach', detail: path.roles.join(' → ') },
    ],
    generatedAt: new Date().toISOString(),
    source: 'live',
  };
}