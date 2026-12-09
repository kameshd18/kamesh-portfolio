import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import {
  Sparkles,
  Brain,
  Code2,
  Cloud,
  TrendingUp,
  Award,
  Briefcase,
  GraduationCap,
  Download,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  Copy,
  Check,
  ArrowUpRight,
  User,
  FileText,
  FolderGit2,
  BarChart3,
  Code,
  ShieldCheck,
  Edit3,
  Layers,
  Cpu,
  Upload,
  Rocket,
  FolderArchive
} from 'lucide-react';

// ============================================================================
// DATA: KAMESH D CONSOLIDATED PROFILE
// ============================================================================

const PROFILE = {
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
};

const PROJECTS = [
  {
    id: 'accessible-ecommerce',
    title: 'Accessible E-Commerce Platform for Visually Impaired',
    tagline: 'Using Voice Commands and AI-Based Navigation',
    wide: true,
    description:
      'The Accessible E-Commerce Platform for Visually Impaired is an AI-driven web application designed to enable visually impaired users to independently browse, search, and purchase products using voice commands. The system replaces traditional visual navigation with intelligent voice-based interaction, improving accessibility, usability, and digital inclusion.\n\nIt integrates speech recognition, Natural Language Processing (NLP), machine learning, and voice-based navigation to overcome accessibility challenges in conventional e-commerce systems. Traditional platforms rely on graphical interfaces, images, icons, and mouse-based navigation, which creates major barriers for visually impaired users. Screen readers provide limited support and often fail to offer smooth navigation, contextual understanding, and secure interaction.\n\nUsers interact through natural spoken commands. Speech recognition converts voice input into text, NLP identifies user intent, and AI-based navigation guides users step-by-step. The system also integrates personalized product recommendations and secure voice biometric authentication with liveness detection, plus text-to-speech audio feedback, so shoppers can search, browse, and check out without a visual interface.',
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
    tech: ['React', 'TypeScript', 'Node.js', 'Express.js', 'Prisma ORM', 'PostgreSQL', 'Vercel', 'Render'],
    metrics: ['18+ Modules', 'Cloud PostgreSQL', 'AI Assistant'],
    accent: '#00f0ff',
    repoPath: 'kameshd18/TooProductive',
    githubUrl: 'https://github.com/kameshd18/TooProductive',
  },
  {
    id: 'virtual-mouse',
    title: 'AI-Powered Virtual Mouse Using Hand Gesture Recognition',
    tagline: 'Sub-100ms Touchless Computer Vision Interface',
    description:
      'Designed a real-time computer vision system translating 21-point hand landmarks into smooth cursor movement, multi-mode clicking, and gesture scrolling without physical hardware.',
    tech: ['Python', 'OpenCV', 'MediaPipe', 'PyAutoGUI', 'NumPy'],
    metrics: ['< 0.1s Latency', '90–95% Accuracy', 'Real-Time CV'],
    accent: '#8b5cf6',
    repoPath: 'kameshd18/AI-Virtual-Mouse',
    githubUrl: 'https://github.com/kameshd18/AI-Virtual-Mouse',
  },
  {
    id: 'fetal-health',
    title: 'Optimizing Fetal Health Prediction Using CNN with Dropout',
    tagline: 'Clinical Deep Learning Diagnostics & MERN Portal',
    description:
      'Built a regularized Convolutional Neural Network to classify fetal health into Normal, Suspect, or Pathological states, deployed via FastAPI with a MERN portal for clinicians.',
    tech: ['Python', 'TensorFlow', 'CNN', 'FastAPI', 'MongoDB', 'Express', 'React', 'Node.js'],
    metrics: ['3-Class CNN', 'FastAPI Inference', 'MERN Portal'],
    accent: '#10b981',
    repoPath: 'kameshd18/Fetal-Health-Prediction-CNN',
    githubUrl: 'https://github.com/kameshd18/Fetal-Health-Prediction-CNN',
  },
];

