/**
 * Demo data for Career Discovery.
 * Clearly separated from any live API responses. All data is labeled `source: 'demo'`.
 */

export const careerQuestions = [
  {
    id: 'subjects',
    title: 'What subjects do you enjoy?',
    subtitle: 'Pick the ones you genuinely look forward to studying.',
    type: 'multi',
    options: [
      'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Computer Science',
      'Economics', 'Business Studies', 'English', 'Arts & Design', 'Psychology',
    ],
  },
  {
    id: 'results',
    title: 'What are your academic results?',
    subtitle: 'An honest estimate helps us match you realistically.',
    type: 'single',
    options: ['Excellent (85%+)', 'Very Good (75% – 85%)', 'Good (65% – 75%)', 'Average (55% – 65%)', 'Working to improve'],
  },
  {
    id: 'work',
    title: 'What type of work interests you?',
    subtitle: 'Think about the kind of daily work you would enjoy doing.',
    type: 'single',
    options: [
      'Building and creating things',
      'Helping people directly',
      'Working with data and numbers',
      'Leading and managing teams',
      'Designing and being creative',
      'Teaching and explaining ideas',
    ],
  },
  {
    id: 'outside',
    title: 'What do you enjoy outside academics?',
    subtitle: 'Your hobbies reveal a lot about how you think and work.',
    type: 'multi',
    options: ['Coding & technology', 'Reading & writing', 'Sports', 'Art & design', 'Public speaking', 'Volunteering', 'Gaming', 'Music'],
  },
  {
    id: 'future',
    title: 'What kind of future do you imagine for yourself?',
    subtitle: 'There is no wrong answer — this shapes your roadmap.',
    type: 'single',
    options: [
      'Working abroad with global opportunities',
      'A strong career within Pakistan',
      'Building my own business or startup',
      'Research and academia',
      'Government service and public sector',
      'A stable career with clear growth',
    ],
  },
];

export function basePathway(uniNote) {
  return [
    { title: 'Matric', note: 'Strong grades in core subjects' },
    { title: 'Intermediate', note: uniNote },
    { title: 'University', note: 'Relevant bachelor\u2019s degree' },
    { title: 'Skills', note: 'Practical, in-demand skills' },
    { title: 'Internship', note: 'Real-world experience' },
    { title: 'Career', note: 'Entry into the field' },
  ];
}

