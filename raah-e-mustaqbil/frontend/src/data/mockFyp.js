/**
 * Demo data for the FYP Guide.
 * Clearly separated from any live API responses. All data is labeled `source: 'demo'`.
 */

export const fypQuestions = {
  majors: ['Computer Science', 'Software Engineering', 'Data Science', 'Electrical Engineering', 'Mechanical Engineering', 'Business & Economics'],
  interests: [
    'Healthcare & medicine', 'Education', 'Agriculture & farming', 'Smart cities & IoT',
    'Fintech & banking', 'Natural language processing', 'Computer vision', 'Robotics & automation',
    'E-commerce & marketplaces', 'Sustainability & climate',
  ],
  technologies: ['Python', 'JavaScript / Web', 'Flutter / Mobile', 'Machine Learning', 'Deep Learning', 'IoT / Embedded', 'Cloud & DevOps', 'Blockchain'],
  difficulties: ['Easy', 'Medium', 'Challenging'],
  durations: ['8 – 12 weeks', '1 semester (4 months)', '2 semesters (8 months)'],
};

export const fypTopics = [
  {
    id: 'urdu-nlp-chatbot',
    title: 'Urdu Understanding AI Assistant',
    major: 'Computer Science',
    difficulty: 'Challenging',
    duration: '2 semesters (8 months)',
    techStack: ['Python', 'Transformers', 'NLP', 'FastAPI'],
    researchPotential: 'High',
    match: 92,
    description:
      'A conversational AI assistant that understands Roman Urdu and English questions about careers and education, built on a fine-tuned transformer model.',
    problemStatement:
      'Most education guidance chatbots only understand English. Pakistani students, especially in smaller cities, often express themselves in Urdu or Roman Urdu — creating a gap in access to guidance.',
    modules: [
      'Question understanding (Roman Urdu + English)',
      'Knowledge base over Pakistani education system',
      'Response generation with guidance structure',
      'Chat history and feedback capture',
    ],
    datasets: ['Roman Urdu dataset (public corpora)', 'Custom FAQ corpus', 'UCI Urdu text datasets'],
    papers: ['BERT for Roman Urdu', 'Low-resource NLP for South Asian languages'],
    roadmap: [
      { title: 'Problem framing', note: 'Scope and dataset collection' },
      { title: 'Dataset building', note: 'Label Roman Urdu questions' },
      { title: 'Model training', note: 'Fine-tune BERT variants' },
      { title: 'Web interface', note: 'Build the counseling UI' },
      { title: 'Evaluation', note: 'Accuracy + student feedback' },
      { title: 'Final project', note: 'Documentation & demo' },
    ],
  },
  {
    id: 'merit-predictor',
    title: 'University Merit Prediction System',
    major: 'Data Science',
    difficulty: 'Medium',
    duration: '1 semester (4 months)',
    techStack: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit'],
    researchPotential: 'High',
    match: 88,
    description:
      'Predicts closing merit for Pakistani universities using historical admission data, helping students choose realistic targets and application strategies.',
    problemStatement:
      'Students apply to universities blindly because closing merit trends are scattered and hard to interpret, leading to wasted applications and missed deadlines.',
    modules: [
      'Historical merit data collection',
      'Feature engineering (field, province, year, program)',
      'Regression & time-series models',
      'Prediction dashboard for students',
    ],
    datasets: ['University merit lists (scraped, labeled demo)', 'HEC program data'],
    papers: ['Time-series forecasting of admission cut-offs', 'Machine learning for education analytics'],
    roadmap: [
      { title: 'Data collection', note: 'Historical merit records' },
      { title: 'Feature engineering', note: 'Encode program & province' },
      { title: 'Model selection', note: 'Compare regressors' },
      { title: 'Dashboard', note: 'Student-facing UI' },
      { title: 'Final project', note: 'Report & demo' },
    ],
  },
  {
    id: 'crop-advisory',
    title: 'Smart Crop Advisory for Farmers',
    major: 'Computer Science',
    difficulty: 'Challenging',
    duration: '2 semesters (8 months)',
    techStack: ['Python', 'TensorFlow', 'IoT Sensors', 'Mobile App'],
    researchPotential: 'High',
    match: 84,
    description:
      'An IoT + machine learning system that advises Pakistani farmers on irrigation and crop health using soil sensors and weather data.',
    problemStatement:
      'Small farmers in Pakistan lack affordable access to precision agriculture, resulting in water waste and reduced yields.',
    modules: [
      'Soil moisture & weather sensing',
      'ML model for irrigation scheduling',
      'Mobile advisory interface',
      'Alert system for anomalies',
    ],
    datasets: ['Public agriculture datasets', 'Weather API data'],
    papers: ['Precision agriculture in developing countries', 'IoT for crop monitoring'],
    roadmap: [
      { title: 'Research', note: 'Agriculture domain study' },
      { title: 'Sensor integration', note: 'Hardware prototype' },
      { title: 'Model', note: 'Irrigation recommendation model' },
      { title: 'App', note: 'Advisory interface' },
      { title: 'Final project', note: 'Field demo & report' },
    ],
  },
  {
    id: 'expense-tracker',
    title: 'Student Finance & Scholarship Tracker',
    major: 'Software Engineering',
    difficulty: 'Easy',
    duration: '8 – 12 weeks',
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Chart.js'],
    researchPotential: 'Low',
    match: 80,
    description:
      'A practical budgeting application designed for Pakistani students that tracks expenses, tuition deadlines and scholarship application status.',
    problemStatement:
      'Students rarely track their finances, missing scholarship deadlines and overspending on limited budgets.',
    modules: [
      'Expense & income tracking',
      'Tuition and scholarship deadline reminders',
      'Visual budget analytics',
      'Multi-device sync',
    ],
    datasets: ['Public scholarship calendars'],
    papers: [],
    roadmap: [
      { title: 'Requirements', note: 'User stories from students' },
      { title: 'Backend', note: 'API + database' },
      { title: 'Frontend', note: 'Dashboard UI' },
      { title: 'Final project', note: 'Demo & docs' },
    ],
  },
  {
    id: 'road-health-ai',
    title: 'Road Pothole Detection for Smart Cities',
    major: 'Electrical Engineering',
    difficulty: 'Challenging',
    duration: '2 semesters (8 months)',
    techStack: ['Python', 'Computer Vision', 'YOLO', 'Edge Device'],
    researchPotential: 'High',
    match: 78,
    description:
      'A computer-vision system mounted on city vehicles that automatically detects and reports road damage, supporting safer roads and better maintenance.',
    problemStatement:
      'Road damage in Pakistani cities is reported slowly and informally, delaying repairs and endangering commuters.',
    modules: [
      'Dataset of road damage images',
      'Object detection model (YOLO)',
      'Edge deployment prototype',
      'Reporting dashboard',
    ],
    datasets: ['Public road damage datasets', 'Self-collected labeled images'],
    papers: ['Pothole detection with YOLO', 'Edge computing for smart cities'],
    roadmap: [
      { title: 'Dataset', note: 'Collect & label images' },
      { title: 'Model', note: 'Train detection model' },
      { title: 'Edge prototype', note: 'Run on low-cost device' },
      { title: 'Final project', note: 'Demo & evaluation' },
    ],
  },
  {
    id: 'marketplace-app',
    title: 'Campus Marketplace for Second-hand Books',
    major: 'Software Engineering',
    difficulty: 'Medium',
    duration: '1 semester (4 months)',
    techStack: ['Flutter', 'Firebase', 'Node.js'],
    researchPotential: 'Medium',
    match: 82,
    description:
      'A mobile marketplace where students buy and sell used books and notes within their own campus, with verified listings and chat.',
    problemStatement:
      'Students spend heavily on new books while used books sit idle across campus; there is no trusted local marketplace.',
    modules: [
      'Verified campus sign-up',
      'Listings with photos & pricing',
      'In-app chat between buyers and sellers',
      'Ratings for trustworthy trading',
    ],
    datasets: [],
    papers: ['Peer-to-peer marketplace design'],
    roadmap: [
      { title: 'Research', note: 'Interview students' },
      { title: 'Design', note: 'Wireframes & flows' },
      { title: 'Build', note: 'Mobile app' },
      { title: 'Final project', note: 'Deploy & demo' },
    ],
  },
];