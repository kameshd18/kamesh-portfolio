import {
  Brain,
  Code2,
  Cloud,
  TrendingUp,
  User,
  FolderGit2,
  BarChart3,
  FileText,
  Code,
  Mail,
} from 'lucide-react';

export const PROFILE = {
  name: 'Kamesh D',
  role: 'AI & ML Engineer • Data Analyst • Full-Stack Developer',
  location: 'Chennai, Tamil Nadu, India',
  email: 'kkamesh814@gmail.com',
  phone: '+91 8270156400',
  github: 'https://github.com/kameshd18',
  linkedin: 'https://www.linkedin.com/in/kamesh-d-445695260',
  summary:
    'Innovative and results-driven AI & ML Engineer with expertise in Data Analytics, Deep Learning, Full-Stack Development, Cloud Computing, and Financial Market Analysis. AWS Certified Cloud Practitioner and NISM-certified in Stock Market & Finance, skilled in Python, SQL, React, and scalable ML pipelines.',
  education: [
    {
      degree: 'B.Tech in Artificial Intelligence & Machine Learning',
      institution: 'Saveetha Engineering College, Chennai, Tamil Nadu',
      period: 'Aug 2022 – May 2026',
      score: 'CGPA: 8.07',
      highlight: true,
    },
    {
      degree: 'Higher Secondary (12th Grade)',
      institution: 'St. Francis de Sales Matric Higher Secondary School, Vaniyambadi',
      period: 'Jun 2021 – Jun 2022',
      score: 'Percentage: 80%',
      highlight: false,
    },
    {
      degree: 'Secondary School (10th Grade)',
      institution: 'St. Francis de Sales Matric Higher Secondary School, Vaniyambadi',
      period: 'Jun 2019 – Jun 2020',
      score: 'Percentage: 77%',
      highlight: false,
    },
  ],
  internships: [
    {
      role: 'Data Analytics Intern',
      company: 'NoviTech R&D Pvt. Ltd.',
      location: 'Coimbatore, Tamil Nadu',
      period: 'Jul 2024 – Aug 2024',
      bullets: [
        'Collected, cleaned, and analyzed datasets using Python, SQL, and Excel.',
        'Developed interactive dashboards and reports to communicate actionable insights.',
        'Automated recurring reporting workflows, reducing reporting time by ~20%.',
      ],
    },
    {
      role: 'Machine Learning Intern',
      company: 'Towards Technology',
      location: 'Jayamkondan, Tamil Nadu',
      period: 'Jul 2024',
      bullets: [
        'Collected and preprocessed datasets for end-to-end ML pipelines.',
        'Trained and deployed classification models achieving 85% accuracy.',
        'Gained hands-on experience in model evaluation and deployment.',
      ],
    },
  ],
  certifications: [
    { title: 'AWS Certified Cloud Practitioner', issuer: 'ICT Academy', badge: 'Cloud' },
    { title: 'Automation Developer Associate (v2023.10)', issuer: 'UiPath', badge: 'RPA' },
    { title: 'PyTorch Ultimate 2024: From Basics to Cutting-Edge', issuer: 'Coursera Academy', badge: 'Deep Learning' },
    { title: 'NISM Investor Certification', issuer: 'NISM', badge: 'Finance' },
    { title: 'Fundamentals of Generative AI', issuer: 'Microsoft Learn', badge: 'GenAI' },
    { title: 'Industry 4.0 & IIoT', issuer: 'NPTEL', badge: 'IoT' },
    { title: 'Dynamic Speaking & Basics of Finance', issuer: 'Coursera / SimpliLearn', badge: 'Soft Skills' },
  ],
  achievements: [
    {
      title: 'Team Leader — IBM Datathon',
      desc: 'Led a team to develop an AI-driven predictive model for diabetes management in healthcare.',
    },
    {
      title: 'UiPath Certified RPA Associate',
      desc: 'Completed UiPath Automation Developer Training and earned official v2023.10 Associate certification.',
    },
    {
      title: 'AWS & NISM Dual Credentials',
      desc: 'Earned AWS Certified Cloud Practitioner and NISM Stock Market & Finance certifications.',
    },
  ],
  resumeSummarySkills: [
    { label: 'Programming Languages', value: 'Python, SQL, Java, TypeScript / JavaScript' },
    { label: 'AI / ML & Frameworks', value: 'TensorFlow, PyTorch, Scikit-Learn, OpenCV, MediaPipe, Django, FastAPI, React, Node.js' },
    { label: 'Databases & Cloud', value: 'PostgreSQL, MySQL, MongoDB, Prisma ORM, AWS, Vercel, Render' },
    { label: 'Tools & Platforms', value: 'UiPath (v2023.10), Git, GitHub, Figma, Canva, VS Code, Excel' },
    { label: 'Finance & Domain', value: 'Fundamental Analysis, Technical Analysis, Equity Research, Market Trend Analysis' },
    { label: 'Soft Skills', value: 'Problem-Solving, Critical Thinking, Communication, Leadership, Teamwork, Adaptability' },
  ],
};