const SKILL_CATEGORIES = [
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

const CODING_PROFILES = [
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
    handle: 'kameshd18',
    url: 'https://leetcode.com/',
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

const SOCIAL_LINKS = [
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

const PAGES = [
  { id: 'overview', label: 'Overview', icon: User, orbA: '#00f0ff', orbB: '#7c3aed' },
  { id: 'projects', label: 'Projects', icon: FolderGit2, orbA: '#8b5cf6', orbB: '#00f0ff' },
  { id: 'skills', label: 'Skills', icon: BarChart3, orbA: '#10b981', orbB: '#3b82f6' },
  { id: 'resume', label: 'Resume', icon: FileText, orbA: '#38bdf8', orbB: '#6366f1' },
  { id: 'profiles', label: 'Profiles', icon: Code, orbA: '#f59e0b', orbB: '#ec4899' },
  { id: 'contact', label: 'Contact', icon: Mail, orbA: '#00f0ff', orbB: '#10b981' },
];

const PAGE_TRANSITIONS = {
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

// ============================================================================
// SUBTLE INTERACTIVE PARTICLE NETWORK CANVAS
// ============================================================================

const ParticleNetworkBackground = ({ accentColor = '#00f0ff' }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const mouse = { x: -9999, y: -9999 };
    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const onMouseLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseleave', onMouseLeave);

    const count = Math.min(48, Math.floor((window.innerWidth * window.innerHeight) / 26000));
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      r: Math.random() * 1.6 + 0.8,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        const dxMouse = p.x - mouse.x;
        const dyMouse = p.y - mouse.y;
        const distMouse = Math.hypot(dxMouse, dyMouse);
        if (distMouse < 130 && distMouse > 0) {
          p.x += (dxMouse / distMouse) * 0.9;
          p.y += (dyMouse / distMouse) * 0.9;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(148, 163, 184, 0.45)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(0, 240, 255, ${(1 - dist / 120) * 0.14})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [accentColor]);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none opacity-75" />;
};

// ============================================================================
// SUBTLE 3D HERO ACCENT (THREE.JS WIREFRAME ICOSAHEDRON)
// ============================================================================

const SubtleHero3D = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 240;
    const height = container.clientHeight || 240;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 4.2;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const outerGeo = new THREE.IcosahedronGeometry(1.35, 1);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    group.add(outerMesh);

    const innerGeo = new THREE.OctahedronGeometry(0.75, 0);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    group.add(innerMesh);

    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      outerMesh.rotation.y += 0.004;
      outerMesh.rotation.x += 0.002;
      innerMesh.rotation.y -= 0.007;
      innerMesh.rotation.z += 0.004;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 240;
      const h = container.clientHeight || 240;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      outerGeo.dispose();
      outerMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className="w-48 h-48 sm:w-56 sm:h-56 mx-auto" />;
};

// ============================================================================
// PAGE 1: COMPLETE PROFILE OVERVIEW
// ============================================================================

const OverviewPage = ({ onNavigate }) => {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-22 pb-24 space-y-6">
      {/* Hero Banner */}
      <div className="rounded-3xl bg-slate-900/75 border border-white/10 backdrop-blur-xl p-6 sm:p-8 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Open to AI / ML, Data Analytics &amp; Full-Stack Opportunities</span>
            </div>

            <div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                {PROFILE.name}
              </h1>
              <p className="text-sm sm:text-base font-semibold text-cyan-300 mt-1.5">
                {PROFILE.role}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
              {PROFILE.summary}
            </p>

            {/* Direct Contact Strip */}
            <div className="flex flex-wrap gap-3 text-xs text-slate-300 pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                {PROFILE.location}
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10 hover:border-cyan-400/40 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-emerald-400" />
                {PROFILE.email}
              </a>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] border border-white/10">
                <Phone className="w-3.5 h-3.5 text-violet-400" />
                {PROFILE.phone}
              </span>
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap gap-3 pt-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate(1)}
                className="px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 shadow-[0_0_24px_rgba(0,240,255,0.3)] flex items-center gap-2 cursor-pointer"
              >
                <FolderGit2 className="w-4 h-4" />
                <span>Explore GitHub Projects</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate(3)}
                className="px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm text-white bg-white/5 hover:bg-white/10 border border-white/15 flex items-center gap-2 cursor-pointer"
              >
                <FileText className="w-4 h-4 text-cyan-400" />
                <span>Resume &amp; Upload PDF</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate(5)}
                className="px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm text-cyan-300 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/30 flex items-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Hire / Contact Me</span>
              </motion.button>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center justify-center">
            <SubtleHero3D />
            <div className="grid grid-cols-3 gap-2 w-full text-center mt-2">
              <div className="p-2.5 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="text-base sm:text-lg font-extrabold text-cyan-400">8.07</div>
                <div className="text-[10px] text-slate-400">B.Tech CGPA</div>
              </div>
              <div className="p-2.5 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="text-base sm:text-lg font-extrabold text-emerald-400">2</div>
                <div className="text-[10px] text-slate-400">Internships</div>
              </div>
              <div className="p-2.5 rounded-2xl bg-white/[0.03] border border-white/10">
                <div className="text-base sm:text-lg font-extrabold text-violet-400">7+</div>
                <div className="text-[10px] text-slate-400">Certifications</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Education & Internships */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Education */}
        <div className="rounded-3xl bg-slate-900/75 border border-white/10 backdrop-blur-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-cyan-400" />
              <span>Education</span>
            </h2>
          </div>
          <div className="space-y-3">
            {PROFILE.education.map((edu) => (
              <div
                key={edu.degree}
                className={`p-4 rounded-2xl border ${
                  edu.highlight
                    ? 'bg-cyan-500/[0.06] border-cyan-400/30'
                    : 'bg-white/[0.03] border-white/10'
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xs sm:text-sm font-bold text-white">{edu.degree}</h3>
                  <span className="text-xs font-bold text-emerald-400">{edu.score}</span>
                </div>
                <p className="text-xs text-slate-300 mt-1">{edu.institution}</p>
                <p className="text-[11px] text-slate-400 mt-0.5">{edu.period}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Internships */}
        <div className="rounded-3xl bg-slate-900/75 border border-white/10 backdrop-blur-xl p-6 space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-violet-400" />
            <span>Internship Experience</span>
          </h2>
          <div className="space-y-3">
            {PROFILE.internships.map((intern) => (
              <div
                key={intern.company}
                className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-white">{intern.role}</h3>
                    <p className="text-xs text-cyan-300 font-medium">
                      {intern.company} • {intern.location}
                    </p>
                  </div>
                  <span className="text-[11px] text-slate-400">{intern.period}</span>
                </div>
                <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
                  {intern.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Certifications & Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-3xl bg-slate-900/75 border border-white/10 backdrop-blur-xl p-6 space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span>Certifications</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {PROFILE.certifications.map((cert) => (
              <div
                key={cert.title}
                className="p-3 rounded-2xl bg-white/[0.03] border border-white/10 flex flex-col justify-between gap-1.5"
              >
                <div className="text-xs font-bold text-white leading-snug">{cert.title}</div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">{cert.issuer}</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-semibold">
                    {cert.badge}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl bg-slate-900/75 border border-white/10 backdrop-blur-xl p-6 space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            <span>Key Achievements</span>
          </h2>
          <div className="space-y-3">
            {PROFILE.achievements.map((ach) => (
              <div
                key={ach.title}
                className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1"
              >
                <div className="text-xs sm:text-sm font-bold text-amber-300">{ach.title}</div>
                <p className="text-xs text-slate-300 leading-relaxed">{ach.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// PAGE 2: PROJECTS SHOWCASE (DIRECT GITHUB REPOSITORY LINKS)
// ============================================================================

const ProjectsPage = () => {
  const [projects, setProjects] = useState(PROJECTS);
  const [editingId, setEditingId] = useState(null);
  const [draftUrl, setDraftUrl] = useState('');

  const startEdit = (e, project) => {
    e.preventDefault();
    e.stopPropagation();
    setEditingId(project.id);
    setDraftUrl(project.githubUrl);
  };

  const saveEdit = (e, id) => {
    e.preventDefault();
    e.stopPropagation();
    if (draftUrl.trim()) {
      setProjects((prev) =>
        prev.map((p) =>
          p.id === id
            ? {
                ...p,
                githubUrl: draftUrl.trim(),
                repoPath: draftUrl.trim().replace(/^https?:\/\/(www\.)?github\.com\//, ''),
              }
            : p
        )
      );
    }
    setEditingId(null);
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-22 pb-24">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs uppercase tracking-widest text-violet-400 font-semibold">
          Featured Engineering Work
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">Projects</h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-2">
          Click any project card to open its dedicated GitHub repository directly.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {projects.map((project, idx) => (
          <motion.a
            key={project.id}
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            whileHover={{ y: -6 }}
            className={`group rounded-3xl bg-slate-900/75 border border-white/10 hover:border-cyan-400/50 backdrop-blur-xl p-6 flex flex-col justify-between transition-all shadow-xl ${project.wide ? 'lg:col-span-3' : ''}`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span
                  className="px-3 py-1 rounded-full text-[11px] font-semibold border"
                  style={{
                    backgroundColor: `${project.accent}18`,
                    borderColor: `${project.accent}45`,
                    color: project.accent,
                  }}
                >
                  {project.repoPath}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={(e) => startEdit(e, project)}
                    title="Customize GitHub Repo URL"
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <span className="p-1.5 rounded-lg bg-white/5 text-slate-300 group-hover:text-cyan-400 transition-colors">
                    <ExternalLink className="w-4 h-4" />
                  </span>
                </div>
              </div>

              {editingId === project.id && (
                <div
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  className="p-2.5 rounded-xl bg-slate-950 border border-cyan-400/40 space-y-2"
                >
                  <input
                    type="url"
                    value={draftUrl}
                    onChange={(e) => setDraftUrl(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-xs text-white focus:outline-none focus:border-cyan-400"
                    placeholder="https://github.com/kameshd18/repo-name"
                  />
                  <div className="flex justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setEditingId(null);
                      }}
                      className="px-2.5 py-1 rounded-lg text-[11px] text-slate-400 hover:text-white"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={(e) => saveEdit(e, project.id)}
                      className="px-2.5 py-1 rounded-lg text-[11px] font-bold bg-cyan-400 text-slate-950"
                    >
                      Save Link
                    </button>
                  </div>
                </div>
              )}

              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs font-medium mt-1" style={{ color: project.accent }}>
                  {project.tagline}
                </p>
              </div>

              <div className="text-xs sm:text-sm text-slate-300 leading-relaxed space-y-3">
                {project.description.split('\n\n').map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {project.metrics.map((m) => (
                  <span
                    key={m}
                    className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-400/25 text-emerald-300 text-[11px] font-semibold"
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 space-y-3">
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 rounded-md bg-white/[0.04] text-slate-300 text-[11px] border border-white/10"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between text-xs font-bold text-cyan-400">
                <span>Open Repository on GitHub</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// PAGE 3: TECHNICAL & DOMAIN SKILLS
// ============================================================================

const SkillsPage = () => {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-22 pb-24">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs uppercase tracking-widest text-emerald-400 font-semibold">
          Core Competencies
        </span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">Technical &amp; Domain Skills</h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-2">
          Proficiency across Artificial Intelligence, Full-Stack Engineering, Cloud Automation, and Financial Analysis.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SKILL_CATEGORIES.map((cat, idx) => {
          const Icon = cat.icon;
          return (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-3xl bg-slate-900/75 border border-white/10 backdrop-blur-xl p-6 space-y-5 shadow-xl"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-11 h-11 rounded-2xl flex items-center justify-center border border-white/15"
                  style={{ backgroundColor: `${cat.color}18`, color: cat.color }}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white">{cat.title}</h3>
              </div>

              <div className="space-y-4">
                {cat.skills.map((skill, sIdx) => (
                  <div key={skill.name} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-slate-200">{skill.name}</span>
                      <span style={{ color: cat.color }}>{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 0.85, delay: 0.15 + sIdx * 0.08, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: cat.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

// ============================================================================
// PAGE 4: DOWNLOADABLE RESUME PAGE (PERSISTENT UPLOAD + HOSTING READY)
// ============================================================================

const RESUME_STORAGE_KEY = 'kamesh_d_custom_resume_v1';

const ResumePage = () => {
  const [downloadState, setDownloadState] = useState('idle');
  const [customPdf, setCustomPdf] = useState(null);
  const [uploadNotice, setUploadNotice] = useState('');
  const [bundleDownloaded, setBundleDownloaded] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(RESUME_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.dataUrl && parsed?.name) {
          setCustomPdf(parsed);
        }
      }
    } catch (err) {
      console.warn('Could not read saved resume from storage:', err);
    }
  }, []);

  const handleAttachCustomPdf = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      const payload = { name: file.name || 'Kamesh D_Resume.pdf', dataUrl };
      setCustomPdf(payload);
      try {
        localStorage.setItem(RESUME_STORAGE_KEY, JSON.stringify(payload));
        setUploadNotice('Saved! Your uploaded PDF is now set as the active downloadable resume.');
      } catch (storageErr) {
        setUploadNotice('Attached for this session (file is too large for browser localStorage).');
      }
      setTimeout(() => setUploadNotice(''), 4000);
    };
    reader.readAsDataURL(file);
  };

  const handleResetCustomPdf = () => {
    setCustomPdf(null);
    setUploadNotice('');
    try {
      localStorage.removeItem(RESUME_STORAGE_KEY);
    } catch (e) {
      // ignore
    }
  };

  const triggerAnchorDownload = (href, filename) => {
    const link = document.createElement('a');
    link.href = href;
    link.setAttribute('download', filename);
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    setTimeout(() => document.body.removeChild(link), 1000);
  };

  const handleDownloadResume = async () => {
    if (downloadState === 'downloading') return;
    setDownloadState('downloading');

    try {
      if (customPdf?.dataUrl) {
        triggerAnchorDownload(customPdf.dataUrl, customPdf.name || 'Kamesh D_Resume.pdf');
        setDownloadState('done');
        setTimeout(() => setDownloadState('idle'), 3000);
        return;
      }

      triggerAnchorDownload('./Kamesh%20D_Resume.pdf', 'Kamesh D_Resume.pdf');
      setDownloadState('done');
      setTimeout(() => setDownloadState('idle'), 3000);
    } catch (err) {
      console.error('PDF download failed:', err);
      setDownloadState('idle');
    }
  };

  const handleDownloadHostingIndexHtml = () => {
    const standaloneHtml = `<!DOCTYPE html>
<html lang="en" class="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Kamesh D — AI & ML Engineer Portfolio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    * { font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif; }
    body { background-color: #05070f; color: #f1f5f9; }
  </style>
</head>
<body class="min-h-screen antialiased selection:bg-cyan-400 selection:text-slate-950">
  <div class="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-8">
    <header class="rounded-3xl bg-slate-900/80 border border-white/10 p-6 sm:p-10 shadow-2xl space-y-4">
      <div class="inline-block px-3.5 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-300 text-xs font-semibold">
        Open to AI / ML, Data Analytics &amp; Full-Stack Roles
      </div>
      <h1 class="text-3xl sm:text-5xl font-extrabold text-white">Kamesh D</h1>
      <p class="text-cyan-300 font-semibold text-sm sm:text-base">AI &amp; ML Engineer • Data Analyst • Full-Stack Developer</p>
      <p class="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-3xl">
        Innovative and results-driven AI &amp; ML Engineer with expertise in Data Analytics, Deep Learning, Full-Stack Development, Cloud Computing, and Financial Market Analysis. AWS Certified Cloud Practitioner and NISM-certified in Stock Market &amp; Finance.
      </p>
      <div class="flex flex-wrap gap-4 text-xs text-slate-300 pt-1">
        <span>Chennai, Tamil Nadu</span>
        <span>•</span>
        <a href="mailto:kkamesh814@gmail.com" class="text-cyan-400 hover:underline">kkamesh814@gmail.com</a>
        <span>•</span>
        <span>+91 8270156400</span>
      </div>
      <div class="flex flex-wrap gap-3 pt-3">
        <a href="./Kamesh%20D_Resume.pdf" download="Kamesh D_Resume.pdf" class="px-6 py-3 rounded-2xl font-bold text-xs sm:text-sm text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 shadow-lg hover:opacity-95 transition">
          Download Resume (PDF)
        </a>
        <a href="https://github.com/kameshd18" target="_blank" rel="noopener noreferrer" class="px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm text-white bg-white/5 border border-white/15 hover:bg-white/10 transition">
          GitHub (@kameshd18)
        </a>
        <a href="https://www.linkedin.com/in/kamesh-d-445695260" target="_blank" rel="noopener noreferrer" class="px-5 py-3 rounded-2xl font-bold text-xs sm:text-sm text-white bg-white/5 border border-white/15 hover:bg-white/10 transition">
          LinkedIn
        </a>
      </div>
    </header>

    <section class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="rounded-3xl bg-slate-900/75 border border-white/10 p-6 space-y-3">
        <h2 class="text-lg font-bold text-cyan-400">Education</h2>
        <div class="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
          <div class="font-bold text-white text-sm">B.Tech in Artificial Intelligence &amp; Machine Learning</div>
          <div class="text-xs text-slate-300">Saveetha Engineering College, Chennai • Aug 2022 – May 2026</div>
          <div class="text-xs font-bold text-emerald-400 mt-1">CGPA: 8.07</div>
        </div>
        <div class="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10">
          <div class="font-bold text-white text-sm">12th Grade (80%) &amp; 10th Grade (77%)</div>
          <div class="text-xs text-slate-300">St. Francis de Sales Matric Higher Secondary School, Vaniyambadi</div>
        </div>
      </div>

      <div class="rounded-3xl bg-slate-900/75 border border-white/10 p-6 space-y-3">
        <h2 class="text-lg font-bold text-violet-400">Internship Experience</h2>
        <div class="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
          <div class="font-bold text-white text-sm">Data Analytics Intern — NoviTech R&amp;D Pvt. Ltd.</div>
          <div class="text-xs text-cyan-300">Coimbatore, Tamil Nadu • Jul 2024 – Aug 2024</div>
          <ul class="list-disc list-inside text-xs text-slate-300 space-y-1">
            <li>Collected, cleaned, and analyzed datasets using Python, SQL, and Excel.</li>
            <li>Developed dashboards and reports to communicate actionable data insights.</li>
            <li>Automated reporting workflows, reducing reporting time by ~20%.</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="rounded-3xl bg-slate-900/75 border border-white/10 p-6 space-y-4">
      <h2 class="text-lg font-bold text-emerald-400">Featured Projects</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <a href="https://github.com/kameshd18/Accessible-E-Commerce-Platform-for-Visually-Impaired" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/50 transition space-y-2">
          <div class="font-bold text-white text-sm">Accessible E-Commerce Platform ↗</div>
          <p class="text-xs text-slate-300">Voice-driven shopping for visually impaired users with speech recognition, NLP intent detection, AI navigation, and voice biometrics.</p>
        </a>
        <a href="https://github.com/kameshd18/TooProductive" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/50 transition space-y-2">
          <div class="font-bold text-white text-sm">TooProductive Platform ↗</div>
          <p class="text-xs text-slate-300">Full-stack productivity platform with 18+ integrated modules, React, TypeScript, Node.js, Prisma &amp; PostgreSQL.</p>
        </a>
        <a href="https://github.com/kameshd18/AI-Virtual-Mouse" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/50 transition space-y-2">
          <div class="font-bold text-white text-sm">AI-Powered Virtual Mouse ↗</div>
          <p class="text-xs text-slate-300">Real-time hand gesture cursor control using Python, OpenCV, MediaPipe &amp; PyAutoGUI (&lt;0.1s latency, 90–95% accuracy).</p>
        </a>
        <a href="https://github.com/kameshd18/Fetal-Health-Prediction-CNN" target="_blank" rel="noopener noreferrer" class="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/50 transition space-y-2">
          <div class="font-bold text-white text-sm">Fetal Health CNN &amp; MERN ↗</div>
          <p class="text-xs text-slate-300">Deep learning CNN classifier deployed via FastAPI with a MERN clinical portal.</p>
        </a>
      </div>
    </section>
  </div>
</body>
</html>`;

    const blob = new Blob([standaloneHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    triggerAnchorDownload(url, 'index.html');
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    setBundleDownloaded(true);
    setTimeout(() => setBundleDownloaded(false), 3500);
  };

  const activeFileName = customPdf ? customPdf.name : 'Kamesh D_Resume.pdf';

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-22 pb-24">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="text-xs uppercase tracking-widest text-cyan-400 font-semibold">Curriculum Vitae &amp; Hosting</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">Resume &amp; Deployment</h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-2">
          Upload your exact PDF resume so visitors can download it anytime, or export your ready-to-host website folder files.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div className="p-6 rounded-3xl bg-slate-900/70 border border-white/10 backdrop-blur-xl space-y-5 shadow-xl">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-slate-950 font-black text-xl shrink-0">
                KD
              </div>
              <div className="min-w-0">
                <h3 className="font-bold text-white text-base sm:text-lg truncate">{activeFileName}</h3>
                <p className="text-xs text-slate-400">
                  {customPdf ? 'Custom Uploaded PDF (Saved in Browser)' : '1-Page A4 PDF • Ready to Download'}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-cyan-500/[0.06] border border-cyan-400/30 space-y-2.5">
              <div className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                <Upload className="w-3.5 h-3.5" />
                <span>1. Upload Your Custom Resume PDF</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Select your local <span className="text-white font-semibold">Kamesh D_Resume.pdf</span> file. It will be stored in your browser so clicking Download below downloads your exact uploaded file.
              </p>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf"
                onChange={handleAttachCustomPdf}
                className="hidden"
              />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex-1 py-2.5 px-3.5 rounded-xl text-xs font-bold text-slate-950 bg-cyan-400 hover:bg-cyan-300 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{customPdf ? 'Replace Uploaded PDF' : 'Upload My Resume PDF'}</span>
                </button>
                {customPdf && (
                  <button
                    type="button"
                    onClick={handleResetCustomPdf}
                    className="py-2.5 px-3 rounded-xl text-xs font-semibold text-rose-300 bg-rose-500/10 border border-rose-400/30 hover:bg-rose-500/20 cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>
              {uploadNotice && (
                <p className="text-[11px] text-emerald-300 font-medium">{uploadNotice}</p>
              )}
            </div>

            <motion.button
              type="button"
              onClick={handleDownloadResume}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="w-full py-4 px-6 rounded-2xl font-bold text-sm sm:text-base text-slate-950 bg-gradient-to-r from-cyan-400 via-sky-400 to-emerald-400 shadow-[0_0_28px_rgba(0,240,255,0.4)] hover:shadow-[0_0_40px_rgba(0,240,255,0.7)] transition-all flex items-center justify-center gap-2.5 cursor-pointer"
            >
              {downloadState === 'done' ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Downloaded {activeFileName}!</span>
                </>
              ) : (
                <>
                  <Download className="w-5 h-5" />
                  <span>Download {activeFileName}</span>
                </>
              )}
            </motion.button>

            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-violet-300">
                <Rocket className="w-4 h-4" />
                <span>Host Your Portfolio Online</span>
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Put <code className="text-cyan-300">index.html</code> and <code className="text-cyan-300">Kamesh D_Resume.pdf</code> inside a folder named <code className="text-emerald-300">kamesh-portfolio/</code> and drag-and-drop it onto <strong>Netlify Drop</strong>, <strong>Vercel</strong>, or <strong>GitHub Pages</strong>.
              </p>
              <button
                type="button"
                onClick={handleDownloadHostingIndexHtml}
                className="w-full py-2.5 px-3.5 rounded-xl text-xs font-semibold text-white bg-violet-500/20 hover:bg-violet-500/30 border border-violet-400/40 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <FolderArchive className="w-3.5 h-3.5 text-violet-300" />
                <span>
                  {bundleDownloaded ? 'Downloaded index.html!' : 'Download Hostable index.html'}
                </span>
              </button>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 rounded-3xl bg-slate-900/85 border border-cyan-400/25 p-6 sm:p-8 shadow-2xl space-y-5"
        >
          {customPdf?.dataUrl ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-cyan-300">
                  Live Preview: {customPdf.name}
                </span>
                <span className="text-[11px] text-emerald-400 font-semibold">● Active Download File</span>
              </div>
              <iframe
                src={customPdf.dataUrl}
                title="Uploaded Resume PDF Preview"
                className="w-full h-[640px] rounded-2xl border border-white/10 bg-slate-950"
              />
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white tracking-tight">Kamesh D</h3>
                  <p className="text-xs text-slate-300 mt-0.5">Chennai, Tamil Nadu • +91 8270156400</p>
                </div>
                <div className="text-left sm:text-right text-xs text-slate-300 space-y-0.5">
                  <div className="text-cyan-400 font-medium">kkamesh814@gmail.com</div>
                  <div>LinkedIn: Kamesh D • GitHub: Kameshd18</div>
                </div>
              </div>

              <div className="space-y-4 text-xs sm:text-[13px]">
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-cyan-400 mb-2">Education</h4>
                  <div className="space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
                      <div>
                        <div className="font-bold text-white">Saveetha Engineering College, Chennai, Tamil Nadu</div>
                        <div className="text-slate-300">B.Tech in Artificial Intelligence &amp; Machine Learning</div>
                      </div>
                      <div className="sm:text-right text-xs shrink-0">
                        <div className="font-bold text-emerald-400">CGPA: 8.07</div>
                        <div className="text-slate-400">Aug 2022 - May 2026</div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
                      <div>
                        <div className="font-semibold text-white">St. Francis de Sales Matric Higher Secondary School, Vaniyambadi, Tamil Nadu</div>
                        <div className="text-slate-400 text-xs">12th Grade</div>
                      </div>
                      <div className="sm:text-right text-xs shrink-0">
                        <div className="font-semibold text-slate-200">Percentage: 80%</div>
                        <div className="text-slate-400">Jun 2021 – Jun 2022</div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
                      <div>
                        <div className="font-semibold text-white">St. Francis de Sales Matric Higher Secondary School, Vaniyambadi, Tamil Nadu</div>
                        <div className="text-slate-400 text-xs">10th Grade</div>
                      </div>
                      <div className="sm:text-right text-xs shrink-0">
                        <div className="font-semibold text-slate-200">Percentage: 77%</div>
                        <div className="text-slate-400">Jun 2019 – Jun 2020</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-violet-400 mb-1.5">Internship</h4>
                  <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1.5">
                    <div className="flex flex-wrap justify-between gap-2 font-bold text-white">
                      <span>Data Analytics Intern — NoviTech R&amp;D Pvt. Ltd. (Coimbatore, Tamil Nadu)</span>
                      <span className="text-cyan-300 text-xs font-medium">Jul 2024 - Aug 2024</span>
                    </div>
                    <ul className="list-disc list-inside space-y-1 text-slate-300 text-xs">
                      <li>Collected, cleaned, and analyzed datasets using Python, SQL, and Excel.</li>
                      <li>Developed dashboards and reports to communicate actionable data insights.</li>
                      <li>Automated reporting workflows, reducing reporting time by approximately 20%.</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-emerald-400 mb-1.5">Projects</h4>
                  <div className="space-y-2.5">
                    <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1">
                      <div className="font-bold text-white">Accessible E-Commerce Platform for Visually Impaired</div>
                      <ul className="list-disc list-inside space-y-0.5 text-slate-300 text-xs">
                        <li>Built a voice-driven e-commerce platform so visually impaired users can browse, search, and purchase products without a visual interface.</li>
                        <li>Combined speech recognition, NLP intent detection, AI navigation, personalized recommendations, and voice biometric authentication.</li>
                        <li>Added text-to-speech feedback on a Django backend, with speech recognition accuracy around 96%.</li>
                      </ul>
                    </div>

                    <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1">
                      <div className="font-bold text-white">TooProductive – All-in-One Productivity Platform</div>
                      <ul className="list-disc list-inside space-y-0.5 text-slate-300 text-xs">
                        <li>Developed a full-stack productivity platform using React, TypeScript, Node.js, Express.js, and Prisma ORM.</li>
                        <li>Built 18+ integrated productivity modules with secure authentication, REST APIs, and AI-powered assistance.</li>
                        <li>Deployed the application on Vercel and Render with a cloud-hosted PostgreSQL database.</li>
                      </ul>
                    </div>

                    <div className="p-3 rounded-2xl bg-white/[0.03] border border-white/10 space-y-1">
                      <div className="font-bold text-white">AI-Powered Virtual Mouse Using Hand Gesture Recognition</div>
                      <ul className="list-disc list-inside space-y-0.5 text-slate-300 text-xs">
                        <li>Developed a real-time hand gesture recognition system for hands-free cursor control using Python, OpenCV, MediaPipe, and PyAutoGUI.</li>
                        <li>Implemented algorithms for gesture-based clicking and scrolling with minimal latency (&lt;0.1s).</li>
                        <li>Achieved 90-95% recognition accuracy across different lighting and background conditions.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-amber-400 mb-1.5">Technical Skills</h4>
                  <div className="space-y-1 text-xs text-slate-300">
                    <div><strong className="text-white">Programming Languages:</strong> Python, SQL, Java</div>
                    <div><strong className="text-white">Database:</strong> MySQL</div>
                    <div><strong className="text-white">Web &amp; Tools:</strong> Figma, Canva, Git, GitHub, VS Code</div>
                    <div><strong className="text-white">Finance &amp; Stock Market Tools:</strong> Fundamental Analysis, Technical Analysis, Equity Research, Market Trend Analysis</div>
                    <div><strong className="text-white">Soft Skills:</strong> Problem-Solving, Critical Thinking, Communication Skills, Self-Starter, Leadership, Teamwork, Adaptability</div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-wider font-bold text-sky-400 mb-1.5">Certifications</h4>
                  <ul className="list-disc list-inside space-y-1 text-xs text-slate-300">
                    <li>Automation Developer Associate (v2023.10) – UiPath</li>
                    <li>PyTorch Ultimate 2024: From Basics to Cutting-Edge - Coursera Academy</li>
                    <li>AWS Certified Cloud Practitioner - ICT Academy</li>
                  </ul>
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
};

// ============================================================================
// PAGE 5: CODING PROFILES
// ============================================================================

const CodingProfilesPage = () => {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-22 pb-24">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-mono uppercase tracking-widest text-amber-400">Developer Presence</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">Coding &amp; Professional Profiles</h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-2">
          Direct links to my open-source repositories, coding platforms, and professional network.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {CODING_PROFILES.map((item, idx) => (
          <motion.a
            key={item.platform}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            whileHover={{ y: -5 }}
            className="group rounded-3xl bg-slate-900/75 border border-white/10 hover:border-cyan-400/40 backdrop-blur-xl p-6 flex flex-col justify-between transition-all shadow-xl"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center font-black text-base tracking-wider border border-white/15"
                  style={{ backgroundColor: `${item.color}20`, color: item.color }}
                >
                  {item.icon}
                </div>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
                  {item.badge}
                </span>
              </div>

              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span>{item.platform}</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </h3>
              <p className="text-xs font-mono mt-0.5" style={{ color: item.color }}>
                {item.handle}
              </p>

              <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed">{item.description}</p>
            </div>

            <div className="mt-5 pt-3 border-t border-white/10 text-xs font-semibold text-slate-200">
              {item.stat}
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  );
};

// ============================================================================
// PAGE 6: CONTACT & SOCIAL LINKS (ONLY LINKEDIN & GITHUB)
// ============================================================================

const SocialIcon = ({ type }) => {
  if (type === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
};

const ContactSocialsPage = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Please add a subject.';
    if (form.message.trim().length < 10) nextErrors.message = 'Message should be at least 10 characters.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 800);
  };

  const copyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 pt-22 pb-24">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <span className="text-xs font-mono uppercase tracking-widest text-cyan-400">Get In Touch</span>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">Contact &amp; Connect</h2>
        <p className="text-xs sm:text-sm text-slate-400 mt-2">
          Reach out directly for AI/ML engineering roles, data analytics opportunities, or project collaborations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-3xl bg-slate-900/75 border border-white/10 backdrop-blur-xl p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">Direct Contact</h3>

            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <Mail className="w-5 h-5 text-cyan-400 shrink-0" />
                <div className="truncate">
                  <div className="text-[11px] text-slate-400">Email</div>
                  <div className="text-xs sm:text-sm font-semibold text-white truncate">{PROFILE.email}</div>
                </div>
              </div>
              <button
                onClick={copyEmail}
                className="px-2.5 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 text-xs font-semibold flex items-center gap-1 shrink-0 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center gap-3">
              <Phone className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <div className="text-[11px] text-slate-400">Phone</div>
                <div className="text-xs sm:text-sm font-semibold text-white">{PROFILE.phone}</div>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center gap-3">
              <MapPin className="w-5 h-5 text-violet-400 shrink-0" />
              <div>
                <div className="text-[11px] text-slate-400">Location</div>
                <div className="text-xs sm:text-sm font-semibold text-white">{PROFILE.location}</div>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-slate-900/75 border border-white/10 backdrop-blur-xl p-6 space-y-4">
            <h3 className="text-base font-bold text-white">Social &amp; Code</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SOCIAL_LINKS.map((soc) => (
                <motion.a
                  key={soc.name}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.03, y: -3 }}
                  whileTap={{ scale: 0.97 }}
                  className="group flex items-center gap-3 p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-cyan-400/40 transition-all"
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: `${soc.color}20`,
                      color: soc.color,
                    }}
                  >
                    <SocialIcon type={soc.type} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {soc.name}
                    </div>
                    <div className="text-[11px] text-slate-400 truncate">{soc.handle}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-3xl bg-slate-900/75 border border-white/10 backdrop-blur-xl p-6 sm:p-8 shadow-2xl">
          <AnimatePresence mode="wait">
            {status === 'sent' ? (
              <motion.div
                key="sent"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-12 text-center space-y-4"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-emerald-500/20 border border-emerald-400/50 flex items-center justify-center text-emerald-400">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="text-2xl font-extrabold text-white">Message Sent!</h3>
                <p className="text-sm text-slate-300 max-w-md mx-auto">
                  Thank you for reaching out to Kamesh D. I will review your message and get back to you soon.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="mt-2 px-6 py-2.5 rounded-xl text-xs font-bold text-cyan-300 bg-cyan-500/15 border border-cyan-400/40 hover:bg-cyan-500/25 transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">Your Name</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Your Name"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder-slate-500 transition-colors"
                    />
                    {errors.name && <p className="text-xs text-rose-400 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">Your Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder-slate-500 transition-colors"
                    />
                    {errors.email && <p className="text-xs text-rose-400 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Subject</label>
                  <input
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Opportunity, Collaboration, or Inquiry"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder-slate-500 transition-colors"
                  />
                  {errors.subject && <p className="text-xs text-rose-400 mt-1">{errors.subject}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Message</label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Write your message here..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/80 border border-white/10 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder-slate-500 transition-colors resize-none"
                  />
                  {errors.message && <p className="text-xs text-rose-400 mt-1">{errors.message}</p>}
                </div>

                <motion.button
                  type="submit"
                  disabled={status === 'sending'}
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  className="w-full py-4 px-6 rounded-2xl font-bold text-sm sm:text-base text-slate-950 bg-gradient-to-r from-cyan-400 to-emerald-400 shadow-[0_0_22px_rgba(0,240,255,0.3)] hover:shadow-[0_0_34px_rgba(0,240,255,0.55)] transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {status === 'sending' ? (
                    <>
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-slate-950 border-t-transparent rounded-full"
                      />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APP SHELL
// ============================================================================

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollContainerRef = useRef(null);
  const touchStartX = useRef(null);

  useEffect(() => {
    const linkId = 'google-sans-font-stylesheet';
    if (!document.getElementById(linkId)) {
      const link = document.createElement('link');
      link.id = linkId;
      link.rel = 'stylesheet';
      link.href =
        'https://fonts.googleapis.com/css2?family=Google+Sans:ital,opsz,wght@0,17..18,400..700;1,17..18,400..700&display=swap';
      document.head.appendChild(link);
    }
  }, []);

  const currentPage = PAGES[activeIndex] || PAGES[0];

  const goToPage = (index) => {
    const normalized = ((index % PAGES.length) + PAGES.length) % PAGES.length;
    setActiveIndex(normalized);
    setMobileMenuOpen(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
      if (e.key === 'ArrowRight') {
        goToPage(activeIndex + 1);
      } else if (e.key === 'ArrowLeft') {
        goToPage(activeIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(deltaX) > 65) {
      if (deltaX < 0) goToPage(activeIndex + 1);
      else goToPage(activeIndex - 1);
    }
    touchStartX.current = null;
  };

  const renderActivePage = () => {
    switch (currentPage.id) {
      case 'overview':
        return <OverviewPage onNavigate={goToPage} />;
      case 'projects':
        return <ProjectsPage />;
      case 'skills':
        return <SkillsPage />;
      case 'resume':
        return <ResumePage />;
      case 'profiles':
        return <CodingProfilesPage />;
      case 'contact':
        return <ContactSocialsPage />;
      default:
        return <OverviewPage onNavigate={goToPage} />;
    }
  };

  return (
    <div
      style={{ fontFamily: "'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif" }}
      className="relative min-h-screen w-full bg-[#05070f] text-slate-100 overflow-x-hidden selection:bg-cyan-400 selection:text-slate-950"
    >
      <style>{`
        body, button, input, textarea, select, code, pre, .font-mono, .font-sans {
          font-family: 'Google Sans', -apple-system, BlinkMacSystemFont, sans-serif !important;
        }
      `}</style>

      {/* Subtle Animated Gradient Blur Orbs */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            backgroundColor: currentPage.orbA,
            x: activeIndex % 2 === 0 ? ['-8%', '10%', '-8%'] : ['10%', '-8%', '10%'],
            y: ['-6%', '8%', '-6%'],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 -left-32 w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] rounded-full opacity-15 blur-[120px]"
        />
        <motion.div
          animate={{
            backgroundColor: currentPage.orbB,
            x: activeIndex % 2 === 0 ? ['10%', '-10%', '10%'] : ['-10%', '10%', '-10%'],
            y: ['8%', '-8%', '8%'],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-36 -right-32 w-[340px] sm:w-[540px] h-[340px] sm:h-[540px] rounded-full opacity-15 blur-[130px]"
        />
      </div>

      {/* Subtle Interactive Particle Background */}
      <ParticleNetworkBackground accentColor={currentPage.orbA} />

      {/* Clean Top Glassmorphic Header */}
      <header className="fixed top-0 inset-x-0 z-40 px-3 sm:px-6 pt-3">
        <nav className="max-w-7xl mx-auto rounded-2xl bg-slate-950/75 border border-white/10 backdrop-blur-xl px-4 py-2.5 flex items-center justify-between shadow-2xl">
          <button
            onClick={() => goToPage(0)}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 via-violet-500 to-emerald-400 flex items-center justify-center font-black text-slate-950 text-sm">
              KD
            </div>
            <div>
              <div className="text-sm font-extrabold text-white tracking-tight group-hover:text-cyan-300 transition-colors">
                Kamesh D
              </div>
              <div className="text-[10px] font-mono text-slate-400 hidden sm:block">AI • ML • DATA • FULL-STACK</div>
            </div>
          </button>

          {/* Desktop Section Switcher Pills */}
          <div className="hidden md:flex items-center gap-1.5">
            {PAGES.map((page, idx) => {
              const Icon = page.icon;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={page.id}
                  onClick={() => goToPage(idx)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-500/25 to-violet-500/25 border border-cyan-400/40"
                    />
                  )}
                  <Icon className={`w-3.5 h-3.5 relative z-10 ${isActive ? 'text-cyan-400' : ''}`} />
                  <span className="relative z-10">{page.label}</span>
                </button>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle Navigation Menu"
            className="md:hidden p-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </nav>

        {/* Mobile Collapsible Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="md:hidden max-w-7xl mx-auto mt-2 rounded-2xl bg-slate-950/95 border border-white/15 backdrop-blur-2xl p-3 shadow-2xl grid grid-cols-2 gap-2"
            >
              {PAGES.map((page, idx) => {
                const Icon = page.icon;
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={page.id}
                    onClick={() => goToPage(idx)}
                    className={`p-3 rounded-xl text-left flex items-center gap-2.5 text-xs font-semibold transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500/25 to-violet-500/25 border border-cyan-400/40 text-white'
                        : 'bg-white/[0.03] text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                    <span>{page.label}</span>
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Page Stage */}
      <main
        ref={scrollContainerRef}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative z-10 min-h-screen w-full flex flex-col justify-center overflow-y-auto"
      >
        <AnimatePresence mode="wait">
          <motion.section
            key={currentPage.id}
            variants={PAGE_TRANSITIONS[currentPage.id]}
            initial="initial"
            animate="animate"
            exit="exit"
            className="w-full"
          >
            {renderActivePage()}
          </motion.section>
        </AnimatePresence>
      </main>

      {/* Interactive Bottom Pill Switcher Dock */}
      <footer className="fixed bottom-3 inset-x-0 z-30 px-3 pointer-events-none">
        <div className="max-w-fit mx-auto pointer-events-auto rounded-full bg-slate-950/85 border border-white/15 backdrop-blur-xl px-2.5 py-1.5 flex items-center gap-1 shadow-2xl">
          <button
            onClick={() => goToPage(activeIndex - 1)}
            aria-label="Previous Page"
            className="p-2 rounded-full hover:bg-white/10 text-slate-300 hover:text-cyan-400 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1 px-1">
            {PAGES.map((page, idx) => {
              const Icon = page.icon;
              const isActive = idx === activeIndex;
              return (
                <button
                  key={page.id}
                  onClick={() => goToPage(idx)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 shadow-[0_0_15px_rgba(0,240,255,0.4)]'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className={isActive ? 'inline' : 'hidden sm:inline'}>{page.label}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={() => goToPage(activeIndex + 1)}
            aria-label="Next Page"
            className="p-2 rounded-full hover:bg-white/10 text-slate-300 hover:text-cyan-400 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </footer>
    </div>
  );
}