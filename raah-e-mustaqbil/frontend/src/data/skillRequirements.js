// Benchmark skills per career. Keys match the career ids used by the backend.
// Keep this in sync with backend/src/data/skillRequirements.js.
export const skillRequirementMeta = {
  'software-engineer': { title: 'Software Engineer', match: 94 },
  'data-scientist': { title: 'Data Scientist', match: 88 },
  'ai-engineer': { title: 'AI Engineer', match: 89 },
};

export const skillRequirements = {
  'software-engineer': [
    { name: 'Python & Programming Fundamentals', desc: 'Core syntax, object-oriented concepts, and clean coding.', target: 90, why: 'Essential for technical coding assessments and software development foundations.' },
    { name: 'SQL & Database Design', desc: 'Relational schema design, queries, indexes, and transactions.', target: 85, why: 'Required to build robust backends and perform data queries in production.' },
    { name: 'Git & Collaborative Version Control', desc: 'Branching, PR reviews, merge workflows, and team collaboration.', target: 90, why: 'Standard industry requirement across all engineering teams.' },
    { name: 'React & Component Architecture', desc: 'State management, hooks, component lifecycle, and responsive design.', target: 80, why: 'Crucial for modern full-stack web applications and user interfaces.' },
    { name: 'Data Structures & Algorithms', desc: 'Arrays, trees, graphs, asymptotic complexity, and dynamic programming.', target: 85, why: 'Key criteria in software house technical screening interviews in Pakistan.' },
    { name: 'System Design & Architecture', desc: 'Microservices, caching, API gateways, and scalability.', target: 75, why: 'Differentiates entry-level applicants for mid-level growth trajectories.' },
  ],
  'data-scientist': [
    { name: 'Statistics & Probability', desc: 'Distributions, hypothesis testing, and exploratory data analysis.', target: 90, why: 'Foundation for understanding statistical significance and predictive modeling.' },
    { name: 'Python & Pandas', desc: 'Data cleaning, feature engineering, and pipeline automation.', target: 95, why: 'Core daily toolkit for processing real-world data.' },
    { name: 'SQL & Data Warehousing', desc: 'Complex aggregate queries, views, and data pipelines.', target: 85, why: 'Extracting clean data from production databases.' },
    { name: 'Machine Learning Models', desc: 'Regression, tree-based models, clustering, and evaluation metrics.', target: 85, why: 'Required to build and deploy predictive ML solutions.' },
    { name: 'Data Visualization & Storytelling', desc: 'Matplotlib, Seaborn, and presenting insights to non-technical stakeholders.', target: 80, why: 'Crucial for business impact and project presentation.' },
  ],
  'ai-engineer': [
    { name: 'Python Programming', desc: 'Scientific computing, vectorization, and clean scripting.', target: 95, why: 'Foundational language for all AI frameworks.' },
    { name: 'Linear Algebra & Calculus', desc: 'Matrix decompositions, gradient descent, and loss optimization.', target: 85, why: 'Underpins backpropagation and deep learning theory.' },
    { name: 'PyTorch & Deep Learning Frameworks', desc: 'CNNs, Transformers, fine-tuning, and model evaluation.', target: 85, why: 'Industry standard for building state-of-the-art AI applications.' },
    { name: 'LLM Fine-Tuning & Prompt Engineering', desc: 'RAG pipelines, vector databases, and embeddings.', target: 80, why: 'Rapidly growing hiring demand in the Pakistani tech market.' },
    { name: 'MLOps & API Deployment', desc: 'FastAPI, Docker, model monitoring, and latency optimization.', target: 75, why: 'Required to turn experimental models into reliable production services.' },
  ],
};