export const PROJECTS = [
  {
    id: 'accessible-ecommerce',
    title: 'Accessible E-Commerce Platform for Visually Impaired',
    tagline: 'Using Voice Commands and AI-Based Navigation',
    wide: true,
    description:
      'The Accessible E-Commerce Platform for Visually Impaired is an AI-driven web application designed to enable visually impaired users to independently browse, search, and purchase products using voice commands. The system replaces traditional visual navigation with intelligent voice-based interaction, improving accessibility, usability, and digital inclusion.\n\nIt integrates speech recognition, Natural Language Processing (NLP), machine learning, and voice-based navigation to overcome accessibility challenges in conventional e-commerce systems. Traditional platforms rely on graphical interfaces, images, icons, and mouse-based navigation, which creates major barriers for visually impaired users. Screen readers provide limited support and often fail to offer smooth navigation, contextual understanding, and secure interaction.\n\nUsers interact through natural spoken commands. Speech recognition converts voice input into text, NLP identifies user intent, and AI-based navigation guides users step-by-step. The system also integrates personalized product recommendations and secure voice biometric authentication with liveness detection, plus text-to-speech audio feedback, so shoppers can search, browse, and check out without a visual interface.',
    resumeBullets: [
      'Built a voice-driven e-commerce platform so visually impaired users can browse, search, and purchase products without a visual interface.',
      'Combined speech recognition, NLP intent detection, AI navigation, personalized recommendations, and voice biometric authentication.',
      'Added text-to-speech feedback on a Django backend, achieving ~96% speech recognition accuracy.',
    ],
    tech: ['Python', 'Django', 'TensorFlow', 'PyTorch', 'NLP', 'Speech Recognition', 'TTS', 'PostgreSQL'],
    metrics: ['~96% Speech Accuracy', 'Voice Biometrics', 'AI Recommendations'],
    accent: '#38bdf8',
    repoPath: 'kameshd18/Accessible-E-Commerce-Platform-for-Visually-Impaired',
    githubUrl: 'https://github.com/kameshd18/Accessible-E-Commerce-Platform-for-Visually-Impaired',
  },
  {
    id: 'tooproductive',
    title: 'TooProductive – All-in-One Productivity Platform',
    tagline: '18+ Integrated Full-Stack Modules with AI Assistance',
    description:
      'Engineered an end-to-end cloud productivity ecosystem uniting task management, focus timers, analytics, note-taking, and AI-powered workflow assistance in a responsive web app.',
    resumeBullets: [
      'Developed a full-stack productivity platform using React, TypeScript, Node.js, Express.js, and Prisma ORM.',
      'Built 18+ integrated productivity modules with authentication, REST APIs, and AI-powered assistance.',
      'Deployed on Vercel and Render backed by a cloud-hosted PostgreSQL database.',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'Express.js', 'Prisma ORM', 'PostgreSQL', 'Vercel', 'Render'],
    metrics: ['18+ Modules', 'Cloud PostgreSQL', 'AI Assistant'],
    accent: '#00f0ff',
    repoPath: 'kameshd18/TooProductive-All-in-one-productivityplatform',
    githubUrl: 'https://github.com/kameshd18/TooProductive-All-in-one-productivityplatform',
  },
  {
    id: 'virtual-mouse',
    title: 'AI-Powered Virtual Mouse Using Hand Gesture Recognition',
    tagline: 'Sub-100ms Touchless Computer Vision Interface',
    description:
      'Designed a real-time computer vision system translating 21-point hand landmarks into smooth cursor movement, multi-mode clicking, and gesture scrolling without physical hardware.',
    resumeBullets: [
      'Developed a real-time hand gesture recognition system for hands-free cursor control using Python, OpenCV, MediaPipe, and PyAutoGUI.',
      'Implemented gesture-based clicking and scrolling with sub-100ms (<0.1s) latency.',
      'Achieved 90–95% recognition accuracy across varied lighting and background conditions.',
    ],
    tech: ['Python', 'OpenCV', 'MediaPipe', 'PyAutoGUI', 'NumPy'],
    metrics: ['< 0.1s Latency', '90–95% Accuracy', 'Real-Time CV'],
    accent: '#8b5cf6',
    repoPath: 'kameshd18/AI-Powered-Virtual-Mouse-Using-Hand-Gesture-Recognition',
    githubUrl: 'https://github.com/kameshd18/AI-Powered-Virtual-Mouse-Using-Hand-Gesture-Recognition',
  },
  {
    id: 'fetal-health',
    title: 'Optimizing Fetal Health Prediction Using CNN with Dropout',
    tagline: 'Clinical Deep Learning Diagnostics & MERN Portal',
    description:
      'Built a regularized Convolutional Neural Network to classify fetal health into Normal, Suspect, or Pathological states, deployed via FastAPI with a MERN portal for clinicians.',
    resumeBullets: [
      'Built a dropout-regularized CNN classifier to categorize fetal health into Normal, Suspect, and Pathological states.',
      'Exposed low-latency model inference via FastAPI integrated with a MERN clinical portal.',
    ],
    tech: ['Python', 'TensorFlow', 'CNN', 'FastAPI', 'MongoDB', 'Express', 'React', 'Node.js'],
    metrics: ['3-Class CNN', 'FastAPI Inference', 'MERN Portal'],
    accent: '#10b981',
    repoPath: 'kameshd18/Optimizing-Fetal-Health-Prediction-Using-CNN-with-Dropout',
    githubUrl: 'https://github.com/kameshd18/Optimizing-Fetal-Health-Prediction-Using-CNN-with-Dropout',
  },
  {
    id: 'diabetes-prediction',
    title: 'Diabetes Health Prediction and Analysis',
    tagline: 'End-to-End Clinical ML Pipeline & Comparative Evaluation',
    description:
      'Built an end-to-end machine learning pipeline for diabetes diagnosis covering data preprocessing, exploratory data analysis (EDA), feature engineering, and evaluation across Logistic Regression, Random Forest, and XGBoost classifiers.',
    resumeBullets: [
      'Developed a diabetes prediction pipeline with data preprocessing, EDA, feature engineering, and automated evaluation reports.',
      'Benchmarked Logistic Regression, Random Forest (91.22% accuracy), and XGBoost (91.76% accuracy, 98.41% ROC AUC).',
    ],
    tech: ['Python', 'Scikit-Learn', 'XGBoost', 'Random Forest', 'Logistic Regression', 'Pandas', 'EDA'],
    metrics: ['91.76% XGBoost Acc', '98.41% ROC AUC', '3 ML Models'],
    accent: '#f59e0b',
    repoPath: 'kameshd18/Diabetes_Health_Prediction_and_Analysis_',
    githubUrl: 'https://github.com/kameshd18/Diabetes_Health_Prediction_and_Analysis_',
  },
];

