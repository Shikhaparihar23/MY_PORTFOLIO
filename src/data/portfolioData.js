export const profile = {
  name: 'Shikha Parihar',
  initials: 'SP',
  headline:
    'Final-Year Computer Science Engineering Student | Aspiring Software Analyst & Software Developer',
  degree: 'BTech in Computer Science and Engineering (CSE)',
  college: 'Pranveer Singh Institute of Technology, Kanpur',
  university: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
  graduationYear: '2027',
  location: 'Kanpur, India',
  academicScore: '80% till 6th semester',
  email: '2k23.cs2312840@gmail.com',
  githubUrl: 'https://github.com/Shikhaparihar23',
  linkedinUrl: 'https://www.linkedin.com/in/shikha-parihar-23psit/',
  resumePdfPath: '/Shikha_Parihar_Resume.pdf',
  resumeFileName: 'Shikha_Parihar_Resume.pdf',
  careerGoals: [
    'Software Analyst',
    'Software Developer',
    'Python Developer',
    'Entry-Level Software Engineer',
  ],
  roleHighlights: {
    'Software Analyst':
      'Data analysis, SQL & MySQL querying, crime trend pattern modeling, and structured problem solving.',
    'Software Developer':
      'Full-stack fundamentals with Python, C++, JavaScript, OOP, DBMS, and Operating Systems.',
    'Python Developer':
      'Applied Python development across OpenCV, YOLO real-time detection, Streamlit, and scikit-learn models.',
    'Entry-Level Software Engineer':
      'Strong CS core (DSA, OOP, DBMS, OS) paired with Git/GitHub workflow and 80% academic consistency.',
  },
  aboutParagraphs: [
    'I am a final-year BTech Computer Science and Engineering student at Pranveer Singh Institute of Technology, Kanpur (Dr. A.P.J. Abdul Kalam Technical University), graduating in 2027 with an 80% aggregate through my 6th semester.',
    'My academic and project work centers on structured problem-solving in Python and C++, backed by core CS fundamentals including Data Structures & Algorithms, Object-Oriented Programming, DBMS, and Operating Systems.',
    'From real-time computer vision surveillance and historical data prediction pipelines to browser-based voice assistants, I enjoy turning concepts into working software and am actively targeting fresher Software Analyst and Software Developer roles.',
  ],
};

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    group: 'Core & Languages',
    iconKey: 'code',
    items: ['Python', 'C++'],
    featured: true,
  },
  {
    id: 'core',
    title: 'Core Computer Science',
    group: 'Core & Languages',
    iconKey: 'cpu',
    items: ['Data Structures and Algorithms', 'OOP', 'DBMS', 'Operating Systems'],
    featured: true,
  },
  {
    id: 'aiml',
    title: 'AI / ML & Computer Vision',
    group: 'Data & AI/ML',
    iconKey: 'sparkles',
    items: ['Machine Learning', 'OpenCV', 'YOLO', 'Streamlit'],
    featured: false,
  },
  {
    id: 'database',
    title: 'Databases',
    group: 'Data & AI/ML',
    iconKey: 'database',
    items: ['SQL', 'MySQL', 'MongoDB (Basic)'],
    featured: false,
  },
  {
    id: 'web',
    title: 'Web Technologies',
    group: 'Web & Tools',
    iconKey: 'globe',
    items: ['HTML5', 'CSS3', 'JavaScript'],
    featured: false,
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    group: 'Web & Tools',
    iconKey: 'wrench',
    items: ['Git', 'GitHub', 'VS Code'],
    featured: false,
  },
];

