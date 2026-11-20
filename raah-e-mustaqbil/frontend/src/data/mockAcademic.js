/**
 * Demo data for the Academic Planner.
 * Clearly separated from any live API responses. All data is labeled `source: 'demo'`.
 */

export const degreeOptions = [
  'BS Computer Science',
  'BS Software Engineering',
  'BS Data Science',
  'BS Electrical Engineering',
  'BBA (Business Administration)',
  'BS Economics',
];

export const careerGoalOptions = [
  'Software Engineer', 'Data Scientist', 'AI Engineer', 'UI/UX Designer',
  'Data Analyst', 'Business Analyst', 'Network Engineer', 'Entrepreneur',
  'Researcher / Lecturer', 'Product Manager',
];

export const academicSkills = [
  'Python', 'JavaScript', 'C / C++', 'SQL', 'Data Structures', 'Algorithms',
  'Machine Learning', 'React', 'Node.js', 'Communication', 'Teamwork', 'Problem Solving',
];

const makeSemester = (number, title, tagline, courses, skills, projects, certifications, careerRelevance, progress, status) => ({
  number,
  title,
  tagline,
  courses,
  skills,
  projects,
  certifications,
  careerRelevance,
  progress,
  status,
});

export const roadmaps = {
  'BS Computer Science': [
    makeSemester(1, 'Semester 1', 'Foundations', ['Programming Fundamentals', 'Calculus & Analytical Geometry', 'English Composition', 'Applied Physics', 'Islamic Studies'],
      ['C / C++ basics', 'Problem decomposition'], ['Console calculator', 'Grade management lab'], [], 'Programming base used in every later semester.', 100, 'done'),
    makeSemester(2, 'Semester 2', 'Programming core', ['Object-Oriented Programming', 'Discrete Mathematics', 'Linear Algebra', 'Communication Skills', 'Pakistan Studies'],
      ['OOP in C++ / Java', 'Mathematical reasoning'], ['Library system (OOP)', 'Mini game project'], [], 'OOP is expected in almost every technical interview.', 100, 'done'),
    makeSemester(3, 'Semester 3', 'Data & systems', ['Data Structures & Algorithms', 'Digital Logic Design', 'Computer Organization', 'Probability & Statistics'],
      ['DSA mastery', 'Complexity analysis'], ['Maze solver', 'Sorting visualizer'], ['HackerRank / LeetCode track'], 'DSA is the core of campus placements.', 40, 'active'),
    makeSemester(4, 'Semester 4', 'Databases & OS', ['Database Systems', 'Operating Systems', 'Theory of Automata', 'Technical Writing'],
      ['SQL design', 'OS concepts'], ['Library DB with full CRUD', 'File manager simulation'], [], 'Database skills open backend and data roles.', 0, 'upcoming'),
    makeSemester(5, 'Semester 5', 'Applications', ['Software Engineering I', 'Computer Networks', 'Artificial Intelligence', 'Web Development'],
      ['React & REST APIs', 'AI fundamentals'], ['E-commerce web app', 'AI search agent'], ['Meta Frontend track'], 'Web + AI combination is the most in-demand stack.', 0, 'upcoming'),
    makeSemester(6, 'Semester 6', 'Advanced AI', ['Machine Learning', 'Software Engineering II', 'Distributed Systems', 'Elective I'],
      ['Scikit-learn pipeline', 'System design basics'], ['ML project on campus data', 'REST microservice'], ['AWS Cloud Practitioner'], 'ML and cloud experience sets you apart.', 0, 'upcoming'),
    makeSemester(7, 'Semester 7', 'Capstone begins', ['Final Year Project I', 'Deep Learning', 'Cloud Computing', 'Professional Practice'],
      ['Deep learning with PyTorch', 'Cloud deployment'], ['FYP part 1', 'Portfolio site'], [], 'FYP is your strongest portfolio item.', 0, 'upcoming'),
    makeSemester(8, 'Semester 8', 'Graduation + career', ['Final Year Project II', 'Electives', 'Career Readiness'],
      ['Interview preparation', 'CV / portfolio polish'], ['FYP part 2 & thesis report', 'Open-source contributions'], ['LeetCode 150 problem plan'], 'Graduate ready for software roles.', 0, 'upcoming'),
  ],
  'BS Software Engineering': [
    makeSemester(1, 'Semester 1', 'Foundations', ['Programming Fundamentals', 'Calculus I', 'English Composition', 'Applied Physics', 'Islamic Studies'],
      ['C / C++ basics', 'Version control'], ['Console calculator', 'Git workshop exercises'], [], 'Foundation for all software courses.', 100, 'done'),
    makeSemester(2, 'Semester 2', 'Engineering core', ['Object-Oriented Programming', 'Discrete Structures', 'Software Engineering Intro', 'Communication Skills'],
      ['OOP & design basics', 'Documentation'], ['Student record system', 'Use-case diagrams'], [], 'Early exposure to software process.', 100, 'done'),
    makeSemester(3, 'Semester 3', 'Design & data', ['Data Structures', 'Database Systems', 'Software Requirements Engineering', 'Probability & Statistics'],
      ['DSA fundamentals', 'ER modeling'], ['Requirements doc for mini app', 'DB-backed CLI app'], [], 'Requirements + data are core SE skills.', 60, 'active'),
    makeSemester(4, 'Semester 4', 'Construction', ['Operating Systems', 'Software Design & Architecture', 'Web Engineering', 'Human Computer Interaction'],
      ['Architecture patterns', 'UI/UX principles'], ['Design doc + prototype', 'Portfolio website'], [], 'Architecture and UX differentiate strong engineers.', 0, 'upcoming'),
    makeSemester(5, 'Semester 5', 'Quality & delivery', ['Software Quality Assurance', 'Software Project Management', 'Web App Development', 'Computer Networks'],
      ['Testing & CI', 'Agile boards'], ['Test suite for web app', 'Agile sprint demo'], ['ISTQB Foundation track'], 'QA and management skills are needed on every team.', 0, 'upcoming'),
    makeSemester(6, 'Semester 6', 'Advanced topics', ['Software Construction & Evolution', 'Mobile Application Development', 'Elective I', 'Professional Practices'],
      ['Android / Flutter basics', 'Refactoring'], ['Mobile app prototype', 'Legacy code refactor'], [], 'Mobile development is a fast-growing market.', 0, 'upcoming'),
    makeSemester(7, 'Semester 7', 'Capstone begins', ['Final Year Project I', 'Cloud & DevOps', 'Software Metrics', 'Elective II'],
      ['CI/CD pipelines', 'Cloud deployment'], ['FYP part 1', 'Deployed CI pipeline'], ['AWS Developer Associate'], 'A shipped FYP with CI/CD is rare and impressive.', 0, 'upcoming'),
    makeSemester(8, 'Semester 8', 'Graduation + career', ['Final Year Project II', 'Software Entrepreneurship', 'Career Readiness'],
      ['Product thinking', 'Interview prep'], ['FYP delivery + report', 'Product pitch deck'], [], 'Graduate as a product-ready engineer.', 0, 'upcoming'),
  ],
};