export const SKILL_CATEGORIES = [
  {
    title: 'AI, Machine Learning & Deep Learning',
    icon: Brain,
    color: '#00f0ff',
    skills: [
      { name: 'Machine Learning & Predictive Analytics', level: 92 },
      { name: 'Deep Learning (TensorFlow / PyTorch)', level: 88 },
      { name: 'Computer Vision (OpenCV / MediaPipe)', level: 90 },
      { name: 'Generative AI & LLM Workflows', level: 85 },
    ],
  },
  {
    title: 'Programming & Databases',
    icon: Code2,
    color: '#8b5cf6',
    skills: [
      { name: 'Python (NumPy, Pandas, Scikit-Learn)', level: 94 },
      { name: 'SQL & Relational Databases (MySQL / PostgreSQL)', level: 89 },
      { name: 'React, TypeScript & Node.js (MERN)', level: 85 },
      { name: 'Java (Core & OOP)', level: 78 },
    ],
  },
  {
    title: 'Cloud, RPA & Developer Tools',
    icon: Cloud,
    color: '#10b981',
    skills: [
      { name: 'AWS Cloud Practitioner (Certified)', level: 88 },
      { name: 'UiPath Automation Developer (v2023.10)', level: 86 },
      { name: 'Git, GitHub, Linux & FastAPI', level: 90 },
      { name: 'Figma & UI/UX Prototyping', level: 82 },
    ],
  },
  {
    title: 'Finance, Data Analytics & Soft Skills',
    icon: TrendingUp,
    color: '#f59e0b',
    skills: [
      { name: 'Data Analytics & Dashboards (Excel / SQL)', level: 91 },
      { name: 'Fundamental & Technical Equity Research (NISM)', level: 87 },
      { name: 'Problem-Solving & Critical Thinking', level: 95 },
      { name: 'Leadership, Teamwork & Communication', level: 92 },
    ],
  },
];

