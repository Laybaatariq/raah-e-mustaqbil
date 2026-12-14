// Answer options used by the career interview chat and the "Based on your answers" summary.
// The ids below must match the ids accepted by the backend (backend/src/utils/careerCatalog.js).

export const LEVELS = [
  { id: 'matric', label: 'Matric (Grades 9–10)' },
  { id: 'intermediate', label: 'Intermediate (Grades 11–12)' },
  { id: 'undergraduate', label: 'Undergraduate' },
  { id: 'graduate', label: 'Graduate' },
];

export const GROUPS = [
  { id: 'pre-engineering', label: 'Pre-Engineering' },
  { id: 'pre-medical', label: 'Pre-Medical' },
  { id: 'ics', label: 'ICS / Computer Science' },
  { id: 'icom', label: 'I.Com / Commerce' },
  { id: 'arts', label: 'Arts / Humanities' },
  { id: 'other', label: 'Other' },
];

export const MARKS = [
  { id: 'below60', label: 'Below 60%' },
  { id: '60-70', label: '60–70%' },
  { id: '70-80', label: '70–80%' },
  { id: '80-90', label: '80–90%' },
  { id: '90plus', label: '90% or above' },
];

export const SUBJECTS = [
  { id: 'math', label: 'Mathematics' },
  { id: 'physics', label: 'Physics' },
  { id: 'chemistry', label: 'Chemistry' },
  { id: 'biology', label: 'Biology' },
  { id: 'computer', label: 'Computer Science' },
  { id: 'english', label: 'English' },
  { id: 'business', label: 'Business & Economics' },
  { id: 'social', label: 'Humanities & Social Sciences' },
];

export const INTERESTS = [
  { id: 'data', label: 'Data & statistics' },
  { id: 'software', label: 'Software & apps' },
  { id: 'security', label: 'Cybersecurity' },
  { id: 'electronics', label: 'Electronics & power' },
  { id: 'construction', label: 'Building & infrastructure' },
  { id: 'design', label: 'Design & creativity' },
  { id: 'health', label: 'Health & medicine' },
  { id: 'business', label: 'Business & management' },
  { id: 'finance', label: 'Finance & accounting' },
  { id: 'teaching', label: 'Teaching & mentoring' },
  { id: 'research', label: 'Research & science' },
  { id: 'law', label: 'Law & public service' },
  { id: 'media', label: 'Media & communication' },
  { id: 'people', label: 'People & social work' },
  { id: 'agriculture', label: 'Agriculture & food' },
  { id: 'defence', label: 'Defence & aviation' },
  { id: 'machines', label: 'Machines & manufacturing' },
  { id: 'energy', label: 'Energy & environment' },
];

export const WORK_STYLES = [
  { id: 'independent', label: 'On my own, deep focus' },
  { id: 'collaborative', label: 'Closely with people' },
  { id: 'mixed', label: 'A mix of both' },
];

export const ENVIRONMENTS = [
  { id: 'structured', label: 'Structured, clear routines' },
  { id: 'dynamic', label: 'Dynamic, changing problems' },
];

export const GOALS = [
  { id: 'income', label: 'Earning potential' },
  { id: 'stability', label: 'Job stability' },
  { id: 'impact', label: 'Social impact' },
  { id: 'creativity', label: 'Creative freedom' },
  { id: 'international', label: 'Working abroad' },
  { id: 'entrepreneurship', label: 'Starting my own venture' },
];

export const MAX_INTERESTS = 5;
export const MAX_GOALS = 3;
export const MAX_ABOUT = 400;

export const labelOf = (list, id) => list.find((o) => o.id === id)?.label ?? id;