/** Fallback roadmap for degrees without a custom map. */
export function buildFallbackRoadmap(degree, currentSemester = 1) {
  const courses = [
    ['Core Course I', 'Core Course II', 'Mathematics', 'English', 'Islamic Studies'],
    ['Core Course III', 'Core Course IV', 'Statistics', 'Communication', 'Pakistan Studies'],
    ['Major Elective I', 'Major Core I', 'Research Methods', 'Business Writing', 'Free Elective'],
    ['Major Core II', 'Major Elective II', 'Applied Project I', 'Leadership', 'Free Elective'],
    ['Major Core III', 'Specialization I', 'Applied Project II', 'Professional Ethics', 'Free Elective'],
    ['Specialization II', 'Major Core IV', 'Seminar', 'Internship I', 'Free Elective'],
    ['Final Year Project I', 'Specialization III', 'Internship II', 'Elective', 'Elective'],
    ['Final Year Project II', 'Specialization IV', 'Career Readiness', 'Elective', 'Elective'],
  ];
  return courses.map((sem, i) => {
    const num = i + 1;
    const status = num < currentSemester ? 'done' : num === currentSemester ? 'active' : 'upcoming';
    return makeSemester(num, `Semester ${num}`, status === 'done' ? 'Completed' : status === 'active' ? 'In progress' : 'Upcoming', sem,
      ['Relevant skill building', 'Academic competencies'], ['Course project'], [], `Builds toward your ${degree} goals.`, num < currentSemester ? 100 : num === currentSemester ? 25 : 0, status);
  });
}