// Add your exact GitHub repository URL and live demo URL below when ready.
// Leaving them as null activates a clean, non-broken placeholder notice in the UI.
export const projects = [
  {
    id: 'crime-detection',
    number: '01',
    title: 'AI-Driven Real-Time Crime Detection System',
    status: 'Ongoing',
    category: 'Computer Vision & Deep Learning',
    technologies: ['Python', 'OpenCV', 'YOLO', 'Streamlit'],
    description:
      'Developing an AI-based system to detect suspicious activities from real-time video surveillance using computer vision and deep learning, with alerts for suspicious activities.',
    pipeline: ['Video Feed', 'OpenCV Frames', 'YOLO Inference', 'Streamlit Alerts'],
    highlights: [
      'Real-time video frame ingestion and processing pipeline with OpenCV',
      'YOLO-based object and suspicious activity detection',
      'Interactive Streamlit monitoring interface with alert triggers',
    ],
    repoUrl: null,
    demoUrl: null,
  },
  {
    id: 'crime-prediction',
    number: '02',
    title: 'Crime Prediction and Analysis',
    status: 'Completed',
    category: 'Machine Learning & Data Analysis',
    technologies: ['Python', 'Machine Learning', 'Decision Tree', 'Bagging Regressor'],
    description:
      'Developed a machine learning model to analyze historical crime data, predict crime patterns and identify trends and high-risk areas.',
    pipeline: ['Historical Data', 'Decision Tree', 'Bagging Regressor', 'Risk Insights'],
    highlights: [
      'Historical crime dataset preprocessing and trend exploration',
      'Predictive modeling using Decision Tree and Bagging Regressor',
      'Identification of recurring patterns and high-risk zones',
    ],
    repoUrl: null,
    demoUrl: null,
  },
  {
    id: 'virtual-assistant',
    number: '03',
    title: 'Virtual Assistant',
    status: 'Completed',
    category: 'Interactive Web Application',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    description:
      'Developed a web-based virtual assistant that supports voice and text commands and provides real-time responses.',
    pipeline: ['Voice / Text Input', 'JS Command Parser', 'Real-Time Output'],
    highlights: [
      'Browser-native voice and text command input handling',
      'Real-time response rendering with clean JavaScript logic',
      'Responsive web interface built with HTML and CSS',
    ],
    repoUrl: null,
    demoUrl: null,
  },
];

export const educationList = [
  {
    id: 'btech',
    degree: 'BTech in Computer Science and Engineering (CSE)',
    institution: 'Pranveer Singh Institute of Technology, Kanpur',
    affiliation: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
    period: '2023 – 2027',
    score: '80% till 6th semester',
    current: true,
  },
  {
    id: 'class-12',
    degree: 'Class XII (Senior Secondary)',
    institution: 'B.K.D Aldrich Public',
    affiliation: 'CBSE',
    period: '2022 – 2023',
    score: '70%',
    current: false,
  },
  {
    id: 'class-10',
    degree: 'Class X (Secondary)',
    institution: 'B.K.D Aldrich Public',
    affiliation: 'CBSE',
    period: '2021 – 2022',
    score: '76.5%',
    current: false,
  },
];

export const certifications = [
  {
    id: 'wipro-talentnext-ds',
    title: 'Data Science with Python (TalentNext)',
    issuer: 'Wipro Limited — Digital Skills Readiness Program',
    domain: 'Data Science & Python',
    period: 'Jul – Oct 2026',
    credentialId: 'TNext-SE-2026-DS_261910168',
  },
  {
    id: 'python-udemy',
    title: 'Python Complete Course',
    issuer: 'Udemy',
    domain: 'Programming',
  },
  {
    id: 'aws-cloud',
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'AWS',
    domain: 'Cloud Fundamentals',
  },
  {
    id: 'ieee-aiml',
    title: 'AI & ML Technical Workshop',
    issuer: 'IEEE PSIT Robotics & Automation Society',
    domain: 'Artificial Intelligence & ML',
  },
  {
    id: 'figma-ai',
    title: 'Mastering Figma AI for Modern UI/UX',
    issuer: 'UI/UX Training',
    domain: 'Design & Prototyping',
  },
];

export const navLinks = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Credentials', href: '#education', id: 'education' },
  { label: 'Resume', href: '#resume', id: 'resume' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];