export const CODING_PROFILES = [
  {
    platform: 'GitHub',
    handle: '@kameshd18',
    url: 'https://github.com/kameshd18',
    badge: 'Open Source & Projects',
    stat: 'AI, MERN & Computer Vision Repositories',
    description: 'Source code for the accessible voice e-commerce platform, TooProductive, AI Virtual Mouse, Fetal Health CNN, and ML pipelines.',
    color: '#00f0ff',
    icon: 'GH',
  },
  {
    platform: 'LeetCode',
    handle: 'u/kameshd18',
    url: 'https://leetcode.com/u/kameshd18/',
    badge: 'Algorithms & SQL',
    stat: 'Python & Database Problem Solving',
    description: 'Focused on data structures, dynamic programming, and optimized SQL query challenges.',
    color: '#f59e0b',
    icon: 'LC',
  },
  {
    platform: 'SkillRack',
    handle: 'Kamesh D (AIML)',
    url: 'https://www.skillrack.com/',
    badge: 'Competitive Coding',
    stat: 'Consistent Algorithmic Practice',
    description: 'Structured problem-solving across Python, Java, and core algorithmic tracks.',
    color: '#10b981',
    icon: 'SR',
  },
  {
    platform: 'LinkedIn',
    handle: 'in/kamesh-d-445695260',
    url: 'https://www.linkedin.com/in/kamesh-d-445695260',
    badge: 'Professional Network',
    stat: 'Certifications & Experience Updates',
    description: 'Connect for AI/ML engineering roles, data analytics opportunities, and collaborations.',
    color: '#38bdf8',
    icon: 'IN',
  },
];

export const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    handle: 'in/kamesh-d-445695260',
    url: 'https://www.linkedin.com/in/kamesh-d-445695260',
    color: '#0a66c2',
    type: 'linkedin',
  },
  {
    name: 'GitHub',
    handle: '@kameshd18',
    url: 'https://github.com/kameshd18',
    color: '#00f0ff',
    type: 'github',
  },
];

export const PAGES = [
  { id: 'overview', label: 'Overview', icon: User, orbA: '#00f0ff', orbB: '#7c3aed' },
  { id: 'projects', label: 'Projects', icon: FolderGit2, orbA: '#8b5cf6', orbB: '#00f0ff' },
  { id: 'skills', label: 'Skills', icon: BarChart3, orbA: '#10b981', orbB: '#3b82f6' },
  { id: 'resume', label: 'Resume', icon: FileText, orbA: '#38bdf8', orbB: '#6366f1' },
  { id: 'profiles', label: 'Profiles', icon: Code, orbA: '#f59e0b', orbB: '#ec4899' },
  { id: 'contact', label: 'Contact', icon: Mail, orbA: '#00f0ff', orbB: '#10b981' },
];

export const PAGE_TRANSITIONS = {
  overview: {
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, y: -18, transition: { duration: 0.3 } },
  },
  projects: {
    initial: { opacity: 0, x: 32 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, x: -32, transition: { duration: 0.3 } },
  },
  skills: {
    initial: { opacity: 0, scale: 0.97 },
    animate: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, scale: 0.97, transition: { duration: 0.3 } },
  },
  resume: {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, y: -24, transition: { duration: 0.3 } },
  },
  profiles: {
    initial: { opacity: 0, x: -32 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, x: 32, transition: { duration: 0.3 } },
  },
  contact: {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
    exit: { opacity: 0, y: -24, transition: { duration: 0.3 } },
  },
};