export const careers = [
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    field: 'Technology',
    match: 94,
    short: 'Design and build the software that powers modern life.',
    description:
      'Software engineers design, develop and maintain applications and systems. In Pakistan the demand for software engineers is consistently high, with strong export-driven growth in the IT sector.',
    academic:
      'Your comfort with Mathematics and Computer Science maps directly onto programming fundamentals, algorithms and logic.',
    interest:
      'Building things, solving puzzles and creating tools that people use every day fits the day-to-day work of a software engineer.',
    skill:
      'Problem solving, logical thinking and attention to detail are the core skills that you already show signs of.',
    skills: ['Programming (Python / JavaScript)', 'Problem solving', 'Data structures & algorithms', 'Version control (Git)', 'Software design'],
    subjects: ['Mathematics', 'Computer Science', 'Physics'],
    pathway: basePathway('ICS or FSc Pre-Engineering'),
    universities: ['NUST', 'FAST-NUCES', 'LUMS', 'COMSATS', 'UET Lahore'],
    demand: 'High',
    salaryRange: 'PKR 80,000 – 350,000 / month',
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    field: 'Technology & Analytics',
    match: 88,
    short: 'Turn raw data into decisions that shape products, policy and businesses.',
    description:
      'Data scientists analyse large amounts of information to find patterns and guide decisions. The field is growing quickly across fintech, telecom and e-commerce companies in Pakistan.',
    academic:
      'Strong results in Mathematics and an analytical streak are the backbone of statistics, probability and machine learning.',
    interest:
      'Working with numbers and digging for answers in data suits your interest in analysis and pattern finding.',
    skill:
      'Curiosity, patience with detail and a structured way of thinking are exactly what data work rewards.',
    skills: ['Statistics & probability', 'Python & SQL', 'Machine learning fundamentals', 'Data visualization', 'Communication of insights'],
    subjects: ['Mathematics', 'Computer Science', 'Economics'],
    pathway: basePathway('FSc Pre-Engineering or ICS'),
    universities: ['FAST-NUCES', 'NUST', 'LUMS', 'Habib University', 'COMSATS'],
    demand: 'High',
    salaryRange: 'PKR 90,000 – 400,000 / month',
  },
  {
    id: 'ai-engineer',
    title: 'AI Engineer',
    field: 'Technology',
    match: 84,
    short: 'Build intelligent systems that learn, reason and assist.',
    description:
      'AI engineers apply machine learning and deep learning to build intelligent products. This is one of the fastest-growing specialisations for graduates from top Pakistani CS programs.',
    academic:
      'Your mathematical foundation and interest in Computer Science align with the mathematics-heavy nature of machine learning.',
    interest:
      'Building intelligent tools and exploring how machines can learn mirrors your interest in technology and creation.',
    skill:
      'A mix of programming discipline and creative experimentation is exactly what AI work needs.',
    skills: ['Python', 'Machine learning frameworks', 'Mathematics (linear algebra)', 'Model evaluation', 'Software engineering'],
    subjects: ['Mathematics', 'Computer Science', 'Physics'],
    pathway: basePathway('ICS or FSc Pre-Engineering'),
    universities: ['NUST', 'LUMS', 'FAST-NUCES', 'ITU Lahore', 'UET Lahore'],
    demand: 'High',
    salaryRange: 'PKR 120,000 – 450,000 / month',
  },
  {
    id: 'ux-designer',
    title: 'UI / UX Designer',
    field: 'Design & Technology',
    match: 76,
    short: 'Shape how people experience digital products.',
    description:
      'UI/UX designers make digital products usable, accessible and enjoyable. With a growing software and startup scene, design roles are increasingly valued across Pakistan.',
    academic:
      'Creativity combined with a structured approach to design benefits from your interest in arts alongside technology.',
    interest:
      'Designing, creative thinking and understanding how people behave fit naturally into user experience work.',
    skill:
      'Empathy, visual taste and clear communication are the foundation of good design work.',
    skills: ['User research', 'Wireframing & prototyping', 'Visual design (Figma)', 'Usability testing', 'Interaction design'],
    subjects: ['Computer Science', 'Arts & Design', 'English'],
    pathway: basePathway('ICS or FSc Pre-Engineering'),
    universities: ['NUST', 'LUMS', 'Habib University', 'COMSATS', 'LCWU'],
    demand: 'Medium',
    salaryRange: 'PKR 60,000 – 250,000 / month',
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    field: 'Business & Analytics',
    match: 79,
    short: 'Help organisations make smarter, evidence-based decisions.',
    description:
      'Data analysts collect, clean and interpret data to help businesses understand performance and customers. It is an accessible and high-demand entry point into analytics.',
    academic:
      'Your strength in Mathematics and Business Studies supports the quantitative and reporting side of analysis.',
    interest:
      'Working with numbers and communicating findings matches your interest in data and analysis.',
    skill:
      'Attention to detail, structured thinking and clear reporting come naturally to you.',
    skills: ['Excel / Google Sheets', 'SQL', 'Dashboarding (Power BI / Tableau)', 'Statistics', 'Business communication'],
    subjects: ['Economics', 'Business Studies', 'Mathematics'],
    pathway: basePathway('FSc Pre-Engineering, ICom or ICS'),
    universities: ['LUMS', 'IBA Karachi', 'NUST', 'FAST-NUCES', 'COMSATS'],
    demand: 'High',
    salaryRange: 'PKR 70,000 – 250,000 / month',
  },
  {
    id: 'chartered-accountant',
    title: 'Chartered Accountant',
    field: 'Finance & Business',
    match: 77,
    short: 'Manage the numbers that keep businesses healthy and compliant.',
    description:
      'Chartered Accountants (CAs) handle auditing, taxation and financial strategy. The profession is well-regarded in Pakistan with a structured qualification path through ICAP.',
    academic:
      'Your results in Business Studies and Mathematics provide a strong base for accounting and finance.',
    interest:
      'Working with numbers, accuracy and a structured professional path align with your goals.',
    skill:
      'Discipline, numerical accuracy and integrity are the qualities that define a strong CA.',
    skills: ['Accounting principles', 'Auditing', 'Taxation', 'Financial analysis', 'Ethics & compliance'],
    subjects: ['Business Studies', 'Economics', 'Mathematics'],
    pathway: basePathway('ICom or FSc Pre-Engineering'),
    universities: ['ICAP (CA Foundation)', 'IBA Karachi', 'LUMS', 'FAST-NUCES', 'UET Lahore'],
    demand: 'Medium',
    salaryRange: 'PKR 80,000 – 400,000 / month',
  },
  {
    id: 'doctor',
    title: 'Doctor (MBBS)',
    field: 'Healthcare',
    match: 81,
    short: 'Care for patients and advance the practice of medicine.',
    description:
      'Doctors diagnose and treat illness while providing compassionate care. Medicine remains among the most respected and competitive careers for Pakistani students.',
    academic:
      'Your strong results in Biology and Chemistry are the essential foundation for medical studies.',
    interest:
      'Helping people directly and being of service fit your interest in meaningful, people-centred work.',
    skill:
      'Empathy, calm decision making and a strong work ethic are essential in medicine.',
    skills: ['Biology & anatomy', 'Clinical reasoning', 'Patient communication', 'Diagnostic skills', 'Ethical practice'],
    subjects: ['Biology', 'Chemistry', 'Physics'],
    pathway: basePathway('FSc Pre-Medical'),
    universities: ['KEMU Lahore', 'Aga Khan University', 'Dow University', 'Jinnah Sindh Medical', 'CMH Lahore'],
    demand: 'High',
    salaryRange: 'Varies by sector and experience',
  },
  {
    id: 'mechatronics-engineer',
    title: 'Mechatronics Engineer',
    field: 'Engineering',
    match: 72,
    short: 'Combine mechanical, electronic and software systems.',
    description:
      'Mechatronics engineers design smart machines and automated systems — a field where robotics, manufacturing and software converge.',
    academic:
      'Your strength across Physics and Mathematics is central to mechanical and electronic engineering.',
    interest:
      'Building physical systems and understanding how machines work matches your interest in creation.',
    skill:
      'Hands-on curiosity and integrated problem solving are the heart of mechatronics.',
    skills: ['Mechanics', 'Electronics', 'Embedded programming (C / Arduino)', 'CAD design', 'Control systems'],
    subjects: ['Physics', 'Mathematics', 'Computer Science'],
    pathway: basePathway('FSc Pre-Engineering'),
    universities: ['NUST', 'UET Lahore', 'GIKI', 'UET Taxila', 'FAST-NUCES'],
    demand: 'Medium',
    salaryRange: 'PKR 70,000 – 250,000 / month',
  },
];
