import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Compass,
  Map,
  BookOpen,
  Radar,
  Sparkles,
  CheckCircle2,
  Circle,
  Clock,
  Calendar,
  ArrowRight,
  ArrowLeft,
  Sun,
  Moon,
  UserCheck,
  RotateCcw,
  Layers,
  Bell,
  BellRing,
  Send,
  Check,
  Edit3,
  X,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Info,
  Zap,
  Target,
  ExternalLink,
  Sliders,
  MessageSquare,
  Flame,
  FolderGit2,
  Download,
  Mic,
  MicOff,
  Share2,
  Copy,
  GraduationCap,
  Puzzle,
  Code2,
  FileCode
} from 'lucide-react';

// ============================================================================
// 1. MULTI-STAGE SEED KNOWLEDGE BASE (RAG CONTEXT & OFFLINE GROUNDING)
// ============================================================================

const STAGES = [
  { id: 'class10', label: 'After Class 10', short: 'Class 10', desc: 'Choose stream (MPC, BiPC, MEC, Diploma) & build foundations' },
  { id: 'inter', label: 'Intermediate (11th–12th)', short: 'Inter 11–12', desc: 'Entrance prep (JEE, EAMCET, UCEED, NEET) & degree selection' },
  { id: 'btech', label: 'B.Tech / College', short: 'B.Tech / UG', desc: 'Skills, projects, hackathons & summer internships' },
  { id: 'final', label: 'Final Year', short: 'Final Year', desc: 'Placements, off-campus SDE/AI roles, GATE & portfolio polish' }
];

const STAGE_TRACKS = {
  // ---------------- AFTER CLASS 10 TRACKS ----------------
  mpc_design_cs: {
    id: 'mpc_design_cs',
    stage: 'class10',
    title: 'MPC + Computational Design & AI',
    tagline: 'Maths, Physics, Chemistry paired with Coding & Product Design (IIT/IIIT/UCEED)',
    outcomeLabel: 'B.Tech CSE / B.Des (IIT Bombay, IIIT-H, NITs) • ₹12–28 LPA Career Horizon',
    emergingCareers: ['AI Product Designer', 'Human-Computer Interaction (HCI) Engineer', 'Robotics & Simulation Architect'],
    alternativeTrack: {
      title: '3-Year Polytechnic Diploma in CSE / AI + Lateral Entry',
      reason: 'If you prefer hands-on coding labs right away over 2 years of intense JEE/EAMCET theory, a Polytechnic Diploma lets you build real apps early and enter B.Tech 2nd year directly.',
      shiftAction: 'Pivot to Polytechnic Hands-On Path'
    },
    skills: [
      { id: 'math_logic', name: 'Class 11 Maths & Logical Reasoning', target: 4.5, base: 2.2 },
      { id: 'python_c10', name: 'Python & Algorithmic Thinking', target: 4.0, base: 1.2 },
      { id: 'visual_design', name: 'Visual Sketching, Geometry & UI Systems', target: 4.5, base: 2.5 },
      { id: 'sci_found', name: 'Physics Mechanics & Scientific Inquiry', target: 4.0, base: 2.0 }
    ],
    milestones: [
      {
        id: 'c10-s1',
        horizon: 'short',
        type: 'Skill',
        title: 'Bridge Course: Sets, Functions & Python Basics (No Rushing)',
        effort: '6 hrs',
        skillBoost: { math_logic: 0.8, python_c10: 1.0 },
        description: 'Connect Class 10 coordinate geometry & algebra to simple Python turtle/matplotlib drawings.'
      },
      {
        id: 'c10-s2',
        horizon: 'short',
        type: 'Project',
        title: 'Create "Visual Math & Science Explainer" Interactive Sketchbook',
        effort: '8 hrs',
        skillBoost: { visual_design: 1.0, sci_found: 0.6 },
        description: 'Draw 5 visual diagrams explaining physics/geometry concepts and code 1 interactive mini-simulation.'
      },
      {
        id: 'c10-m1',
        horizon: 'mid',
        type: 'Exam / Olympiad',
        title: 'Appear for IOQM (Maths Olympiad) & NSEP (Physics) + Build UCEED Sketch Portfolio',
        effort: '40 hrs',
        skillBoost: { math_logic: 1.2, visual_design: 0.8 },
        description: 'Keep both Engineering (JEE/TG EAPCET) and IIT Design (UCEED) doors open in Class 11.'
      },
      {
        id: 'c10-m2',
        horizon: 'mid',
        type: 'Certification',
        title: 'CS50x / NPTEL School Connect Introductory AI & Design Module',
        effort: '16 hrs',
        skillBoost: { python_c10: 1.3 },
        description: 'Earn a verified foundation certificate while maintaining 85%+ in Intermediate board exams.'
      },
      {
        id: 'c10-l1',
        horizon: 'long',
        type: 'Qualification',
        title: 'Crack JEE Main / TG EAPCET / UCEED → Enter B.Tech CSE or B.Des',
        effort: '2 Years',
        skillBoost: { math_logic: 0.5, sci_found: 1.0 },
        description: 'Enter top engineering or design undergraduate program with a portfolio already ahead of peers.'
      }
    ]
  },

  bipc_compbio: {
    id: 'bipc_compbio',
    stage: 'class10',
    title: 'BiPC + Computational Biology & MedTech',
    tagline: 'Biology, Physics, Chemistry merged with AI Healthcare & Biotech',
    outcomeLabel: 'MBBS / B.Tech Biotechnology / Computational Genomics (IISc, IIT-M, NIPER)',
    emergingCareers: ['AI Drug Discovery Scientist', 'Biomedical Device Designer', 'Computational Genomics Analyst'],
    alternativeTrack: {
      title: 'BiPC + Maths Bridge (MBiPC) for Dual Medical & Engineering Eligibility',
      reason: 'Taking Maths alongside BiPC in Telangana/AP Intermediate keeps both NEET medical and B.Tech Biotech/AI-Healthcare options open.',
      shiftAction: 'Explore MBiPC Dual Option'
    },
    skills: [
      { id: 'bio_sys', name: 'Cell Biology, Genetics & Human Physiology', target: 4.5, base: 2.2 },
      { id: 'python_c10', name: 'Python for Bio-Data & Visualization', target: 4.0, base: 1.0 },
      { id: 'visual_design', name: 'Scientific Illustration & Anatomy Diagrams', target: 4.2, base: 2.3 },
      { id: 'sci_found', name: 'Organic Chemistry & Biophysics', target: 4.2, base: 1.8 }
    ],
    milestones: [
      {
        id: 'bio-s1',
        horizon: 'short',
        type: 'Project',
        title: 'Illustrated Cell & DNA Visual Study Guide + Python DNA Sequence Counter',
        effort: '7 hrs',
        skillBoost: { bio_sys: 0.8, python_c10: 1.2 },
        description: 'Combine scientific drawing with a 25-line Python script that analyzes genetic base pairs.'
      },
      {
        id: 'bio-m1',
        horizon: 'mid',
        type: 'Exam / Olympiad',
        title: 'NSEB (National Standard Exam in Biology) & INSPIRE Science Camp',
        effort: '30 hrs',
        skillBoost: { bio_sys: 1.2, sci_found: 1.2 },
        description: 'Build strong Class 11 NCERT mastery for NEET / IAT (IISER Aptitude Test).'
      },
      {
        id: 'bio-l1',
        horizon: 'long',
        type: 'Qualification',
        title: 'IISER BS-MS / IIT Madras Medical Sciences / MBBS',
        effort: '2–5 Years',
        skillBoost: { bio_sys: 0.5, sci_found: 1.0 },
        description: 'Pursue high-impact clinical or computational healthcare research.'
      }
    ]
  },

  mec_fintech: {
    id: 'mec_fintech',
    stage: 'class10',
    title: 'MEC + FinTech, Economics & Business Analytics',
    tagline: 'Maths, Economics, Commerce + Data Science & Product Strategy',
    outcomeLabel: 'IPM (IIM Indore/Rohtak) / B.Sc Data Science / FinTech Product Manager',
    emergingCareers: ['FinTech Product Analyst', 'Quantitative Economics Researcher', 'Startup Venture Analyst'],
    alternativeTrack: {
      title: 'Integrated BBA + MBA (IPMAT) Track',
      reason: 'Combines Class 11–12 Maths and Economics directly into a 5-year IIM management + data analytics degree right after Class 12.',
      shiftAction: 'Pivot to IPMAT IIM Track'
    },
    skills: [
      { id: 'math_logic', name: 'Applied Maths, Statistics & Probability', target: 4.5, base: 2.0 },
      { id: 'econ_fin', name: 'Microeconomics & Financial Literacy', target: 4.5, base: 1.5 },
      { id: 'python_c10', name: 'Spreadsheets, SQL & Python Basics', target: 4.0, base: 1.0 },
      { id: 'visual_design', name: 'Data Storytelling & Pitch Decks', target: 4.0, base: 2.0 }
    ],
    milestones: [
      {
        id: 'mec-s1',
        horizon: 'short',
        type: 'Project',
        title: 'Analyze Indian UPI & Digital Payments Growth in Google Sheets + Charts',
        effort: '6 hrs',
        skillBoost: { econ_fin: 1.0, visual_design: 1.0 },
        description: 'Build a visual 5-chart story explaining how India adopted digital payments.'
      },
      {
        id: 'mec-m1',
        horizon: 'mid',
        type: 'Exam / Olympiad',
        title: 'National Economics Olympiad & IPMAT Quantitative Prep',
        effort: '25 hrs',
        skillBoost: { math_logic: 1.5, econ_fin: 1.5 },
        description: 'Develop sharp quantitative reasoning and case-study skills.'
      },
      {
        id: 'mec-l1',
        horizon: 'long',
        type: 'Qualification',
        title: 'IIM IPM / IIT Madras BS Data Science / Top Economics Honors',
        effort: '2–4 Years',
        skillBoost: { python_c10: 2.0 },
        description: 'Graduate into high-growth FinTech or consulting roles.'
      }
    ]
  },

  // ---------------- INTERMEDIATE (11TH-12TH) TRACKS ----------------
  inter_engineering_ai: {
    id: 'inter_engineering_ai',
    stage: 'inter',
    title: 'B.Tech CSE / AI Entrance + Builder Track',
    tagline: 'Balanced JEE / TG EAPCET / BITSAT prep without losing coding curiosity',
    outcomeLabel: 'Top B.Tech CSE / AI Program (IIT, IIIT-H, NIT, BITS, Top Hyd Colleges)',
    emergingCareers: ['AI Systems Engineer', 'Autonomous Robotics Developer', 'Core Software Architect'],
    alternativeTrack: {
      title: 'UGEE (IIIT Hyderabad) & Olympiad Direct Research Entry',
      reason: 'IIIT-H UGEE rewards logical/linguistic reasoning and research aptitude alongside PCM—great if rote coaching tests feel draining.',
      shiftAction: 'Add IIIT-H UGEE Focus'
    },
    skills: [
      { id: 'math_logic', name: 'Calculus, Vectors & Coordinate Geometry', target: 4.8, base: 2.5 },
      { id: 'sci_found', name: 'Electromagnetism, Mechanics & Physical Chem', target: 4.5, base: 2.3 },
      { id: 'python_c10', name: 'Python Problem Solving (Weekend 90m)', target: 3.8, base: 1.8 },
      { id: 'exam_temp', name: 'Mock Test Strategy & Error Log Discipline', target: 4.5, base: 2.0 }
    ],
    milestones: [
      {
        id: 'int-s1',
        horizon: 'short',
        type: 'Skill',
        title: 'Build a 30-Day PCM Formula + Mistake Notebook & Weekly Mock Routine',
        effort: '8 hrs',
        skillBoost: { exam_temp: 1.2, math_logic: 0.7 },
        description: 'Analyze every mock test error by concept gap vs silly mistake.'
      },
      {
        id: 'int-m1',
        horizon: 'mid',
        type: 'Exam / Olympiad',
        title: 'JEE Main Session 1, IIIT-H UGEE & TG EAPCET Top Percentile Push',
        effort: '60 hrs',
        skillBoost: { math_logic: 1.2, sci_found: 1.5 },
        description: 'Prioritize high-weightage NCERT + PYQ chapters first.'
      },
      {
        id: 'int-l1',
        horizon: 'long',
        type: 'Project',
        title: 'Post-Exam Summer Bridge: Ship First Python/Web Portfolio Before Day 1 of B.Tech',
        effort: '25 hrs',
        skillBoost: { python_c10: 1.8 },
        description: 'Use the 2-month gap after entrance exams to enter B.Tech 1st year ready for hackathons.'
      }
    ]
  },

  // ---------------- B.TECH / COLLEGE TRACKS (RAHUL DEMO) ----------------
  aiml: {
    id: 'aiml',
    stage: 'btech',
    title: 'AI / ML & GenAI Engineer',
    tagline: 'Build intelligent models, RAG pipelines & applied AI systems',
    outcomeLabel: '₹8–18 LPA (Product Startups / AI Labs / Summer Research)',
    emergingCareers: ['GenAI & RAG Application Engineer', 'MLOps & Evaluation Engineer', 'Multimodal AI Developer'],
    alternativeTrack: {
      title: 'Applied GenAI & Full-Stack AI Product Builder',
      reason: 'If deep math/research feels heavy right now, focus on LLM APIs, vector databases, and shipping user-facing AI web apps—highly valued at Hyderabad product startups.',
      shiftAction: 'Shift focus to Applied GenAI'
    },
    skills: [
      { id: 'python', name: 'Python & NumPy/Pandas', target: 4.5, base: 1.5 },
      { id: 'math_ml', name: 'ML Foundations & Scikit-Learn', target: 4.0, base: 1.0 },
      { id: 'dl_nlp', name: 'Deep Learning & PyTorch', target: 4.0, base: 1.0 },
      { id: 'genai', name: 'LLMs, RAG & Structured Outputs', target: 4.5, base: 1.0 },
      { id: 'dsa_git', name: 'DSA & Git/Linux Basics', target: 3.5, base: 1.5 }
    ],
    milestones: [
      {
        id: 'ai-s1',
        horizon: 'short',
        type: 'Skill',
        title: 'Python Data Stack Mastery (NumPy, Pandas, Matplotlib)',
        effort: '8 hrs',
        skillBoost: { python: 1.0 },
        description: 'Clean real-world Indian datasets (Kaggle/Data.gov.in) and write modular Python scripts.'
      },
      {
        id: 'ai-s2',
        horizon: 'short',
        type: 'Project',
        title: 'Build "CampusNotes RAG" — PDF Study Assistant',
        effort: '10 hrs',
        skillBoost: { genai: 1.2, python: 0.5 },
        description: 'Create a simple Streamlit + Gemini API Q&A app over your B.Tech CSE lecture PDFs.'
      },
      {
        id: 'ai-s3',
        horizon: 'short',
        type: 'Skill',
        title: 'Git, GitHub Portfolio & 25 Easy Array/String Problems',
        effort: '6 hrs',
        skillBoost: { dsa_git: 0.8 },
        description: 'Push your RAG project with a clean README and architecture diagram.'
      },
      {
        id: 'ai-m1',
        horizon: 'mid',
        type: 'Skill',
        title: 'Supervised & Unsupervised ML (StatQuest / CampusX)',
        effort: '24 hrs',
        skillBoost: { math_ml: 1.8 },
        description: 'Implement regression, decision trees, and clustering from scratch and with Scikit-Learn.'
      },
      {
        id: 'ai-m2',
        horizon: 'mid',
        type: 'Certification',
        title: 'NPTEL "Intro to Machine Learning" or Kaggle ML Badge',
        effort: '18 hrs',
        skillBoost: { math_ml: 0.7 },
        description: 'Earn an AICTE-recognized certificate helpful for 3rd-year summer research internships.'
      },
      {
        id: 'ai-l1',
        horizon: 'long',
        type: 'Internship',
        title: 'Summer Research Fellowship (IIIT-H / IIT-M) or AI Startup Intern',
        effort: '8 weeks',
        skillBoost: { dl_nlp: 1.5, genai: 0.8 },
        description: 'Apply in Dec–Feb of 2nd/3rd year with 2 deployed AI GitHub projects.'
      }
    ]
  },

  fullstack: {
    id: 'fullstack',
    stage: 'btech',
    title: 'Full-Stack Product Engineer',
    tagline: 'Design, build & ship scalable modern web applications',
    outcomeLabel: '₹7–16 LPA (SDE-1 / Product Teams)',
    emergingCareers: ['Full-Stack AI Product Engineer', 'Design Systems Engineer', 'Developer Experience (DevEx) Builder'],
    alternativeTrack: {
      title: 'Backend & Distributed Systems Engineer',
      reason: 'If UI/CSS styling feels tedious, double down on Node.js/Go, PostgreSQL, system design, and cloud APIs.',
      shiftAction: 'Shift focus to Backend Systems'
    },
    skills: [
      { id: 'html_js', name: 'Modern JS (ES6+) & TypeScript', target: 4.5, base: 1.5 },
      { id: 'react', name: 'React & Tailwind UI Architecture', target: 4.5, base: 1.0 },
      { id: 'backend', name: 'Node.js, Express & REST APIs', target: 4.0, base: 1.0 },
      { id: 'db', name: 'SQL (PostgreSQL) & MongoDB', target: 4.0, base: 1.0 },
      { id: 'dsa_git', name: 'DSA & Git/Deployment', target: 4.0, base: 1.5 }
    ],
    milestones: [
      {
        id: 'fs-s1',
        horizon: 'short',
        type: 'Skill',
        title: 'JavaScript Async/DOM & Responsive Tailwind Layouts',
        effort: '8 hrs',
        skillBoost: { html_js: 1.2 },
        description: 'Master fetch, promises, array methods, and mobile-first Flexbox/Grid.'
      },
      {
        id: 'fs-s2',
        horizon: 'short',
        type: 'Project',
        title: 'Build "HostelMess & Split" Expense Tracker in React',
        effort: '12 hrs',
        skillBoost: { react: 1.5 },
        description: 'Solve a real college problem with state management, filters, and localStorage.'
      },
      {
        id: 'fs-m1',
        horizon: 'mid',
        type: 'Skill',
        title: 'Node.js, Express, JWT Auth & PostgreSQL Schema Design',
        effort: '22 hrs',
        skillBoost: { backend: 1.8, db: 1.5 },
        description: 'Build secure REST endpoints with input validation and relational queries.'
      },
      {
        id: 'fs-l1',
        horizon: 'long',
        type: 'Internship',
        title: 'SDE Internship (GSoC / Product Startup / Flipkart GRiD)',
        effort: '8–12 weeks',
        skillBoost: { dsa_git: 1.5, backend: 0.8 },
        description: 'Ship production features with code reviews.'
      }
    ]
  },

  cloud: {
    id: 'cloud',
    stage: 'btech',
    title: 'Cybersecurity, Cloud & DevOps Engineer',
    tagline: 'Automate infrastructure, secure systems & scale cloud workloads',
    outcomeLabel: '₹7–15 LPA (Cloud / SRE / AppSec)',
    emergingCareers: ['Cloud Security (DevSecOps) Engineer', 'Kubernetes Platform Engineer', 'AI Infrastructure SRE'],
    alternativeTrack: {
      title: 'Application Security (AppSec) Specialist',
      reason: 'Enjoy CTFs and breaking web apps? Pivot toward OWASP Top 10, bug bounties, and secure code auditing.',
      shiftAction: 'Shift focus to AppSec'
    },
    skills: [
      { id: 'linux', name: 'Linux Admin & Bash Scripting', target: 4.5, base: 1.0 },
      { id: 'net_sec', name: 'Networking & Security Basics', target: 4.0, base: 1.5 },
      { id: 'containers', name: 'Docker & Kubernetes Fundamentals', target: 4.5, base: 1.0 },
      { id: 'aws', name: 'AWS / GCP Core Services & IAM', target: 4.0, base: 1.0 }
    ],
    milestones: [
      {
        id: 'cl-s1',
        horizon: 'short',
        type: 'Skill',
        title: 'Linux Command Line, Permissions & OverTheWire Bandit Levels 0–20',
        effort: '8 hrs',
        skillBoost: { linux: 1.6 },
        description: 'Gain fluency in shell scripting, SSH, and process debugging.'
      },
      {
        id: 'cl-m1',
        horizon: 'mid',
        type: 'Project',
        title: 'Dockerize Multi-Container App + Automated Security Header Scanner',
        effort: '14 hrs',
        skillBoost: { containers: 1.8, net_sec: 1.2 },
        description: 'Combine containerization with OWASP security best practices.'
      },
      {
        id: 'cl-l1',
        horizon: 'long',
        type: 'Internship',
        title: 'LFX / CNCF Mentorship or Cloud Security Internship',
        effort: '12 weeks',
        skillBoost: { aws: 1.8 },
        description: 'Contribute to cloud-native open-source infrastructure.'
      }
    ]
  },

  // ---------------- FINAL YEAR TRACK ----------------
  final_placement: {
    id: 'final_placement',
    stage: 'final',
    title: 'Campus + Off-Campus SDE / AI Placement Sprint',
    tagline: 'High-conversion DSA, CS Core, System Design & Proof-of-Work',
    outcomeLabel: '₹8–22 LPA Full-Time Offer (Product / FinTech / AI Startups)',
    emergingCareers: ['Software Development Engineer (SDE-1)', 'Applied AI Engineer', 'Solutions & Cloud Architect'],
    alternativeTrack: {
      title: 'GATE CS / DA + PSU / IIT M.Tech Dual Backup',
      reason: 'Dedicate 90 minutes/day to GATE PYQs alongside placement prep so you hold a rock-solid IIT/IISc safety net.',
      shiftAction: 'Activate GATE Dual Backup'
    },
    skills: [
      { id: 'dsa_git', name: 'Interview DSA (Trees, Graphs, DP, Sliding Window)', target: 4.8, base: 2.5 },
      { id: 'core_cs', name: 'OS, DBMS, Computer Networks & OOPs', target: 4.5, base: 2.5 },
      { id: 'genai', name: '2 Deployed Flagship Projects + Architecture Pitch', target: 4.5, base: 2.2 },
      { id: 'sys_design', name: 'Low-Level Design (LLD) & Mock Interviews', target: 4.0, base: 1.5 }
    ],
    milestones: [
      {
        id: 'fn-s1',
        horizon: 'short',
        type: 'Project',
        title: 'Deploy & Polish 2 Production-Grade GitHub Projects with Live Links & Metrics',
        effort: '12 hrs',
        skillBoost: { genai: 1.2 },
        description: 'Ensure zero broken links, clear architecture diagrams, and quantified results.'
      },
      {
        id: 'fn-m1',
        horizon: 'mid',
        type: 'Skill',
        title: 'Complete Striver Top 150 Interview Patterns + 10 Peer Mock Interviews',
        effort: '45 hrs',
        skillBoost: { dsa_git: 1.8, core_cs: 1.5, sys_design: 1.5 },
        description: 'Practice explaining trade-offs aloud under 35-minute coding rounds.'
      },
      {
        id: 'fn-l1',
        horizon: 'long',
        type: 'Qualification',
        title: 'Convert Internship / On-Campus / Off-Campus Referral into Full-Time Offer',
        effort: '3–6 Months',
        skillBoost: { sys_design: 0.8 },
        description: 'Targeted weekly applications + alumni referrals.'
      }
    ]
  }
};

// ============================================================================
// 2. CURATED FREE RESOURCES & 45-MIN DAILY PLANS PER SKILL
// ============================================================================

const SKILL_RESOURCES = {
  math_logic: {
    resources: [
      { title: '3Blue1Brown: Essence of Calculus & Linear Algebra', type: 'Visual Video • Free', url: 'https://www.youtube.com/@3blue1brown' },
      { title: 'Art of Problem Solving (AoPS) Alcumus Practice', type: 'Interactive Puzzles • Free', url: 'https://artofproblemsolving.com/alcumus' },
      { title: 'Khan Academy Class 11–12 Mathematics', type: 'Course • Free', url: 'https://www.khanacademy.org/math' }
    ],
    dailyPlan: {
      concept: '15m: Visualize 1 core theorem or function graph (no rote memorization)',
      practice: '20m: Solve 4 progressive Olympiad/JEE-style logic problems',
      artifact: '10m: Write 1 "aha!" takeaway in your personal concept notebook'
    },
    miniTask: 'Solve 3 non-routine combinatorics/geometry puzzles on AoPS Alcumus and write down two different ways to solve the hardest one.'
  },
  python_c10: {
    resources: [
      { title: 'CS50P: Harvard Intro to Programming with Python', type: 'Course • Free', url: 'https://cs50.harvard.edu/python/' },
      { title: 'Python Turtle & Visual Geometry Playground', type: 'Interactive • Free', url: 'https://docs.python.org/3/library/turtle.html' },
      { title: 'Kaggle Learn: Intro to Programming & Python', type: 'Hands-on • Free', url: 'https://www.kaggle.com/learn' }
    ],
    dailyPlan: {
      concept: '15m: Loops, functions, or lists with visual examples',
      practice: '20m: Write a short Python script in Google Colab / Replit',
      artifact: '10m: Tweak parameters to generate a cool pattern or chart'
    },
    miniTask: 'Write a 30-line Python script using turtle or matplotlib that draws a fractal spiral or plots projectile motion.'
  },
  visual_design: {
    resources: [
      { title: 'UCEED Past Papers & Design Aptitude Archive (IIT Bombay)', type: 'Official Archive • Free', url: 'https://www.uceed.iitb.ac.in/' },
      { title: 'Figma Learn: Design Basics for Beginners', type: 'Interactive • Free', url: 'https://help.figma.com/hc/en-us' },
      { title: 'Drawabox: Free Fundamentals of Perspective & Spatial Sketching', type: 'Lessons • Free', url: 'https://drawabox.com/' }
    ],
    dailyPlan: {
      concept: '15m: Perspective, visual hierarchy, or everyday product ergonomics',
      practice: '20m: Sketch 2 object redesigns or wireframe 1 mobile screen',
      artifact: '10m: Photograph/save your sketch into your digital portfolio folder'
    },
    miniTask: 'Redesign a school bus pass or science textbook diagram to make it 2x clearer for a 12-year-old, and capture before/after photos.'
  },
  sci_found: {
    resources: [
      { title: 'PhET Interactive Physics & Chemistry Simulations (CU Boulder)', type: 'Interactive Lab • Free', url: 'https://phet.colorado.edu/' },
      { title: 'HC Verma Concepts + Walter Lewin Physics Lectures', type: 'Lectures • Free', url: 'https://www.youtube.com/' },
      { title: 'NCERT Exemplar Problems (Class 11–12)', type: 'Docs • Free', url: 'https://ncert.nic.in/' }
    ],
    dailyPlan: {
      concept: '15m: Run an interactive PhET simulation to see forces/waves live',
      practice: '20m: Derive formula from scratch & solve 3 conceptual numericals',
      artifact: '10m: Draw a clean free-body or reaction diagram'
    },
    miniTask: 'Use PhET Projectile Motion lab to test how launch angle and air resistance change range, and record a 3-row observation table.'
  },
  bio_sys: {
    resources: [
      { title: 'Khan Academy AP / Class 11–12 Biology', type: 'Course • Free', url: 'https://www.khanacademy.org/science/biology' },
      { title: 'iBiology & Howard Hughes BioInteractive Virtual Labs', type: 'Virtual Labs • Free', url: 'https://www.biointeractive.org/' },
      { title: 'NSEB Biology Olympiad Past Papers (HBCSE)', type: 'Archive • Free', url: 'https://olympiads.hbcse.tifr.res.in/' }
    ],
    dailyPlan: {
      concept: '15m: Study 1 pathway (cell signaling, genetics, or physiology)',
      practice: '20m: Draw a labeled flowchart from memory & answer 5 Olympiad MCQs',
      artifact: '10m: Note clinical or biotech real-world applications'
    },
    miniTask: 'Draw a detailed, color-coded visual diagram of CRISPR-Cas9 gene editing and explain it in 5 simple sentences.'
  },
  econ_fin: {
    resources: [
      { title: 'Marginal Revolution University (Principles of Economics)', type: 'Video • Free', url: 'https://mru.org/' },
      { title: 'Zerodha Varsity: Personal Finance & Markets', type: 'Guide • Free', url: 'https://zerodha.com/varsity/' },
      { title: 'RBI Financial Literacy & Indian Economic Survey Highlights', type: 'Docs • Free', url: 'https://www.rbi.org.in/' }
    ],
    dailyPlan: {
      concept: '15m: Supply-demand, inflation, or digital payment unit economics',
      practice: '20m: Model a small budget or UPI growth table in Google Sheets',
      artifact: '10m: Summarize 1 economic news story in 3 bullet points'
    },
    miniTask: 'Create a 1-sheet student startup budget and break-even calculator in Google Sheets.'
  },
  exam_temp: {
    resources: [
      { title: 'NTA Abhyas & Official JEE/UGEE Sample Papers', type: 'Practice • Free', url: 'https://nta.ac.in/' },
      { title: 'MathonGo / Physics Wallah PYQ Analysis Guides', type: 'Strategy • Free', url: 'https://www.youtube.com/' },
      { title: 'Active Recall & Spaced Repetition Guide', type: 'Guide • Free', url: 'https://ncase.me/remember/' }
    ],
    dailyPlan: {
      concept: '15m: Review error log from last mock test',
      practice: '20m: Timed 10-question sprint under exam pressure',
      artifact: '10m: Tag each mistake (Concept / Calculation / Misread)'
    },
    miniTask: 'Complete one 30-minute timed mixed PCM quiz and classify every wrong answer into Concept Gap vs Speed Error.'
  },
  python: {
    resources: [
      { title: 'CampusX Python for Data Science (YouTube)', type: 'Video • Free', url: 'https://www.youtube.com/@campusx-official' },
      { title: 'Kaggle Learn: Python & Pandas Micro-Courses', type: 'Interactive • Free', url: 'https://www.kaggle.com/learn' },
      { title: 'CS50P: Harvard Intro to Programming with Python', type: 'Course • Free', url: 'https://cs50.harvard.edu/python/' }
    ],
    dailyPlan: {
      concept: '15m: Watch/read 1 Pandas operation (groupby, merge, vectorization)',
      practice: '20m: Clean 50 rows of messy CSV data in Google Colab',
      artifact: '10m: Write 3 bullet takeaways & push notebook to GitHub'
    },
    miniTask: 'Load an Indian city weather or Zomato dataset in Colab, handle missing values, and plot the top 5 insights.'
  },
  math_ml: {
    resources: [
      { title: 'StatQuest with Josh Starmer (ML Playlist)', type: 'Visual Video • Free', url: 'https://www.youtube.com/@statquest' },
      { title: 'Kaggle Intro to Machine Learning', type: 'Hands-on • Free', url: 'https://www.kaggle.com/learn/intro-to-machine-learning' },
      { title: 'NPTEL: Introduction to Machine Learning (IITM)', type: 'Academic • Free', url: 'https://nptel.ac.in' }
    ],
    dailyPlan: {
      concept: '15m: Intuition behind bias-variance, loss functions, or tree splits',
      practice: '20m: Train & cross-validate a Scikit-Learn model on tabular data',
      artifact: '10m: Log validation F1/RMSE score and confusion matrix findings'
    },
    miniTask: 'Build a student placement or house-price baseline regressor and compare Linear Regression vs Random Forest.'
  },
  dl_nlp: {
    resources: [
      { title: 'Fast.ai: Practical Deep Learning for Coders', type: 'Course • Free', url: 'https://course.fast.ai/' },
      { title: 'Andrej Karpathy: Neural Networks Zero to Hero', type: 'Video • Free', url: 'https://www.youtube.com/@AndrejKarpathy' },
      { title: 'Hugging Face NLP Course', type: 'Interactive • Free', url: 'https://huggingface.co/learn/nlp-course' }
    ],
    dailyPlan: {
      concept: '15m: Trace tensor shapes, gradients, or attention mechanism',
      practice: '20m: Run a PyTorch training loop or Hugging Face pipeline in Colab',
      artifact: '10m: Document hyperparameters and error cases in README'
    },
    miniTask: 'Run inference with a pretrained DistilBERT model to classify student feedback sentiment.'
  },
  genai: {
    resources: [
      { title: 'Google AI Studio / Gemini API Structured Output Docs', type: 'Docs • Free', url: 'https://ai.google.dev/' },
      { title: 'DeepLearning.AI Short Courses (RAG & Prompt Engg)', type: 'Course • Free', url: 'https://www.deeplearning.ai/short-courses/' },
      { title: 'LangChain & ChromaDB Quickstart Docs', type: 'Docs • Free', url: 'https://python.langchain.com/docs/' }
    ],
    dailyPlan: {
      concept: '15m: Chunking strategies, embeddings, or JSON responseSchema',
      practice: '20m: Test retrieval quality on 3 real B.Tech syllabus PDFs',
      artifact: '10m: Record prompt changes and hallucination edge cases'
    },
    miniTask: 'Build a CLI or Streamlit Q&A bot using Gemini API that cites exact page numbers from your OS textbook PDF.'
  },
  dsa_git: {
    resources: [
      { title: 'Striver’s A2Z DSA Sheet (TakeUForward)', type: 'Structured Sheet • Free', url: 'https://takeuforward.org/strivers-a2z-dsa-course/' },
      { title: 'Git & GitHub Crash Course (Kunal Kushwaha)', type: 'Video • Free', url: 'https://www.youtube.com/@KunalKushwaha' },
      { title: 'NeetCode 150 Roadmap', type: 'Practice • Free', url: 'https://neetcode.io/roadmap' }
    ],
    dailyPlan: {
      concept: '15m: Dry-run pattern (two-pointers, hashing, sliding window)',
      practice: '20m: Code clean solution with time/space complexity comments',
      artifact: '10m: Commit solution + pattern note to daily GitHub repo'
    },
    miniTask: 'Solve 3 Array/HashMap problems on LeetCode and open a proper Git branch + Pull Request on your practice repo.'
  },
  html_js: {
    resources: [
      { title: 'JavaScript.info — The Modern JS Tutorial', type: 'Guide • Free', url: 'https://javascript.info/' },
      { title: 'freeCodeCamp Responsive Web & JS Algorithms', type: 'Interactive • Free', url: 'https://www.freecodecamp.org/' },
      { title: 'MDN Web Docs: Asynchronous JavaScript', type: 'Docs • Free', url: 'https://developer.mozilla.org/' }
    ],
    dailyPlan: {
      concept: '15m: Closures, array map/filter/reduce, or async/await',
      practice: '20m: Build a small interactive widget fetching a live public API',
      artifact: '10m: Refactor messy DOM code into clean functions'
    },
    miniTask: 'Create a responsive GitHub Profile Finder using fetch() and async/await with proper loading & error states.'
  },
  react: {
    resources: [
      { title: 'React.dev Official Interactive Tutorial', type: 'Docs • Free', url: 'https://react.dev/learn' },
      { title: 'Chai aur React (Hitesh Choudhary - YouTube)', type: 'Video • Free', url: 'https://www.youtube.com/@chaiaurcode' },
      { title: 'Tailwind CSS Official Playground & Docs', type: 'Docs • Free', url: 'https://tailwindcss.com/docs' }
    ],
    dailyPlan: {
      concept: '15m: Component props, state lifting, or useEffect cleanup',
      practice: '20m: Build 1 reusable UI card/modal with Tailwind mobile classes',
      artifact: '10m: Test mobile viewport & commit component'
    },
    miniTask: 'Build a filterable College Hackathon Teammate Board in React with localStorage persistence.'
  },
  backend: {
    resources: [
      { title: 'Node.js & Express Full Course (freeCodeCamp)', type: 'Video • Free', url: 'https://www.freecodecamp.org/' },
      { title: 'Postman 30 Days of APIs for Developers', type: 'Interactive • Free', url: 'https://www.postman.com/student-program/' },
      { title: 'roadmap.sh/backend', type: 'Guide • Free', url: 'https://roadmap.sh/backend' }
    ],
    dailyPlan: {
      concept: '15m: HTTP status codes, middleware, or JWT auth flow',
      practice: '20m: Build & test 2 REST endpoints in Express + Postman',
      artifact: '10m: Export Postman collection JSON into your repo'
    },
    miniTask: 'Create an Express REST API for task bookmarks with input validation and proper 400/404 error responses.'
  },
  db: {
    resources: [
      { title: 'SQLBolt: Interactive SQL Lessons', type: 'Interactive • Free', url: 'https://sqlbolt.com/' },
      { title: 'PostgreSQL Tutorial (Supabase Docs)', type: 'Guide • Free', url: 'https://supabase.com/docs' },
      { title: 'CMU Intro to Database Systems (YouTube)', type: 'Lectures • Free', url: 'https://www.youtube.com/@CMUDatabaseGroup' }
    ],
    dailyPlan: {
      concept: '15m: Normalization, foreign keys, or indexing basics',
      practice: '20m: Write 3 multi-table JOIN queries on sample data',
      artifact: '10m: Draw ER diagram in markdown/Excalidraw'
    },
    miniTask: 'Design a 3-table PostgreSQL schema for students, hackathons, and team registrations.'
  },
  linux: {
    resources: [
      { title: 'OverTheWire: Bandit Linux Wargame', type: 'Interactive • Free', url: 'https://overthewire.org/wargames/bandit/' },
      { title: 'The Missing Semester of Your CS Education (MIT)', type: 'Lectures • Free', url: 'https://missing.csail.mit.edu/' },
      { title: 'Linux Journey', type: 'Guide • Free', url: 'https://linuxjourney.com/' }
    ],
    dailyPlan: {
      concept: '15m: Processes, permissions (chmod/chown), grep/awk/sed',
      practice: '20m: Complete 2 Bandit levels or write a bash log-parser',
      artifact: '10m: Add commands to personal CLI cheat-sheet'
    },
    miniTask: 'Write a bash script that monitors disk/RAM usage and alerts if memory exceeds 80%.'
  },
  net_sec: {
    resources: [
      { title: 'TryHackMe Pre-Security Free Rooms', type: 'Interactive • Free', url: 'https://tryhackme.com/' },
      { title: 'PortSwigger Web Security Academy', type: 'Labs • Free', url: 'https://portswigger.net/web-security' },
      { title: 'Computer Networking (Kunal Kushwaha)', type: 'Video • Free', url: 'https://www.youtube.com/@KunalKushwaha' }
    ],
    dailyPlan: {
      concept: '15m: DNS, TLS handshake, HTTP headers, or XSS/SQLi',
      practice: '20m: Inspect packets/headers or solve 1 PortSwigger lab',
      artifact: '10m: Document vulnerability root cause & mitigation'
    },
    miniTask: 'Inspect HTTPS headers of 3 websites using curl -I and identify security headers (CSP, HSTS).'
  },
  containers: {
    resources: [
      { title: 'Docker Official Getting Started Workshop', type: 'Hands-on • Free', url: 'https://docs.docker.com/get-started/' },
      { title: 'TechWorld with Nana: Docker & K8s Crash Course', type: 'Video • Free', url: 'https://www.youtube.com/@TechWorldwithNana' },
      { title: 'Play with Docker Classroom', type: 'Browser Lab • Free', url: 'https://training.play-with-docker.com/' }
    ],
    dailyPlan: {
      concept: '15m: Images vs containers, layers, volumes, bridge networks',
      practice: '20m: Write a multi-stage Dockerfile & shrink image size',
      artifact: '10m: Document docker-compose commands in README'
    },
    miniTask: 'Containerize a Python FastAPI app so it runs cleanly with a single docker compose up command.'
  },
  aws: {
    resources: [
      { title: 'AWS Skill Builder (Free Digital Training)', type: 'Interactive • Free', url: 'https://explore.skillbuilder.aws/' },
      { title: 'Google Cloud Skills Boost (Arcade Free Tier)', type: 'Labs • Free', url: 'https://www.cloudskillsboost.google/' },
      { title: 'FreeCodeCamp AWS Cloud Practitioner Video', type: 'Video • Free', url: 'https://www.freecodecamp.org/' }
    ],
    dailyPlan: {
      concept: '15m: IAM least privilege, VPC subnets, S3 lifecycle',
      practice: '20m: Configure a static site or serverless function in sandbox',
      artifact: '10m: Sketch cloud architecture diagram'
    },
    miniTask: 'Deploy a static portfolio or API endpoint on a free cloud tier with proper IAM role scoping.'
  },
  core_cs: {
    resources: [
      { title: 'Gate Smashers (OS, DBMS, CN Playlists)', type: 'Video • Free', url: 'https://www.youtube.com/@GateSmashers' },
      { title: 'NPTEL Operating Systems & DBMS', type: 'Lectures • Free', url: 'https://nptel.ac.in/' },
      { title: 'OSTEP: Operating Systems Three Easy Pieces', type: 'Free Book • Free', url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/' }
    ],
    dailyPlan: {
      concept: '15m: Deadlocks, ACID transactions, or TCP congestion control',
      practice: '20m: Solve 5 interview/GATE PYQs on today’s subtopic',
      artifact: '10m: Condense formulas into 1-page revision sheet'
    },
    miniTask: 'Simulate Banker’s Deadlock Avoidance algorithm in Python/C++ with sample process matrices.'
  },
  sys_design: {
    resources: [
      { title: 'System Design Primer (GitHub Open Source)', type: 'Guide • Free', url: 'https://github.com/donnemartin/system-design-primer' },
      { title: 'Gaurav Sen System Design Playlist', type: 'Video • Free', url: 'https://www.youtube.com/@gkcs' },
      { title: 'Refactoring Guru: Design Patterns in Plain English', type: 'Visual Guide • Free', url: 'https://refactoring.guru/design-patterns' }
    ],
    dailyPlan: {
      concept: '15m: Caching, load balancing, or Strategy/Observer patterns',
      practice: '20m: Design classes for a Parking Lot or URL Shortener',
      artifact: '10m: Sketch sequence diagram in Excalidraw'
    },
    miniTask: 'Write clean class interfaces for a Rate Limiter or Splitwise expense-sharing module.'
  }
};

// ============================================================================
// 3. BLOCK 4 SEED: STAGE-MATCHED BUILD & SHOWCASE PROJECTS
// ============================================================================

const PROJECT_IDEAS_SEED = {
  class10: [
    {
      id: 'proj-c10-1',
      title: 'Interactive Geometry & Physics Sketchbook (Python + Hand-Drawn Art)',
      difficulty: 'Beginner • 6 hrs',
      tags: ['Python Turtle', 'Visual Design', 'Physics'],
      whyItFits: 'Blends your love for drawing and mathematics into a live visual simulation you can demo at school science fairs.',
      steps: [
        'Sketch 3 geometric/physics concepts (pendulum, parabolic trajectory, golden spiral) on paper.',
        'Code interactive sliders in Python (matplotlib / p5.js / Colab) so users can change angles and gravity.',
        'Export GIFs of your animations and write a beginner-friendly README explaining the math.'
      ]
    },
    {
      id: 'proj-c10-2',
      title: 'UCEED-Style Everyday Object Redesign Case Study',
      difficulty: 'Beginner • 5 hrs',
      tags: ['Product Design', 'Problem Solving', 'Portfolio'],
      whyItFits: 'Builds an early IIT Bombay UCEED / NID design thinking portfolio right after Class 10.',
      steps: [
        'Pick an everyday student item (school bag, tiffin box, or study lamp) and interview 3 classmates on pain points.',
        'Draw 3 annotated orthographic & isometric sketches showing your ergonomic improvements.',
        'Compile into a clean 4-page visual PDF/webpage.'
      ]
    },
    {
      id: 'proj-c10-3',
      title: 'Hyderabad Metro & Bus Route Carbon-Saver Calculator',
      difficulty: 'Beginner-Plus • 8 hrs',
      tags: ['Python', 'Data', 'Civic Tech'],
      whyItFits: 'Applies Class 10 coordinate/distance math and basic Python to a real Hyderabad civic problem.',
      steps: [
        'Create a small JSON/CSV of 15 major Hyderabad Metro stations and distances.',
        'Write a Python program that compares Metro vs bike travel time, fare, and CO2 saved.',
        'Add ASCII/Matplotlib bar charts comparing weekly savings.'
      ]
    }
  ],
  inter: [
    {
      id: 'proj-int-1',
      title: 'PCM Mock Test Mistake Analyzer & Formula Flashcard Generator',
      difficulty: 'Intermediate • 7 hrs',
      tags: ['Python', 'Exam Prep', 'Data'],
      whyItFits: 'Directly improves your JEE / TG EAPCET accuracy while teaching you data analysis.',
      steps: [
        'Log your last 5 mock test scores by chapter and error type in a CSV.',
        'Write a Python script that highlights your top 3 score-leak chapters automatically.',
        'Generate targeted 15-minute daily revision cards.'
      ]
    },
    {
      id: 'proj-int-2',
      title: '2D Physics Optics & Projectile Sandbox',
      difficulty: 'Intermediate • 8 hrs',
      tags: ['Physics', 'Simulation', 'HTML5 Canvas'],
      whyItFits: 'Turns Class 11–12 ray optics and mechanics equations into a visual sandbox.',
      steps: [
        'Implement Snell’s Law and lens refraction formulas in JavaScript or Python.',
        'Allow dragging lenses and mirrors to see real-time focal convergence.',
        'Host on GitHub Pages with clear physics derivations.'
      ]
    },
    {
      id: 'proj-int-3',
      title: 'IIIT-H UGEE Logical & Linguistic Puzzle Trainer',
      difficulty: 'Beginner • 5 hrs',
      tags: ['Logic', 'Python', 'Web'],
      whyItFits: 'Sharpens pattern recognition for IIIT Hyderabad UGEE and Olympiads.',
      steps: [
        'Curate 25 sequence, spatial rotation, and deduction puzzles.',
        'Build a timed CLI or web quiz with step-by-step hints.',
        'Track accuracy per puzzle category.'
      ]
    }
  ],
  btech: [
    {
      id: 'proj-bt-1',
      title: 'CampusNotes RAG — Citations-Backed B.Tech Lecture Assistant',
      difficulty: 'Intermediate • 10 hrs',
      tags: ['Python', 'Gemini API', 'RAG', 'Streamlit'],
      whyItFits: 'Solves exam prep for CSE students while proving real LLM + vector retrieval engineering.',
      steps: [
        'Parse JNTUH / autonomous B.Tech OS & DBMS PDFs into overlapping 500-token chunks.',
        'Embed chunks and query Gemini API with strict citation prompts (page + section number).',
        'Deploy a clean Streamlit UI with sample PDFs and architecture diagram in README.'
      ]
    },
    {
      id: 'proj-bt-2',
      title: 'Hyderabad Transit & Commute Crowd Predictor',
      difficulty: 'Intermediate • 12 hrs',
      tags: ['Python', 'Scikit-Learn', 'FastAPI'],
      whyItFits: 'Demonstrates end-to-end tabular ML, feature engineering, and API deployment.',
      steps: [
        'Assemble time-of-day, weather, and event calendar features for Hyderabad tech corridors.',
        'Train and compare Gradient Boosting vs Random Forest with cross-validation metrics.',
        'Expose predictions via FastAPI with interactive Swagger docs.'
      ]
    },
    {
      id: 'proj-bt-3',
      title: 'HackSquad — Skill-Matched Hackathon Teammate Finder',
      difficulty: 'Intermediate • 14 hrs',
      tags: ['React', 'Tailwind', 'Full-Stack'],
      whyItFits: 'Great full-stack portfolio piece built specifically for SIH and Hack2skill participants.',
      steps: [
        'Design student skill tags (Frontend, ML, Pitching, UI) and project problem cards.',
        'Build real-time compatibility scoring and team invite flows.',
        'Deploy live on Vercel with mobile-first responsive UI.'
      ]
    }
  ],
  final: [
    {
      id: 'proj-fn-1',
      title: 'Production Multi-Agent Code Review & PR Security Auditor',
      difficulty: 'Advanced • 16 hrs',
      tags: ['Gemini Structured JSON', 'GitHub Actions', 'TypeScript'],
      whyItFits: 'Stands out immediately in SDE-1 and AI Engineer interviews with real CI/CD integration.',
      steps: [
        'Build a GitHub Action webhook that fetches PR diffs on every pull request.',
        'Use Gemini structured JSON output to flag SQL injection, N+1 queries, and missing edge tests.',
        'Post inline review comments automatically with benchmark latency metrics.'
      ]
    },
    {
      id: 'proj-fn-2',
      title: 'Distributed Rate-Limited URL & Analytics Engine',
      difficulty: 'Advanced • 15 hrs',
      tags: ['Node.js/Go', 'Redis', 'PostgreSQL', 'Docker'],
      whyItFits: 'Covers 80% of SDE-1 Low-Level & System Design interview talking points.',
      steps: [
        'Implement Token Bucket rate limiting in Redis and base62 short-code generation.',
        'Add async click-stream analytics and Docker Compose setup.',
        'Load-test with k6 and publish throughput benchmarks in README.'
      ]
    },
    {
      id: 'proj-fn-3',
      title: 'Domain-Specific Telugu/Hindi Voice Study Tutor',
      difficulty: 'Intermediate • 12 hrs',
      tags: ['Web Speech API', 'Gemini Flash', 'React'],
      whyItFits: 'Demonstrates multimodal voice accessibility and low-latency prompt engineering.',
      steps: [
        'Integrate browser SpeechRecognition for Telugu/Hindi/English voice queries.',
        'Ground explanations in structured NCERT/engineering concept JSON.',
        'Deploy responsive PWA installable on Android phones.'
      ]
    }
  ]
};

const GITHUB_CHECKLIST_ITEMS = [
  { id: 'gh-1', label: 'Clear 1-line problem statement + live demo GIF/screenshot at top of README' },
  { id: 'gh-2', label: 'Architecture flow diagram showing input -> processing -> output' },
  { id: 'gh-3', label: '3-command Quickstart setup (clone, install, run) tested on a fresh folder' },
  { id: 'gh-4', label: 'Zero hardcoded API keys (.env.example provided + .gitignore configured)' },
  { id: 'gh-5', label: 'Quantified results or learnings section ("What I improved / next steps")' }
];

// ============================================================================
// 4. 16 OFFLINE-READY STAGE-AWARE OPPORTUNITIES (SEED RAG DATA)
// ============================================================================

const OPPORTUNITIES_SEED = [
  // Class 10 & Inter Opportunities
  {
    id: 'opp-c10-1',
    title: 'IOQM — Indian Olympiad Qualifier in Mathematics',
    organizer: 'MTA (I) & HBCSE (TIFR)',
    category: 'Olympiad',
    stages: ['class10', 'inter'],
    daysLeft: 3,
    deadlineLabel: 'Dec 7, 2026',
    location: 'Hyderabad Test Centers',
    eligibility: 'Class 8, 9, 10, 11 & 12 Students',
    tracks: ['mpc_design_cs', 'mec_fintech', 'inter_engineering_ai'],
    requiredSkills: ['math_logic'],
    stipendOrPrize: 'National Certificate + Path to INMO & International Math Olympiad',
    summary: 'India’s premier mathematical problem-solving contest—recognizes creative logical thinking far beyond school textbooks.',
    prepTip: 'Focus on Number Theory, Combinatorics, and Geometry from past IOQM papers; attempt all 2-mark and 3-mark integer questions carefully.'
  },
  {
    id: 'opp-c10-2',
    title: 'IIT Bombay UCEED / Design Thinking Junior Workshop & Contest',
    organizer: 'IDC School of Design / Design Clubs',
    category: 'Workshop',
    stages: ['class10', 'inter'],
    daysLeft: 6,
    deadlineLabel: 'Dec 10, 2026',
    location: 'Online + Hyderabad Design Hub',
    eligibility: 'Class 10–12 Students interested in Science + Art/Design',
    tracks: ['mpc_design_cs', 'bipc_compbio'],
    requiredSkills: ['visual_design', 'math_logic'],
    stipendOrPrize: 'Portfolio Review by IIT Design Mentors + Merit Badge',
    summary: 'Hands-on visual spatial reasoning, product sketching, and human-centered design sprint tailored for creative STEM students.',
    prepTip: 'Practice 15-minute perspective sketches of everyday objects and solve 10 spatial rotation puzzles.'
  },
  {
    id: 'opp-c10-3',
    title: 'DST INSPIRE Science & Innovation Camp (Telangana Chapter)',
    organizer: 'Dept. of Science & Technology (Govt. of India)',
    category: 'Scholarship',
    stages: ['class10', 'inter'],
    daysLeft: 12,
    deadlineLabel: 'Dec 16, 2026',
    location: 'University of Hyderabad / IICT Hyd',
    eligibility: 'Top Class 10 Scorers entering Class 11 Science (MPC/BiPC)',
    tracks: ['mpc_design_cs', 'bipc_compbio', 'inter_engineering_ai'],
    requiredSkills: ['sci_found', 'math_logic'],
    stipendOrPrize: 'Full Camp Sponsorship + Lab Mentorship with Bhatnagar Awardees',
    summary: '5-day residential/day science immersion in Hyderabad labs exposing Class 11 students to real research in physics, chemistry, and biology.',
    prepTip: 'Write a crisp 150-word note on one science phenomenon you want to experiment with.'
  },
  {
    id: 'opp-c10-4',
    title: 'NSEP / NSEB — National Standard Examinations in Physics & Biology',
    organizer: 'IAPT & HBCSE',
    category: 'Olympiad',
    stages: ['class10', 'inter'],
    daysLeft: 18,
    deadlineLabel: 'Dec 22, 2026',
    location: 'Telangana & Pan-India Centers',
    eligibility: 'Class 10 (advanced) & Class 11–12 Students',
    tracks: ['mpc_design_cs', 'bipc_compbio', 'inter_engineering_ai'],
    requiredSkills: ['sci_found', 'bio_sys'],
    stipendOrPrize: 'Top 1% National Merit Certificate + Direct Research Camp Invites',
    summary: 'First stage of the International Science Olympiads; builds rock-solid conceptual clarity for JEE, NEET, and IISER.',
    prepTip: 'Solve conceptual multi-correct questions from NCERT Class 11 foundations without rushing.'
  },
  {
    id: 'opp-c10-5',
    title: 'TCS InQuizitive & Young Innovators Ideathon (Hyderabad)',
    organizer: 'Tata Consultancy Services',
    category: 'Ideathon',
    stages: ['class10', 'inter'],
    daysLeft: 9,
    deadlineLabel: 'Dec 13, 2026',
    location: 'Gachibowli, Hyderabad',
    eligibility: 'Class 9–12 Students (Individual or Team of 2)',
    tracks: ['mpc_design_cs', 'mec_fintech', 'inter_engineering_ai'],
    requiredSkills: ['python_c10', 'visual_design'],
    stipendOrPrize: '₹50,000 Tech Gadgets + TCS Innovation Lab Visit',
    summary: 'Interactive tech quiz and problem-solving ideathon introducing school & junior college students to AI, sustainability, and design.',
    prepTip: 'Read recent Indian space (ISRO), AI, and digital public infrastructure milestones.'
  },
  {
    id: 'opp-c10-6',
    title: 'IIIT Hyderabad UGEE & Olympiad Admission Info & Mock Sprint',
    organizer: 'IIIT Hyderabad Outreach',
    category: 'Workshop',
    stages: ['inter'],
    daysLeft: 15,
    deadlineLabel: 'Dec 19, 2026',
    location: 'Gachibowli, Hyderabad / Online',
    eligibility: 'Class 11 & 12 MPC Students',
    tracks: ['inter_engineering_ai', 'mpc_design_cs'],
    requiredSkills: ['math_logic', 'exam_temp'],
    stipendOrPrize: 'Direct Pathway to Dual-Degree B.Tech + MS by Research at IIIT-H',
    summary: 'Understand the SUPR + REAP aptitude format used by IIIT Hyderabad to admit research-oriented CSE students.',
    prepTip: 'Practice linguistic/logical deduction puzzles alongside Class 11–12 Calculus.'
  },

  // B.Tech & Final Year Opportunities
  {
    id: 'opp-1',
    title: 'Hack2skill GenAI Buildathon — Hyderabad Edition',
    organizer: 'Hack2skill & ACE Engineering College',
    category: 'Hackathon',
    stages: ['btech', 'final'],
    daysLeft: 3,
    deadlineLabel: 'Dec 7, 2026',
    location: 'Hyderabad (Hybrid)',
    eligibility: 'All B.Tech Years (1st–4th Yr)',
    tracks: ['aiml', 'fullstack', 'final_placement'],
    requiredSkills: ['python', 'genai', 'react'],
    stipendOrPrize: '₹1,50,000 Prize Pool + Fast-Track Interviews',
    summary: '36-hour hands-on buildathon solving real student & civic problems using LLMs, RAG, and full-stack prototypes.',
    prepTip: 'Build a working 2-screen prototype with a live demo video; judges prioritize working user flow over complex slides.'
  },
  {
    id: 'opp-2',
    title: 'Smart India Hackathon (SIH) Internal Campus Selection',
    organizer: 'Ministry of Education Innovation Cell',
    category: 'Hackathon',
    stages: ['btech', 'final'],
    daysLeft: 11,
    deadlineLabel: 'Dec 15, 2026',
    location: 'On-Campus (Hyderabad)',
    eligibility: 'B.Tech 1st–4th Year (6-member team, min 1 female)',
    tracks: ['aiml', 'fullstack', 'cloud', 'final_placement'],
    requiredSkills: ['python', 'html_js', 'react', 'backend'],
    stipendOrPrize: '₹1,00,000 per Problem Statement + National Recognition',
    summary: 'India’s biggest open innovation model where student teams solve real ministry & industry problem statements.',
    prepTip: 'Pick a software problem statement early, prepare a 6-slide PPT with architecture + tech stack, and form your squad now.'
  },
  {
    id: 'opp-3',
    title: 'IIIT Hyderabad Summer Research Internship (SRIP)',
    organizer: 'IIIT Hyderabad (CVIT / LTRC / KCIS Labs)',
    category: 'Internship',
    stages: ['btech'],
    daysLeft: 19,
    deadlineLabel: 'Dec 23, 2026',
    location: 'Gachibowli, Hyderabad',
    eligibility: '2nd & 3rd Year B.Tech CSE/ECE (CGPA 7.5+)',
    tracks: ['aiml', 'cloud'],
    requiredSkills: ['python', 'math_ml', 'dl_nlp'],
    stipendOrPrize: '₹10,000–15,000/month + Research Publication Opportunity',
    summary: '8-week intensive summer research internship right in Hyderabad working alongside IIIT-H faculty and PhD scholars.',
    prepTip: 'Highlight 1–2 Python/ML GitHub projects and write a focused 200-word Statement of Purpose tailored to a lab.'
  },
  {
    id: 'opp-4',
    title: 'Google Summer of Code (GSoC) — Early Contributor Warmup',
    organizer: 'Google Open Source',
    category: 'Internship',
    stages: ['btech', 'final'],
    daysLeft: 28,
    deadlineLabel: 'Jan 2, 2027',
    location: 'Remote (Global)',
    eligibility: '18+ University Students (2nd/3rd Year sweet spot)',
    tracks: ['fullstack', 'aiml', 'cloud', 'final_placement'],
    requiredSkills: ['dsa_git', 'python', 'html_js', 'react', 'linux'],
    stipendOrPrize: '$1,500 – $3,000 USD Stipend + Google Mentorship',
    summary: 'Contribute code to open-source organizations over summer. Starting small PRs in Dec–Jan gives a 4x selection edge.',
    prepTip: 'Filter past GSoC orgs by Python/JS, set up one repo locally, and fix 2 "good-first-issue" bugs this month.'
  },
  {
    id: 'opp-5',
    title: 'Reliance Foundation Undergraduate Scholarship',
    organizer: 'Reliance Foundation',
    category: 'Scholarship',
    stages: ['btech'],
    daysLeft: 9,
    deadlineLabel: 'Dec 13, 2026',
    location: 'Pan-India (Online Aptitude)',
    eligibility: '1st & 2nd Year Full-Time UG Students',
    tracks: ['aiml', 'fullstack', 'cloud'],
    requiredSkills: ['dsa_git', 'python'],
    stipendOrPrize: 'Up to ₹2,00,000 Grant + Alumni Mentorship Network',
    summary: 'Supports meritorious Indian undergraduates pursuing degrees in engineering and technology with financial aid and workshops.',
    prepTip: 'Practice quantitative & logical aptitude tests (60 mins) and prepare two crisp essays on your career vision.'
  },
  {
    id: 'opp-6',
    title: 'Adobe GenSolve Innovation Challenge',
    organizer: 'Adobe India',
    category: 'Ideathon',
    stages: ['btech', 'final'],
    daysLeft: 6,
    deadlineLabel: 'Dec 10, 2026',
    location: 'Online + Bengaluru Finale',
    eligibility: 'B.Tech 2nd, 3rd & 4th Year Students across India',
    tracks: ['aiml', 'fullstack', 'final_placement'],
    requiredSkills: ['python', 'genai', 'math_ml'],
    stipendOrPrize: '₹2,00,000 + Adobe Pre-Placement Interview (PPI)',
    summary: 'Solve creative document intelligence and generative media challenges using computer vision and LLMs.',
    prepTip: 'Focus on clean edge-case handling and clear visual before/after comparisons in Round 1.'
  },
  {
    id: 'opp-7',
    title: 'Flipkart GRiD — Software Development & AI Track',
    organizer: 'Flipkart',
    category: 'Hackathon',
    stages: ['btech', 'final'],
    daysLeft: 16,
    deadlineLabel: 'Dec 20, 2026',
    location: 'Online (Pan-India)',
    eligibility: 'B.Tech All Years (Teams of 1–3)',
    tracks: ['fullstack', 'aiml', 'cloud', 'final_placement'],
    requiredSkills: ['dsa_git', 'html_js', 'react', 'backend', 'core_cs'],
    stipendOrPrize: '₹1,50,000 + SDE Internship / PPO Opportunities',
    summary: 'Flipkart’s flagship engineering campus challenge testing CS fundamentals, system thinking, and rapid prototyping.',
    prepTip: 'Brush up on OS, DBMS, OOPs, and medium array/tree DSA for the Level 1 E-Commerce Tech Quiz.'
  },
  {
    id: 'opp-8',
    title: 'IIT Madras Summer Fellowship Programme (SFP)',
    organizer: 'IIT Madras',
    category: 'Internship',
    stages: ['btech'],
    daysLeft: 24,
    deadlineLabel: 'Dec 28, 2026',
    location: 'Chennai (On-Campus)',
    eligibility: '2nd & 3rd Year B.Tech Students (Non-IIT)',
    tracks: ['aiml', 'cloud'],
    requiredSkills: ['python', 'math_ml', 'linux'],
    stipendOrPrize: '₹6,000/month + IITM Hostel & Lab Access',
    summary: '2-month summer research immersion designed specifically for non-IIT engineering students to gain research exposure.',
    prepTip: 'Maintain strong semester CGPA and attach a mini-project report showing independent problem-solving.'
  },
  {
    id: 'opp-10',
    title: 'T-Hub Hyderabad Student Startup Ideathon',
    organizer: 'T-Hub & Telangana State Innovation Cell',
    category: 'Ideathon',
    stages: ['inter', 'btech', 'final'],
    daysLeft: 5,
    deadlineLabel: 'Dec 9, 2026',
    location: 'Raidurg, Hyderabad',
    eligibility: 'Telangana College & Junior College Innovators',
    tracks: ['fullstack', 'aiml', 'inter_engineering_ai', 'final_placement'],
    requiredSkills: ['react', 'genai', 'python_c10'],
    stipendOrPrize: '₹75,000 Seed Grant + T-Hub Incubation Mentorship',
    summary: 'Pitch tech-enabled solutions for healthcare, agritech, or edtech right at Hyderabad’s premier innovation hub.',
    prepTip: 'Interview 5 real users on campus to validate your problem before pitching—judges love real user quotes.'
  },
  {
    id: 'opp-13',
    title: 'FOSS United Hyderabad Monthly Build & Patch Day',
    organizer: 'FOSS United Hyderabad Chapter',
    category: 'Workshop',
    stages: ['btech', 'final'],
    daysLeft: 8,
    deadlineLabel: 'Dec 12, 2026',
    location: 'Hitech City, Hyderabad',
    eligibility: 'Open to All College Students (Beginner Friendly)',
    tracks: ['fullstack', 'cloud', 'aiml', 'final_placement'],
    requiredSkills: ['dsa_git', 'python', 'linux'],
    stipendOrPrize: 'Open-Source Mentorship + Networking with Hyd Engineers',
    summary: 'Friendly Saturday open-source sprint where mentors help students make their first real pull requests.',
    prepTip: 'Bring your laptop with Git and Linux/WSL configured; great low-pressure way to meet local mentors.'
  }
];

// ============================================================================
// 5. TWO COMPLETE DEMO PRESETS (ANANYA CLASS 10 + RAHUL 2ND YR B.TECH CSE)
// ============================================================================

const DEMO_PRESETS = {
  ananya_c10: {
    onboarded: true,
    stage: 'class10',
    name: 'Ananya',
    college: 'St. Ann’s High School, Hyderabad',
    year: 'Class 10 Completed',
    branch: 'Exploring Stream (Loves Science, Drawing & Maths)',
    skills: ['Visual Sketching & Art', 'Class 10 Maths & Geometry', 'Curious about Coding'],
    interests: ['Science & Physics', 'Drawing & Design', 'AI & Robotics'],
    hoursPerWeek: 8,
    learningStyle: 'Visual sketches + hands-on experiments',
    goalClarity: 'No idea which stream to pick after Class 10',
    blocker: "Don't know whether to pick MPC, BiPC, or Design—and where to start",
    selectedTrack: 'mpc_design_cs',
    focusNote: 'MPC + Computational Design & AI (Keeps IIT, IIIT-H & UCEED Open)',
    completedMilestones: ['c10-s1'],
    skillLevels: {
      math_logic: 3.0,
      python_c10: 2.2,
      visual_design: 3.5,
      sci_found: 2.6
    },
    completedSkillTasks: ['visual_design'],
    completedGithubChecks: ['gh-1', 'gh-2'],
    reminders: ['opp-c10-1', 'opp-c10-2'],
    weeklyPlan: [
      {
        id: 'w-mon',
        day: 'Mon',
        category: 'Learn (45m)',
        title: 'Maths & Logic: Solve 3 IOQM visual geometry puzzles on AoPS',
        duration: '45m',
        done: true
      },
      {
        id: 'w-tue',
        day: 'Tue',
        category: 'Learn (45m)',
        title: 'Python Visuals: Draw a parametric spiral using Python Turtle in Colab',
        duration: '45m',
        done: true
      },
      {
        id: 'w-wed',
        day: 'Wed',
        category: 'Project Step',
        title: 'Visual Math Sketchbook: Sketch 2 parabola & optics diagrams',
        duration: '1h',
        done: false
      },
      {
        id: 'w-thu',
        day: 'Thu',
        category: 'Opportunity',
        title: 'Register for IOQM Maths Olympiad & download sample paper (closes in 3d)',
        duration: '45m',
        done: false
      },
      {
        id: 'w-fri',
        day: 'Fri',
        category: 'Learn (45m)',
        title: 'Physics Lab: Run PhET Projectile Motion simulation & log angles',
        duration: '45m',
        done: false
      },
      {
        id: 'w-sat',
        day: 'Sat',
        category: 'Project Step',
        title: 'Combine hand-drawn sketch + Python plot into 1 portfolio page',
        duration: '1.5h',
        done: false
      },
      {
        id: 'w-sun',
        day: 'Sun',
        category: 'Parent & Mentor Sync',
        title: 'Review stream comparison (MPC + Design vs BiPC) with parents',
        duration: '45m',
        done: false
      }
    ],
    proposals: [
      {
        id: 'prop-c10-1',
        status: 'pending',
        badge: 'Stream & Olympiad Fit',
        title: 'Add 3-Day IOQM + UCEED Spatial Puzzle Sprint before Dec 7',
        rationale: 'Your combination of strong Maths (3.0/5) and Drawing (3.5/5) gives you a 92% fit for IOQM and IIT UCEED Design.',
        impact: 'Adds a 3-day warm-up milestone + boosts Logical Reasoning (+0.4)',
        actionType: 'add_milestone',
        payload: {
          id: 'c10-s-ioqm',
          horizon: 'short',
          type: 'Exam / Olympiad',
          title: '3-Day IOQM & Spatial Design Warm-Up Set (15 Puzzles)',
          effort: '3 hrs',
          skillBoost: { math_logic: 0.4, visual_design: 0.3 },
          description: 'Solve 5 geometry, 5 combinatorics, and 5 spatial folding puzzles with parent/mentor review.'
        }
      },
      {
        id: 'prop-c10-2',
        status: 'pending',
        badge: 'Keep Doors Open',
        title: 'Lock "MPC + Design + Python" instead of dropping Maths',
        rationale: 'Choosing MPC with Computer Science & sketching keeps Engineering (IIT/IIIT-H), Product Design (UCEED), and AI open—whereas dropping Maths closes tech paths early.',
        impact: 'Confirms MPC + Computational Design as primary 2-year Intermediate roadmap',
        actionType: 'set_focus_note',
        payload: 'MPC + Computational Design & AI (IIT / IIIT-H / UCEED Track)'
      }
    ],
    chatHistory: [
      {
        id: 'c10-welcome',
        sender: 'agent',
        text: "Namaste Ananya! 👋 Finishing Class 10 is an exciting starting line. Because you love Science & Drawing and are strong in Maths, **MPC + Computational Design & AI** is a 94% match—it lets you combine visual creativity with coding and engineering instead of choosing just one! Notice **IOQM Maths Olympiad** closes in 3 days—want a gentle 3-day prep plan?"
      }
    ]
  },

  rahul_btech: {
    onboarded: true,
    stage: 'btech',
    name: 'Rahul',
    college: 'ACE Engineering College, Hyderabad',
    year: '2nd Year B.Tech CSE',
    branch: 'B.Tech Computer Science & Engineering',
    skills: ['Python (Basic)', 'C / C++', 'HTML / CSS'],
    interests: ['AI/ML', 'Web/App Dev'],
    hoursPerWeek: 10,
    learningStyle: 'Building projects',
    goalClarity: 'Interested in AI/ML, unsure what to build or where to find internships',
    blocker: "Don't know which projects to build or where to find hackathons & internships",
    selectedTrack: 'aiml',
    focusNote: 'AI / ML & GenAI Engineer (Hyderabad Summer Research & Hackathon Track)',
    completedMilestones: ['ai-s1'],
    skillLevels: {
      python: 2.5,
      math_ml: 1.5,
      dl_nlp: 1.0,
      genai: 2.2,
      dsa_git: 2.0
    },
    completedSkillTasks: ['python'],
    completedGithubChecks: ['gh-1', 'gh-3', 'gh-4'],
    reminders: ['opp-1', 'opp-3'],
    weeklyPlan: [
      {
        id: 'w-mon',
        day: 'Mon',
        category: 'Learn (45m)',
        title: 'GenAI & RAG: Chunking & Structured JSON with Gemini API',
        duration: '45m',
        done: true
      },
      {
        id: 'w-tue',
        day: 'Tue',
        category: 'Learn (45m)',
        title: 'Python Pandas: Clean Kaggle dataset & plot top insights',
        duration: '45m',
        done: true
      },
      {
        id: 'w-wed',
        day: 'Wed',
        category: 'Project Step',
        title: 'CampusNotes RAG: Connect PDF parser to Gemini Q&A endpoint',
        duration: '1.5h',
        done: false
      },
      {
        id: 'w-thu',
        day: 'Thu',
        category: 'Opportunity',
        title: 'Register team for Hack2skill GenAI Buildathon (closes in 3d)',
        duration: '45m',
        done: false
      },
      {
        id: 'w-fri',
        day: 'Fri',
        category: 'Learn (45m)',
        title: 'DSA + Git: Solve 2 Array/HashMap problems & open clean PR',
        duration: '45m',
        done: false
      },
      {
        id: 'w-sat',
        day: 'Sat',
        category: 'Project Step',
        title: 'Add Streamlit UI + architecture diagram to CampusNotes RAG',
        duration: '2.5h',
        done: false
      },
      {
        id: 'w-sun',
        day: 'Sun',
        category: 'Review & Prep',
        title: 'Shortlist 2 labs for IIIT-H Summer Research Internship (SRIP)',
        duration: '1h',
        done: false
      }
    ],
    proposals: [
      {
        id: 'prop-bt-1',
        status: 'pending',
        badge: '3-Day Deadline Alert',
        title: 'Turn "CampusNotes RAG" into your Hack2skill Buildathon Entry',
        rationale: 'Hack2skill GenAI Buildathon closes in 3 days (91% fit). Shipping your PDF study assistant gives you a live demo before Dec 7.',
        impact: 'Adds Buildathon MVP milestone + boosts GenAI skill (+0.6)',
        actionType: 'add_milestone',
        payload: {
          id: 'ai-s-hack',
          horizon: 'short',
          type: 'Project',
          title: 'Hack2skill GenAI Buildathon 3-Day Working Prototype',
          effort: '6 hrs',
          skillBoost: { genai: 0.6 },
          description: 'Package CampusNotes RAG with a 90-second demo video and submit on Hack2skill.'
        }
      },
      {
        id: 'prop-bt-2',
        status: 'pending',
        badge: 'Focus Optimization',
        title: 'Prioritize "Applied GenAI & Full-Stack AI Builder" for Next 6 Weeks',
        rationale: 'With 10 hrs/week in 2nd year, shipping working LLM web apps lands hackathons and startup internships faster than pure math theory.',
        impact: 'Sequences GenAI + Python projects ahead of heavy PyTorch theory',
        actionType: 'set_focus_note',
        payload: 'Applied GenAI & Full-Stack AI Builder'
      }
    ],
    chatHistory: [
      {
        id: 'bt-welcome',
        sender: 'agent',
        text: "Hey Rahul! 👋 You're in 2nd-year B.Tech CSE at ACE Engineering College with 10 hrs/week—the exact sweet spot to build real projects before 3rd-year placements. **Hack2skill GenAI Buildathon** closes in 3 days (91% fit with your Python + GenAI progress). Want a 3-day prep sprint?"
      }
    ]
  }
};

// ============================================================================
// 6. GEMINI API CLIENT WITH GROUNDED SEED RAG & STRUCTURED JSON FALLBACKS
// ============================================================================

async function callGeminiWithRAG({ apiKey, promptType, userPrompt, language, profile, currentTrack, skillGaps, stageOpportunities }) {
  const cleanKey = (apiKey || '').trim();
  if (!cleanKey) return null;

  // Lightweight RAG: retrieve top matching tracks, resources, and opportunities from seed data
  const ragContext = {
    studentProfile: {
      name: profile.name,
      stage: profile.stage,
      year: profile.year,
      college: profile.college,
      hoursPerWeek: profile.hoursPerWeek,
      skills: profile.skills,
      interests: profile.interests,
      selectedTrack: currentTrack.title,
      focusNote: profile.focusNote
    },
    skillGaps: skillGaps.map((s) => ({ skill: s.name, current: s.current, target: s.target, gap: s.gap })),
    topSeedOpportunities: stageOpportunities.slice(0, 4).map((o) => ({
      title: o.title,
      category: o.category,
      daysLeft: o.daysLeft,
      eligibility: o.eligibility,
      fitScore: o.fitScore
    })),
    alternativePathway: currentTrack.alternativeTrack
  };

  const langInstruction =
    language === 'Telugu'
      ? 'Respond in warm, natural Telugu (using Telugu script mixed with standard English tech/exam terms like MPC, Python, JEE, Hackathon).'
      : language === 'Hindi'
      ? 'Respond in warm, natural Hindi (Devanagari script mixed with standard English tech/exam terms like MPC, Python, JEE, Hackathon).'
      : 'Respond in clear, encouraging, honest English.';

  const systemInstruction = `You are PathPilot, a personal AI Career OS mentor for Indian students (Class 10 to Final Year B.Tech).
Tone: friendly, calm, encouraging, honest, never overclaims, never scolds.
Always ground your answer strictly in the student's live JSON profile and retrieved seed RAG context below.
${langInstruction}
RAG Context: ${JSON.stringify(ragContext)}`;

  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(cleanKey)}`;

    const body = {
      systemInstruction: { parts: [{ text: systemInstruction }] },
      contents: [{ role: 'user', parts: [{ text: userPrompt }] }]
    };

    if (promptType === 'weekly_plan') {
      body.generationConfig = {
        responseMimeType: 'application/json',
        responseSchema: {
          type: 'ARRAY',
          items: {
            type: 'OBJECT',
            properties: {
              day: { type: 'STRING' },
              category: { type: 'STRING' },
              title: { type: 'STRING' },
              duration: { type: 'STRING' }
            },
            required: ['day', 'category', 'title', 'duration']
          }
        }
      };
    }

    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    if (!res.ok) return null;
    const data = await res.json();
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!rawText) return null;

    if (promptType === 'weekly_plan') {
      const parsed = JSON.parse(rawText);
      if (Array.isArray(parsed) && parsed.length >= 5) {
        return parsed.slice(0, 7).map((item, i) => ({
          id: `w-ai-${i}-${Date.now()}`,
          day: item.day || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
          category: item.category || 'Learn (45m)',
          title: item.title,
          duration: item.duration || '45m',
          done: false
        }));
      }
      return null;
    }

    return rawText;
  } catch (e) {
    return null;
  }
}

// ============================================================================
// 7. DETERMINISTIC ENGINES (MATCHING, FIT SCORES, WEEKLY PLAN & .ICS EXPORT)
// ============================================================================

function getTracksForStage(stage) {
  const all = Object.values(STAGE_TRACKS);
  const matched = all.filter((t) => t.stage === stage);
  return matched.length ? matched : all.filter((t) => t.stage === 'btech');
}

function computeStageRecommendations(form) {
  const stage = form.stage || 'class10';
  const interests = form.interests || [];
  const skills = form.skills || [];
  const puzzleScore = form.puzzleScore ?? 2;

  if (stage === 'class10') {
    const scores = {
      mpc_design_cs: 72 + puzzleScore * 4,
      bipc_compbio: 66 + puzzleScore * 2,
      mec_fintech: 64 + puzzleScore * 3
    };
    if (interests.some((i) => i.includes('Science') || i.includes('AI') || i.includes('Robotics'))) scores.mpc_design_cs += 12;
    if (interests.some((i) => i.includes('Drawing') || i.includes('Design'))) scores.mpc_design_cs += 10;
    if (interests.some((i) => i.includes('Biology') || i.includes('Health'))) scores.bipc_compbio += 22;
    if (interests.some((i) => i.includes('Business') || i.includes('Finance'))) scores.mec_fintech += 22;
    if (skills.some((s) => s.includes('Maths'))) scores.mpc_design_cs += 5;

    return Object.entries(scores)
      .sort((a, b) => b[1] - a[1])
      .map(([id, raw]) => ({
        track: STAGE_TRACKS[id],
        match: Math.min(96, raw),
        reason:
          id === 'mpc_design_cs'
            ? 'Unites your love for Science, Drawing & Maths—opening IIT/IIIT-H Engineering AND IIT Bombay UCEED Design.'
            : id === 'bipc_compbio'
            ? 'Pairs Biology & visual anatomy with emerging AI drug discovery and MedTech careers.'
            : 'Combines Maths & Economics for FinTech, Data Science, and 5-year IIM IPM programs.',
        whyNotOthers:
          id === 'mpc_design_cs'
            ? 'Pure BiPC drops Maths early (closing CS/Design), while MEC skips hands-on physics & engineering labs.'
            : id === 'bipc_compbio'
            ? 'Pure MPC has less life-science depth if medical/biotech excites you more than machines.'
            : 'Science streams demand heavy Physics/Chemistry lab hours if you prefer business & economics.'
      }));
  }

  if (stage === 'inter') {
    return [
      {
        track: STAGE_TRACKS.inter_engineering_ai,
        match: Math.min(96, 84 + puzzleScore * 3),
        reason: 'Synchronizes JEE Main, TG EAPCET, and IIIT-H UGEE prep with light weekend Python problem solving.',
        whyNotOthers: 'Switching to non-quantitative degrees wastes your Class 11–12 PCM momentum.'
      },
      {
        track: STAGE_TRACKS.mpc_design_cs,
        match: 82,
        reason: 'Adds IIT UCEED / NID Design entrance alongside engineering exams for creative technologists.',
        whyNotOthers: 'Requires dedicating 3 hrs/week to sketching portfolio alongside PCM.'
      },
      {
        track: STAGE_TRACKS.mec_fintech,
        match: 74,
        reason: 'Backup pathway into IIM IPMAT & IIT Madras BS Data Science via Quantitative Aptitude.',
        whyNotOthers: 'Less hardware/core engineering exposure than B.Tech CSE.'
      }
    ];
  }

  if (stage === 'final') {
    return [
      {
        track: STAGE_TRACKS.final_placement,
        match: Math.min(96, 86 + puzzleScore * 3),
        reason: 'Maximizes final-year offer conversion via 2 deployed flagship projects, DSA patterns, and CS Core.',
        whyNotOthers: 'Starting brand-new unproven tech stacks in Final Year dilutes interview readiness.'
      },
      {
        track: STAGE_TRACKS.aiml,
        match: 83,
        reason: 'Targets Applied AI / GenAI Engineer roles at high-growth product startups.',
        whyNotOthers: 'Pure ML research roles often prefer M.Tech/MS unless you already have publications.'
      },
      {
        track: STAGE_TRACKS.fullstack,
        match: 80,
        reason: 'High volume of off-campus SDE-1 openings for React + Node/SQL builders.',
        whyNotOthers: 'Requires crisp frontend + backend deployment proof.'
      }
    ];
  }

  // Default: B.Tech / College
  const scores = {
    aiml: 68 + puzzleScore * 3,
    fullstack: 66 + puzzleScore * 3,
    cloud: 60 + puzzleScore * 2
  };
  if (interests.some((i) => i.includes('AI'))) scores.aiml += 18;
  if (interests.some((i) => i.includes('Web'))) scores.fullstack += 18;
  if (interests.some((i) => i.includes('Cloud') || i.includes('Cyber'))) scores.cloud += 22;
  if (skills.some((s) => s.includes('Python'))) scores.aiml += 6;
  if (skills.some((s) => s.includes('HTML') || s.includes('JS'))) scores.fullstack += 6;

  return Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .map(([id, raw]) => ({
      track: STAGE_TRACKS[id],
      match: Math.min(96, raw),
      reason:
        id === 'aiml'
          ? 'Leverages your Python base to build RAG & ML applications for hackathons and IIIT-H/IIT summer internships.'
          : id === 'fullstack'
          ? 'Fastest path to shipping live web products and winning campus/national hackathons.'
          : 'High-demand Linux, Docker & Cloud Security specialization with less frontend crowding.',
      whyNotOthers:
        id === 'aiml'
          ? 'Pure DevOps has fewer 2nd-year hackathons, while Web Dev alone is more crowded.'
          : id === 'fullstack'
          ? 'Deep ML requires heavier math before producing visual demos.'
          : 'Web/AI roles require more UI/model experimentation compared to infrastructure engineering.'
    }));
}

function computeOpportunityFit(opp, profile) {
  let score = 58;
  const stage = profile.stage || 'btech';
  if (opp.stages.includes(stage)) score += 16;
  if (opp.tracks.includes(profile.selectedTrack)) score += 14;

  const trackObj = STAGE_TRACKS[profile.selectedTrack];
  const levels = profile.skillLevels || {};
  let bonus = 0;
  opp.requiredSkills.forEach((req) => {
    const base = trackObj?.skills.find((s) => s.id === req)?.base ?? 1.5;
    const cur = levels[req] ?? base;
    bonus += cur >= 2.2 ? 3.5 : 1.5;
  });
  score += Math.min(10, Math.round(bonus));
  return Math.min(97, Math.max(54, score));
}

function generateWeeklyPlanFromState(profile) {
  const track = STAGE_TRACKS[profile.selectedTrack] || STAGE_TRACKS.mpc_design_cs;
  const completedSet = new Set(profile.completedMilestones || []);

  const gaps = track.skills
    .map((s) => {
      const current = profile.skillLevels?.[s.id] ?? s.base;
      return { ...s, current, gap: Math.max(0, s.target - current) };
    })
    .sort((a, b) => b.gap - a.gap);

  const s1 = gaps[0] || track.skills[0];
  const s2 = gaps[1] || track.skills[1] || track.skills[0];
  const nextMilestone =
    track.milestones.find((m) => !completedSet.has(m.id)) || track.milestones[0];

  const stageOpps = OPPORTUNITIES_SEED.filter((o) => o.stages.includes(profile.stage || 'btech'))
    .map((o) => ({ ...o, fit: computeOpportunityFit(o, profile) }))
    .sort((a, b) => b.fit - a.fit);
  const topOpp = stageOpps[0] || OPPORTUNITIES_SEED[0];

  return [
    {
      id: 'w-mon',
      day: 'Mon',
      category: 'Learn (45m)',
      title: `${s1.name}: 15m concept + 20m focused drill`,
      duration: '45m',
      done: false
    },
    {
      id: 'w-tue',
      day: 'Tue',
      category: 'Learn (45m)',
      title: `${s2.name}: Practice exercise & summarize 3 takeaways`,
      duration: '45m',
      done: false
    },
    {
      id: 'w-wed',
      day: 'Wed',
      category: 'Project Step',
      title: `${nextMilestone.title}: Complete first concrete milestone step`,
      duration: '1.5h',
      done: false
    },
    {
      id: 'w-thu',
      day: 'Thu',
      category: 'Opportunity',
      title: `Act on ${topOpp.title} (${topOpp.fit}% fit • closes in ${topOpp.daysLeft}d)`,
      duration: '45m',
      done: false
    },
    {
      id: 'w-fri',
      day: 'Fri',
      category: 'Learn (45m)',
      title: `${s1.name}: Complete hands-on mini practical task (+Skill XP)`,
      duration: '45m',
      done: false
    },
    {
      id: 'w-sat',
      day: 'Sat',
      category: 'Project Step',
      title: `Build & document showcase artifact for ${track.title}`,
      duration: '2h',
      done: false
    },
    {
      id: 'w-sun',
      day: 'Sun',
      category: 'Review & Sync',
      title: 'Tick off progress, export weekly summary & calibrate next week',
      duration: '45m',
      done: false
    }
  ];
}

function downloadOpportunityICS(opp) {
  const targetDate = new Date(Date.now() + opp.daysLeft * 24 * 60 * 60 * 1000);
  const pad = (n) => String(n).padStart(2, '0');
  const ymd = `${targetDate.getUTCFullYear()}${pad(targetDate.getUTCMonth() + 1)}${pad(targetDate.getUTCDate())}`;
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//PathPilot AI Career OS//EN',
    'BEGIN:VEVENT',
    `UID:${opp.id}@pathpilot.app`,
    `DTSTAMP:${ymd}T090000Z`,
    `DTSTART;VALUE=DATE:${ymd}`,
    `SUMMARY:PathPilot Deadline: ${opp.title}`,
    `DESCRIPTION:${opp.summary} | Eligibility: ${opp.eligibility} | Prep Tip: ${opp.prepTip}`,
    `LOCATION:${opp.location}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${opp.id}-deadline.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// ============================================================================
// 8. SHARED UI COMPONENTS (PROGRESS RING & NEXT STEP CTA)
// ============================================================================

function ProgressRing({ percentage, size = 86, strokeWidth = 8 }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        <circle
          className="text-slate-200 dark:text-slate-800"
          strokeWidth={strokeWidth}
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          className="text-indigo-600 dark:text-indigo-400 transition-all duration-700 ease-out"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          stroke="currentColor"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
      </svg>
      <span className="absolute text-base font-bold text-slate-900 dark:text-white">{Math.round(percentage)}%</span>
    </div>
  );
}

function NextStepCTA({ label, subtext, onClick, icon: Icon = ArrowRight }) {
  return (
    <div className="mt-8 rounded-2xl border border-indigo-200/80 dark:border-indigo-500/30 bg-indigo-50/70 dark:bg-indigo-950/30 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> What should I do next?
        </div>
        <p className="text-sm font-medium text-slate-800 dark:text-slate-200 mt-1">{subtext}</p>
      </div>
      <button
        onClick={onClick}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white font-semibold text-sm px-4 py-2.5 shadow-sm transition-all shrink-0 cursor-pointer"
      >
        <span>{label}</span>
        <Icon className="w-4 h-4" />
      </button>
    </div>
  );
}

// ============================================================================
// 9. MAIN PATHPILOT APPLICATION
// ============================================================================

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('pathpilot_theme') === 'dark';
    } catch (e) {
      return false;
    }
  });

  // Default to Ananya (After Class 10) per primary hackathon demo story
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('pathpilot_os_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.stage) return parsed;
      }
    } catch (e) {}
    return DEMO_PRESETS.ananya_c10;
  });

  const [activeTab, setActiveTab] = useState('dashboard'); // dashboard | onboarding | roadmap | learn | build | opportunities | agent
  const [agentDrawerOpen, setAgentDrawerOpen] = useState(false);
  const [architectureModalOpen, setArchitectureModalOpen] = useState(false);
  const [geminiKey, setGeminiKey] = useState(() => {
    try {
      return localStorage.getItem('pathpilot_gemini_key') || '';
    } catch (e) {
      return '';
    }
  });
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem('pathpilot_theme', darkMode ? 'dark' : 'light');
    } catch (e) {}
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem('pathpilot_os_v2', JSON.stringify(profile));
    } catch (e) {}
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem('pathpilot_gemini_key', geminiKey);
    } catch (e) {}
  }, [geminiKey]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3400);
  };

  // Switch between Demo Presets
  const loadDemoPreset = (presetKey) => {
    const chosen = DEMO_PRESETS[presetKey];
    if (!chosen) return;
    setProfile(chosen);
    setActiveTab('dashboard');
    showToast(
      presetKey === 'ananya_c10'
        ? 'Loaded Demo 1: Ananya (After Class 10 • Science + Drawing + Maths)'
        : 'Loaded Demo 2: Rahul (2nd-Yr B.Tech CSE • AI/ML & Hackathons)'
    );
  };

  // Switch Stage cleanly while preserving student identity
  const handleStageSwitch = (newStage) => {
    const stageTracks = getTracksForStage(newStage);
    const defaultTrack = stageTracks[0];
    setProfile((prev) => {
      const stageLabels = {
        class10: 'Class 10 Completed',
        inter: 'Class 11 / 12 Intermediate',
        btech: '2nd Year B.Tech CSE',
        final: 'Final Year B.Tech'
      };
      const next = {
        ...prev,
        stage: newStage,
        year: stageLabels[newStage],
        selectedTrack: defaultTrack.id,
        focusNote: defaultTrack.title,
        completedMilestones: [],
        skillLevels: {}
      };
      next.weeklyPlan = generateWeeklyPlanFromState(next);
      return next;
    });
    showToast(`Switched stage to ${STAGES.find((s) => s.id === newStage)?.label}`);
  };

  const currentTrack = STAGE_TRACKS[profile.selectedTrack] || STAGE_TRACKS.mpc_design_cs;
  const currentStageObj = STAGES.find((s) => s.id === (profile.stage || 'class10')) || STAGES[0];

  const allMilestones = useMemo(() => {
    const custom = profile.customMilestones || [];
    return [...currentTrack.milestones, ...custom];
  }, [currentTrack, profile.customMilestones]);

  const roadmapStats = useMemo(() => {
    const completedSet = new Set(profile.completedMilestones || []);
    const calc = (horizon) => {
      const list = allMilestones.filter((m) => m.horizon === horizon);
      if (!list.length) return 0;
      const done = list.filter((m) => completedSet.has(m.id)).length;
      return Math.round((done / list.length) * 100);
    };
    const totalDone = allMilestones.filter((m) => completedSet.has(m.id)).length;
    const totalPct = allMilestones.length ? Math.round((totalDone / allMilestones.length) * 100) : 0;
    return {
      short: calc('short'),
      mid: calc('mid'),
      long: calc('long'),
      totalPct,
      totalDone,
      totalCount: allMilestones.length
    };
  }, [allMilestones, profile.completedMilestones]);

  const weeklyTasks = useMemo(() => {
    if (profile.weeklyPlan && profile.weeklyPlan.length > 0) return profile.weeklyPlan;
    return generateWeeklyPlanFromState(profile);
  }, [profile]);

  const weeklyStats = useMemo(() => {
    const done = weeklyTasks.filter((t) => t.done).length;
    const total = weeklyTasks.length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return { done, total, pct };
  }, [weeklyTasks]);

  const skillGaps = useMemo(() => {
    return currentTrack.skills.map((s) => {
      const current = Number((profile.skillLevels?.[s.id] ?? s.base).toFixed(1));
      const gap = Number(Math.max(0, s.target - current).toFixed(1));
      return { ...s, current, gap };
    });
  }, [currentTrack, profile.skillLevels]);

  const stageOpportunities = useMemo(() => {
    const stage = profile.stage || 'class10';
    return OPPORTUNITIES_SEED.filter((o) => o.stages.includes(stage))
      .map((opp) => ({
        ...opp,
        fitScore: computeOpportunityFit(opp, profile)
      }))
      .sort((a, b) => a.daysLeft - b.daysLeft);
  }, [profile]);

  const pendingProposalsCount = (profile.proposals || []).filter((p) => p.status === 'pending').length;

  // Tick milestone -> dynamically updates skill levels, fit scores & weekly plan
  const toggleMilestone = (milestone) => {
    setProfile((prev) => {
      const completed = new Set(prev.completedMilestones || []);
      const isCompleting = !completed.has(milestone.id);
      if (isCompleting) completed.add(milestone.id);
      else completed.delete(milestone.id);

      const updatedSkills = { ...(prev.skillLevels || {}) };
      if (milestone.skillBoost) {
        Object.entries(milestone.skillBoost).forEach(([skillId, delta]) => {
          const baseVal =
            updatedSkills[skillId] ??
            currentTrack.skills.find((s) => s.id === skillId)?.base ??
            1.5;
          const nextVal = isCompleting ? Math.min(5.0, baseVal + delta) : Math.max(1.0, baseVal - delta);
          updatedSkills[skillId] = Number(nextVal.toFixed(1));
        });
      }

      const nextProfile = {
        ...prev,
        completedMilestones: Array.from(completed),
        skillLevels: updatedSkills
      };
      nextProfile.weeklyPlan = generateWeeklyPlanFromState(nextProfile);
      return nextProfile;
    });
    showToast('Milestone updated! Skill levels, fit scores & weekly plan synced.');
  };

  // Tick weekly task -> auto-updates progress ring & adapts remaining plan
  const toggleWeeklyTask = (taskId) => {
    setProfile((prev) => {
      const list = prev.weeklyPlan && prev.weeklyPlan.length ? prev.weeklyPlan : generateWeeklyPlanFromState(prev);
      const updated = list.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t));
      return { ...prev, weeklyPlan: updated };
    });
  };

  // Add reminder + optional .ics calendar download
  const toggleReminder = (opp, withICS = false) => {
    if (withICS) {
      downloadOpportunityICS(opp);
      showToast(`Downloaded calendar invite (.ics) for ${opp.title}`);
    }
    setProfile((prev) => {
      const set = new Set(prev.reminders || []);
      if (!withICS && set.has(opp.id)) {
        set.delete(opp.id);
        showToast(`Removed reminder for ${opp.title}`);
      } else {
        set.add(opp.id);
        if (!withICS) showToast(`In-app reminder set for ${opp.title} (${opp.deadlineLabel})`);
      }
      return { ...prev, reminders: Array.from(set) };
    });
  };

  const navItems = [
    { id: 'dashboard', label: 'Home', icon: Compass },
    { id: 'onboarding', label: 'Discover', icon: Sparkles },
    { id: 'roadmap', label: 'Roadmap', icon: Map },
    { id: 'learn', label: 'Upskill', icon: BookOpen },
    { id: 'build', label: 'Build', icon: FolderGit2 },
    { id: 'opportunities', label: 'Radar', icon: Radar },
    { id: 'agent', label: 'AI Agent', icon: MessageSquare, badge: pendingProposalsCount }
  ];

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200 font-sans pb-24 lg:pb-12">
        {/* TOP HEADER BAR */}
        <header className="sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
            {/* Brand */}
            <button
              onClick={() => setActiveTab('dashboard')}
              className="flex items-center gap-2.5 text-left cursor-pointer group shrink-0"
            >
              <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-xs group-hover:bg-indigo-700 transition-colors">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">PathPilot</span>
                  <span className="hidden sm:inline-block text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800">
                    Career OS
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 hidden xl:block">
                  Not a portal. A coach that knows you & adapts.
                </p>
              </div>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 dark:bg-slate-800/70 p-1 rounded-xl">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`relative flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                        : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                    {item.badge > 0 && (
                      <span className="px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-indigo-600 text-white">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right Controls: Demo Presets + Repo/Architecture + Theme */}
            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                onClick={() => loadDemoPreset('ananya_c10')}
                title="Load Ananya (Class 10 completed, Science + Drawing + Maths)"
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  profile.name === 'Ananya'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-300'
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Demo: Ananya (10th)</span>
              </button>

              <button
                onClick={() => loadDemoPreset('rahul_btech')}
                title="Load Rahul (2nd-year B.Tech CSE, AI/ML + Python)"
                className={`hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  profile.name === 'Rahul'
                    ? 'bg-indigo-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Demo: Rahul (B.Tech)</span>
              </button>

              <button
                onClick={() => setArchitectureModalOpen(true)}
                title="Repo Structure, Gemini Schema & Flow Diagram"
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <Info className="w-4 h-4" />
              </button>

              <button
                onClick={() => setDarkMode(!darkMode)}
                aria-label="Toggle Light/Dark Mode"
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Stage Switcher Sub-Bar */}
          <div className="border-t border-slate-100 dark:border-slate-800/70 bg-slate-50/80 dark:bg-slate-950/60">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-3 overflow-x-auto">
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mr-1">Stage:</span>
                {STAGES.map((st) => {
                  const active = (profile.stage || 'class10') === st.id;
                  return (
                    <button
                      key={st.id}
                      onClick={() => handleStageSwitch(st.id)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'bg-indigo-600 text-white'
                          : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800 hover:border-indigo-300'
                      }`}
                    >
                      {st.label}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => loadDemoPreset('rahul_btech')}
                className="sm:hidden text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 shrink-0 underline cursor-pointer"
              >
                Switch to Rahul (B.Tech)
              </button>
            </div>
          </div>
        </header>

        {/* TOAST FEEDBACK */}
        {toast && (
          <div className="fixed bottom-20 lg:bottom-6 right-4 z-50 max-w-sm rounded-xl bg-slate-900 dark:bg-indigo-600 text-white px-4 py-3 text-xs sm:text-sm font-medium shadow-xl flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 dark:text-white shrink-0" />
            <span>{toast}</span>
          </div>
        )}

        {/* MAIN ROUTE VIEWS */}
        <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 sm:pt-7">
          {activeTab === 'dashboard' && (
            <HomeDashboard
              profile={profile}
              currentStageObj={currentStageObj}
              currentTrack={currentTrack}
              roadmapStats={roadmapStats}
              weeklyTasks={weeklyTasks}
              weeklyStats={weeklyStats}
              skillGaps={skillGaps}
              stageOpportunities={stageOpportunities}
              toggleWeeklyTask={toggleWeeklyTask}
              onNavigate={setActiveTab}
              onOpenAgent={() => setActiveTab('agent')}
            />
          )}

          {activeTab === 'onboarding' && (
            <DiscoverAssessmentView
              profile={profile}
              onStageChange={handleStageSwitch}
              onComplete={(updatedData) => {
                setProfile((prev) => {
                  const next = {
                    ...prev,
                    ...updatedData,
                    onboarded: true,
                    focusNote: STAGE_TRACKS[updatedData.selectedTrack]?.title,
                    completedMilestones: [],
                    skillLevels: {}
                  };
                  next.weeklyPlan = generateWeeklyPlanFromState(next);
                  return next;
                });
                setActiveTab('roadmap');
                showToast(`Path selected: ${STAGE_TRACKS[updatedData.selectedTrack]?.title}`);
              }}
            />
          )}

          {activeTab === 'roadmap' && (
            <RoadmapView
              profile={profile}
              currentTrack={currentTrack}
              allMilestones={allMilestones}
              roadmapStats={roadmapStats}
              onToggleMilestone={toggleMilestone}
              onSwitchTrack={(newTrackId) => {
                setProfile((prev) => {
                  const next = {
                    ...prev,
                    selectedTrack: newTrackId,
                    focusNote: STAGE_TRACKS[newTrackId]?.title,
                    completedMilestones: [],
                    skillLevels: {}
                  };
                  next.weeklyPlan = generateWeeklyPlanFromState(next);
                  return next;
                });
                showToast(`Switched roadmap to ${STAGE_TRACKS[newTrackId]?.title}`);
              }}
              onApplyAlternative={(altTitle) => {
                setProfile((prev) => ({ ...prev, focusNote: altTitle }));
                showToast(`Applied alternative pathway: ${altTitle}`);
              }}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'learn' && (
            <LearnUpskillView
              profile={profile}
              currentTrack={currentTrack}
              skillGaps={skillGaps}
              onUpdateSkillLevel={(skillId, newLevel) => {
                setProfile((prev) => ({
                  ...prev,
                  skillLevels: { ...(prev.skillLevels || {}), [skillId]: Number(newLevel) }
                }));
              }}
              onCompleteSkillTask={(skillId) => {
                setProfile((prev) => {
                  const doneTasks = new Set(prev.completedSkillTasks || []);
                  const already = doneTasks.has(skillId);
                  if (already) doneTasks.delete(skillId);
                  else doneTasks.add(skillId);

                  const baseVal =
                    prev.skillLevels?.[skillId] ??
                    currentTrack.skills.find((s) => s.id === skillId)?.base ??
                    1.5;
                  const nextVal = already ? Math.max(1.0, baseVal - 0.5) : Math.min(5.0, baseVal + 0.5);

                  const next = {
                    ...prev,
                    completedSkillTasks: Array.from(doneTasks),
                    skillLevels: { ...(prev.skillLevels || {}), [skillId]: Number(nextVal.toFixed(1)) }
                  };
                  next.weeklyPlan = generateWeeklyPlanFromState(next);
                  return next;
                });
                showToast('Practical micro-task updated & Skill XP synced!');
              }}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'build' && (
            <BuildShowcaseView
              profile={profile}
              currentTrack={currentTrack}
              onToggleGithubCheck={(itemId) => {
                setProfile((prev) => {
                  const set = new Set(prev.completedGithubChecks || []);
                  if (set.has(itemId)) set.delete(itemId);
                  else set.add(itemId);
                  return { ...prev, completedGithubChecks: Array.from(set) };
                });
              }}
              onAddProjectToRoadmap={(proj) => {
                setProfile((prev) => {
                  const custom = [...(prev.customMilestones || [])];
                  if (custom.some((m) => m.id === proj.id)) return prev;
                  custom.push({
                    id: proj.id,
                    horizon: 'short',
                    type: 'Project',
                    title: `Build Showcase: ${proj.title}`,
                    effort: proj.difficulty,
                    description: proj.whyItFits
                  });
                  return { ...prev, customMilestones: custom };
                });
                showToast(`Added "${proj.title}" to your Short-Term Roadmap!`);
              }}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'opportunities' && (
            <OpportunitiesRadarView
              profile={profile}
              currentStageObj={currentStageObj}
              stageOpportunities={stageOpportunities}
              onToggleReminder={toggleReminder}
              onAskAgentPrep={(opp) => {
                setProfile((prev) => {
                  const promptText = `Build me a focused 3-day prep plan for "${opp.title}" (closes in ${opp.daysLeft}d, ${opp.fitScore}% fit).`;
                  const replyText = `Here is your targeted ${Math.min(opp.daysLeft, 3)}-Day Prep Plan for **${opp.title}**:\n\n• **Day 1 (45m):** Verify eligibility (${opp.eligibility}) and review past sample problems/prompts.\n• **Day 2 (60m):** ${opp.prepTip}\n• **Day 3 (45m):** Do a timed final check/demo walkthrough and submit before ${opp.deadlineLabel}.`;
                  return {
                    ...prev,
                    chatHistory: [
                      ...(prev.chatHistory || []),
                      { id: `u-${Date.now()}`, sender: 'user', text: promptText },
                      { id: `a-${Date.now() + 1}`, sender: 'agent', text: replyText }
                    ]
                  };
                });
                setActiveTab('agent');
              }}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'agent' && (
            <AICareerAgentView
              profile={profile}
              setProfile={setProfile}
              currentTrack={currentTrack}
              roadmapStats={roadmapStats}
              weeklyTasks={weeklyTasks}
              weeklyStats={weeklyStats}
              skillGaps={skillGaps}
              stageOpportunities={stageOpportunities}
              toggleWeeklyTask={toggleWeeklyTask}
              geminiKey={geminiKey}
              setGeminiKey={setGeminiKey}
              showToast={showToast}
              onNavigate={setActiveTab}
            />
          )}
        </main>

        {/* FLOATING AGENT PILL ON DESKTOP */}
        {activeTab !== 'agent' && (
          <button
            onClick={() => setAgentDrawerOpen(true)}
            className="hidden lg:flex fixed bottom-6 right-6 z-30 items-center gap-2.5 rounded-2xl bg-slate-900 dark:bg-indigo-600 hover:bg-slate-800 dark:hover:bg-indigo-500 text-white px-4 py-3 shadow-xl border border-slate-700/60 dark:border-indigo-400/30 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-indigo-400 dark:text-white" />
            <span className="text-sm font-semibold">AI Career Agent</span>
            {pendingProposalsCount > 0 && (
              <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-indigo-500 dark:bg-white dark:text-indigo-700 text-white">
                {pendingProposalsCount} proposal{pendingProposalsCount > 1 ? 's' : ''}
              </span>
            )}
          </button>
        )}

        {/* AGENT DRAWER */}
        {agentDrawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-xs">
            <div className="w-full max-w-lg bg-white dark:bg-slate-900 h-full shadow-2xl border-l border-slate-200 dark:border-slate-800 overflow-y-auto p-5">
              <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm">PathPilot AI Career Agent</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Grounded in {profile.name}’s {currentStageObj.short} state
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setAgentDrawerOpen(false);
                      setActiveTab('agent');
                    }}
                    className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
                  >
                    Full Page
                  </button>
                  <button
                    onClick={() => setAgentDrawerOpen(false)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <AICareerAgentView
                compact
                profile={profile}
                setProfile={setProfile}
                currentTrack={currentTrack}
                roadmapStats={roadmapStats}
                weeklyTasks={weeklyTasks}
                weeklyStats={weeklyStats}
                skillGaps={skillGaps}
                stageOpportunities={stageOpportunities}
                toggleWeeklyTask={toggleWeeklyTask}
                geminiKey={geminiKey}
                setGeminiKey={setGeminiKey}
                showToast={showToast}
                onNavigate={(tab) => {
                  setAgentDrawerOpen(false);
                  setActiveTab(tab);
                }}
              />
            </div>
          </div>
        )}

        {/* REPO & ARCHITECTURE MODAL FOR JUDGES */}
        {architectureModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs">
            <div className="w-full max-w-2xl rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-6 max-h-[88vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <FileCode className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                  <h2 className="font-bold text-lg text-slate-900 dark:text-white">
                    PathPilot — Architecture, RAG & GitHub Structure
                  </h2>
                </div>
                <button
                  onClick={() => setArchitectureModalOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-4 space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <div className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4">
                  <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-2">
                    Closed-Loop Career OS Flow
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
                    {[
                      'Student Profile',
                      'Discover (Aptitude)',
                      'Roadmap',
                      'Skill Gaps',
                      'Opportunities',
                      'Weekly Plan (Agent)',
                      'Progress ↺'
                    ].map((node, i, arr) => (
                      <React.Fragment key={node}>
                        <span
                          className={`px-2.5 py-1 rounded-lg ${
                            node.includes('Agent')
                              ? 'bg-indigo-600 text-white'
                              : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700'
                          }`}
                        >
                          {node}
                        </span>
                        {i < arr.length - 1 && <ArrowRight className="w-3.5 h-3.5 text-indigo-500" />}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30 font-mono text-[11px] leading-relaxed">
                    <div className="font-sans font-bold text-xs text-slate-900 dark:text-white mb-1">
                      Clean Repository Structure
                    </div>
                    pathpilot/<br />
                    ├── src/App.jsx (All 6 Core Blocks)<br />
                    ├── src/data/careers.json<br />
                    ├── src/data/roadmaps.json<br />
                    ├── src/data/resources.json<br />
                    ├── src/data/opportunities.json<br />
                    └── README.md (Setup + Flow)
                  </div>

                  <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
                    <div className="font-bold text-xs text-slate-900 dark:text-white mb-1">
                      Gemini + Grounded RAG Design
                    </div>
                    <ul className="list-disc pl-4 space-y-1 text-xs">
                      <li>Uses <code className="text-indigo-600 dark:text-indigo-400">gemini-2.5-flash</code> with <code className="text-indigo-600 dark:text-indigo-400">responseSchema</code> JSON output.</li>
                      <li>Retrieves matching tracks, resources & deadlines from seed JSON so recommendations never hallucinate.</li>
                      <li>Deterministic offline engine guarantees 100% reliability without API keys.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MOBILE BOTTOM NAVIGATION */}
        <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md px-1 py-1.5">
          <div className="grid grid-cols-7 gap-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50/70 dark:bg-indigo-950/50'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  <Icon className="w-4 h-4 mb-0.5" />
                  <span>{item.label}</span>
                  {item.badge > 0 && (
                    <span className="absolute top-1 right-2 w-2 h-2 rounded-full bg-indigo-600" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}

// ============================================================================
// 10. HOME DASHBOARD COMPONENT
// ============================================================================

function HomeDashboard({
  profile,
  currentStageObj,
  currentTrack,
  roadmapStats,
  weeklyTasks,
  weeklyStats,
  skillGaps,
  stageOpportunities,
  toggleWeeklyTask,
  onNavigate,
  onOpenAgent
}) {
  const topGap = [...skillGaps].sort((a, b) => b.gap - a.gap)[0];
  const urgentOpp = stageOpportunities[0];
  const nextMilestone = currentTrack.milestones.find(
    (m) => !(profile.completedMilestones || []).includes(m.id)
  );

  const nextBestAction = useMemo(() => {
    if (urgentOpp && urgentOpp.daysLeft <= 4) {
      return {
        tag: `Urgent • Closes in ${urgentOpp.daysLeft} days`,
        title: `Prep & Act on ${urgentOpp.title}`,
        reason: `${urgentOpp.fitScore}% match for ${profile.name} (${currentStageObj.short}). ${urgentOpp.prepTip}`,
        ctaLabel: 'Open 3-Day Prep Plan',
        action: () => onOpenAgent()
      };
    }
    if (nextMilestone) {
      return {
        tag: `Next Roadmap Step • ${nextMilestone.effort}`,
        title: nextMilestone.title,
        reason: nextMilestone.description,
        ctaLabel: 'Open Roadmap',
        action: () => onNavigate('roadmap')
      };
    }
    return {
      tag: `Top Skill Gap • -${topGap?.gap || 1.2} levels`,
      title: `45-Min Daily Sprint: ${topGap?.name}`,
      reason: 'Complete today’s 15m concept + 20m practice micro-task.',
      ctaLabel: 'Start 45m Session',
      action: () => onNavigate('learn')
    };
  }, [urgentOpp, nextMilestone, topGap, profile.name, currentStageObj.short, onNavigate, onOpenAgent]);

  return (
    <div className="space-y-6">
      {/* Greeting & Stage Context Banner */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-600 text-white">
                <GraduationCap className="w-3.5 h-3.5" />
                {currentStageObj.label}
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800">
                <Target className="w-3.5 h-3.5" />
                {profile.focusNote || currentTrack.title}
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {profile.college}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Welcome back, {profile.name || 'Student'}!
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 max-w-2xl">
              Your personal Career OS has connected your <strong>{currentTrack.title}</strong> roadmap, daily 45-min skill sprints, and {stageOpportunities.length} stage-matched opportunities into one calm weekly plan.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onNavigate('onboarding')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake 2-Min Discovery</span>
            </button>
          </div>
        </div>
      </div>

      {/* Top 3 Cards: This Week Ring | Next Best Action | Roadmap Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Card 1: THIS WEEK */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">This Week</span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
                {weeklyStats.done} of {weeklyStats.total} Tasks Done
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Budget: {profile.hoursPerWeek || 8} hrs/week • Auto-adapts as you tick tasks
              </p>
            </div>
            <ProgressRing percentage={weeklyStats.pct} />
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
            {weeklyTasks.slice(0, 3).map((task) => (
              <button
                key={task.id}
                onClick={() => toggleWeeklyTask(task.id)}
                className="w-full flex items-center gap-2.5 text-left text-xs py-1 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/60 px-1.5 transition-colors cursor-pointer"
              >
                {task.done ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-400 shrink-0" />
                )}
                <span className={`truncate ${task.done ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-200'}`}>
                  <strong className="font-semibold">{task.day}:</strong> {task.title}
                </span>
              </button>
            ))}
            <button
              onClick={() => onNavigate('agent')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline pt-1 inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Open full Mon–Sun plan & AI Agent</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Card 2: NEXT BEST ACTION */}
        <div className="rounded-2xl border border-indigo-200 dark:border-indigo-500/30 bg-gradient-to-br from-indigo-50/90 via-white to-white dark:from-indigo-950/40 dark:via-slate-900 dark:to-slate-900 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-600 text-white">
              <Zap className="w-3.5 h-3.5" />
              <span>{nextBestAction.tag}</span>
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-3">
              {nextBestAction.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
              {nextBestAction.reason}
            </p>
          </div>

          <div className="mt-5 pt-3 border-t border-indigo-100 dark:border-indigo-900/50 flex items-center justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400">Next Best Action</span>
            <button
              onClick={nextBestAction.action}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>{nextBestAction.ctaLabel}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Card 3: ROADMAP PROGRESS */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Roadmap Progress</span>
              <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{roadmapStats.totalPct}% Overall</span>
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-0.5">
              {roadmapStats.totalDone}/{roadmapStats.totalCount} Milestones Done
            </h2>

            <div className="mt-4 space-y-3">
              {[
                { label: 'Short-Term (4 Weeks)', pct: roadmapStats.short },
                { label: 'Mid-Term (6–12 Months)', pct: roadmapStats.mid },
                { label: 'Long-Term (3–5 Years)', pct: roadmapStats.long }
              ].map((bar) => (
                <div key={bar.label}>
                  <div className="flex justify-between text-xs font-medium mb-1">
                    <span className="text-slate-600 dark:text-slate-300">{bar.label}</span>
                    <span className="text-slate-900 dark:text-white font-semibold">{bar.pct}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-indigo-600 dark:bg-indigo-400 transition-all duration-500"
                      style={{ width: `${bar.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => onNavigate('roadmap')}
            className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <span>Inspect step-by-step roadmap</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Bottom 2-Column Split: Skill Gaps + Upcoming Stage Deadlines */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Skill Gaps to Close</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Current vs Target level for {currentTrack.title}</p>
            </div>
            <button
              onClick={() => onNavigate('learn')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              45m Daily Plan →
            </button>
          </div>

          <div className="space-y-3.5">
            {skillGaps.map((skill) => (
              <div key={skill.id}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-medium text-slate-700 dark:text-slate-200">{skill.name}</span>
                  <span className="text-slate-500 dark:text-slate-400">
                    Lvl <strong className="text-slate-900 dark:text-white">{skill.current}</strong> / {skill.target}
                  </span>
                </div>
                <div className="relative h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="absolute inset-y-0 left-0 bg-indigo-200/70 dark:bg-indigo-900/50 rounded-full"
                    style={{ width: `${(skill.target / 5) * 100}%` }}
                  />
                  <div
                    className="relative h-full bg-indigo-600 dark:bg-indigo-400 rounded-full transition-all duration-500"
                    style={{ width: `${(skill.current / 5) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Upcoming {currentStageObj.short} Deadlines
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Filtered for your stage & ranked by countdown</p>
            </div>
            <button
              onClick={() => onNavigate('opportunities')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer"
            >
              All Opportunities →
            </button>
          </div>

          <div className="space-y-2.5">
            {stageOpportunities.slice(0, 4).map((opp) => (
              <div
                key={opp.id}
                onClick={() => onNavigate('opportunities')}
                className="p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-800 bg-slate-50/60 dark:bg-slate-800/40 flex items-center justify-between gap-3 cursor-pointer transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300">
                      {opp.category}
                    </span>
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
                      {opp.fitScore}% Fit
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white truncate mt-1">
                    {opp.title}
                  </p>
                </div>

                <span
                  className={`shrink-0 px-2.5 py-1 rounded-lg text-xs font-bold ${
                    opp.daysLeft <= 5
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300'
                      : 'bg-slate-200/70 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {opp.daysLeft}d left
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <NextStepCTA
        subtext="Walk through Ananya's or your own 2-minute interest & logic assessment to see top 3 tailored streams/paths."
        label="Start / Review Discovery"
        onClick={() => onNavigate('onboarding')}
      />
    </div>
  );
}

// ============================================================================
// 11. BLOCK 1: DISCOVER (INTEREST + LOGIC/APTITUDE ASSESSMENT)
// ============================================================================

function DiscoverAssessmentView({ profile, onStageChange, onComplete }) {
  const [step, setStep] = useState(0);
  const [showResults, setShowResults] = useState(false);

  const [form, setForm] = useState({
    stage: profile.stage || 'class10',
    name: profile.name || 'Ananya',
    college: profile.college || 'St. Ann’s High School, Hyderabad',
    interests: profile.interests?.length ? profile.interests : ['Science & Physics', 'Drawing & Design'],
    skills: profile.skills?.length ? profile.skills : ['Class 10 Maths & Geometry', 'Visual Sketching & Art'],
    hoursPerWeek: profile.hoursPerWeek || 8,
    puzzle1: 1, // correct: index 1 (42)
    puzzle2: 0, // correct: index 0 (4 cuts -> 11 pieces, or 16)
    puzzle3: 2  // correct: index 2 (Both A & B / Visual + Code)
  });

  const toggleMulti = (field, val) => {
    setForm((prev) => {
      const arr = prev[field] || [];
      return arr.includes(val)
        ? { ...prev, [field]: arr.filter((x) => x !== val) }
        : { ...prev, [field]: [...arr, val] };
    });
  };

  const puzzleScore =
    (form.puzzle1 === 1 ? 1 : 0) + (form.puzzle2 === 0 ? 1 : 0) + (form.puzzle3 === 2 ? 1 : 0);

  const questions = [
    {
      badge: 'Step 1 • Stage & Identity',
      prompt: 'Which stage of your education journey are you at right now?',
      sub: 'PathPilot adapts streams, exams, projects, and opportunities to your exact stage.',
      render: () => (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {STAGES.map((st) => (
              <button
                key={st.id}
                onClick={() => {
                  setForm({ ...form, stage: st.id });
                  onStageChange(st.id);
                }}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  form.stage === st.id
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60'
                    : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                }`}
              >
                <div className="font-bold text-sm text-slate-900 dark:text-white">{st.label}</div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{st.desc}</div>
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">Your Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 mb-1">School / College & City</label>
              <input
                type="text"
                value={form.college}
                onChange={(e) => setForm({ ...form, college: e.target.value })}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm"
              />
            </div>
          </div>
        </div>
      )
    },
    {
      badge: 'Step 2 • Curiosity & Subjects',
      prompt: 'Which subjects or activities do you genuinely enjoy spending time on?',
      sub: 'Pick 1 to 3 that energize you—even hobbies like sketching or puzzles count.',
      render: () => (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            'Science & Physics',
            'Drawing & Design',
            'AI & Robotics',
            'Web & App Building',
            'Biology & Healthcare',
            'Business, Economics & Finance'
          ].map((item) => {
            const active = form.interests.includes(item);
            return (
              <button
                key={item}
                onClick={() => toggleMulti('interests', item)}
                className={`p-3.5 rounded-xl border text-left text-sm font-semibold transition-all cursor-pointer ${
                  active
                    ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                    : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      )
    },
    {
      badge: 'Step 3 • Current Strengths',
      prompt: 'What are you already comfortable with?',
      sub: 'No pressure—this sets your baseline on the Skill-Gap chart.',
      render: () => (
        <div className="flex flex-wrap gap-2.5">
          {[
            'Class 10 Maths & Geometry',
            'Visual Sketching & Art',
            'Python (Basic)',
            'C / C++',
            'HTML / CSS / JS',
            'Writing & Presenting'
          ].map((sk) => {
            const active = form.skills.includes(sk);
            return (
              <button
                key={sk}
                onClick={() => toggleMulti('skills', sk)}
                className={`px-4 py-2.5 rounded-xl border text-sm font-medium transition-all cursor-pointer ${
                  active
                    ? 'border-indigo-600 bg-indigo-600 text-white'
                    : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300'
                }`}
              >
                {sk}
              </button>
            );
          })}
        </div>
      )
    },
    {
      badge: 'Step 4 • Quick Aptitude Puzzle 1 of 3 (Pattern Logic)',
      prompt: 'Look at the sequence: 2, 6, 12, 20, 30, __. What comes next?',
      sub: 'Tests numerical pattern spotting (used in Maths Olympiads & coding).',
      render: () => (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {['36', '42', '40', '44'].map((opt, idx) => (
            <button
              key={opt}
              onClick={() => setForm({ ...form, puzzle1: idx })}
              className={`p-4 rounded-xl border text-center font-bold text-lg transition-all cursor-pointer ${
                form.puzzle1 === idx
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      )
    },
    {
      badge: 'Step 5 • Quick Aptitude Puzzle 2 of 3 (Spatial Reasoning)',
      prompt: 'A square sheet of paper is folded twice into quarters and a hole is punched in the center. When unfolded, how many holes appear?',
      sub: 'Tests spatial visualization (used in IIT UCEED Design & Engineering Graphics).',
      render: () => (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {['4 holes', '2 holes', '8 holes', '1 hole'].map((opt, idx) => (
            <button
              key={opt}
              onClick={() => setForm({ ...form, puzzle2: idx })}
              className={`p-4 rounded-xl border text-center font-bold text-sm transition-all cursor-pointer ${
                form.puzzle2 === idx
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300'
                  : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      )
    },
    {
      badge: 'Step 6 • Quick Aptitude Puzzle 3 of 3 (Systems Thinking)',
      prompt: 'You want to help 500 students find clean drinking water coolers on a big campus. What is your first step?',
      sub: 'Tests structured problem-solving style.',
      render: () => (
        <div className="space-y-2.5">
          {[
            'Immediately buy expensive GPS hardware before asking students',
            'Write a 50-page theory report with no map',
            'Walk the campus, sketch a clear visual map of working coolers, and build a simple mobile lookup'
          ].map((opt, idx) => (
            <button
              key={opt}
              onClick={() => setForm({ ...form, puzzle3: idx })}
              className={`w-full p-3.5 rounded-xl border text-left text-sm font-medium transition-all cursor-pointer ${
                form.puzzle3 === idx
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 font-semibold'
                  : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
      )
    },
    {
      badge: 'Step 7 • Weekly Time Budget',
      prompt: 'How many focused hours per week can you commit outside regular classes?',
      sub: 'Your AI Agent will size your Mon–Sun checklist strictly inside this budget.',
      render: () => (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { hrs: 5, label: '5 hrs / week', desc: '45m x 5 days (Exam-safe)' },
            { hrs: 8, label: '8–10 hrs / week', desc: '45m daily + weekend project' },
            { hrs: 15, label: '15+ hrs / week', desc: 'Deep Olympiad / Hackathon sprint' }
          ].map((opt) => (
            <button
              key={opt.hrs}
              onClick={() => setForm({ ...form, hoursPerWeek: opt.hrs })}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                form.hoursPerWeek === opt.hrs
                  ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60'
                  : 'border-slate-200 dark:border-slate-800 hover:border-indigo-300'
              }`}
            >
              <div className="font-bold text-base text-indigo-600 dark:text-indigo-400">{opt.label}</div>
              <div className="text-xs text-slate-500 mt-1">{opt.desc}</div>
            </button>
          ))}
        </div>
      )
    }
  ];

  const recommendations = useMemo(
    () => computeStageRecommendations({ ...form, puzzleScore }),
    [form, puzzleScore]
  );

  if (showResults) {
    return (
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
              <Puzzle className="w-3.5 h-3.5" /> Aptitude Score: {puzzleScore}/3 • Top 3 Matches Ready
            </span>
            <button
              onClick={() => setShowResults(false)}
              className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              ← Edit Answers
            </button>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mt-3">
            Top 3 Recommended Paths for {form.name} ({STAGES.find((s) => s.id === form.stage)?.label})
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Each recommendation includes emerging career connections and an honest "Why not the others" note. Pick one to build your roadmap—you can switch anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {recommendations.map((rec, idx) => (
            <div
              key={rec.track.id}
              className={`rounded-2xl border p-5 flex flex-col justify-between ${
                idx === 0
                  ? 'border-indigo-600 bg-white dark:bg-slate-900 shadow-md ring-1 ring-indigo-600/20'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-600 text-white">
                    {rec.match}% Match
                  </span>
                  {idx === 0 && (
                    <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">#1 Top Pick</span>
                  )}
                </div>

                <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-3">{rec.track.title}</h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{rec.track.outcomeLabel}</p>

                <div className="mt-3 flex flex-wrap gap-1">
                  {(rec.track.emergingCareers || []).map((ec) => (
                    <span
                      key={ec}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300"
                    >
                      {ec}
                    </span>
                  ))}
                </div>

                <div className="mt-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                  <strong>Why this fits: </strong>
                  {rec.reason}
                </div>

                <div className="mt-2.5 p-3 rounded-xl border border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  <strong className="text-slate-700 dark:text-slate-300">Why not the others: </strong>
                  {rec.whyNotOthers}
                </div>
              </div>

              <button
                onClick={() => onComplete({ ...form, selectedTrack: rec.track.id })}
                className={`mt-5 w-full py-2.5 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                  idx === 0
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                    : 'bg-slate-100 hover:bg-indigo-600 text-slate-900 hover:text-white dark:bg-slate-800 dark:text-white dark:hover:bg-indigo-600'
                }`}
              >
                <span>Lock This Roadmap</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const currentQ = questions[step];
  const progressPct = Math.round(((step + 1) / questions.length) * 100);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xs">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
          <span>{currentQ.badge}</span>
          <span className="text-indigo-600 dark:text-indigo-400">{progressPct}%</span>
        </div>
        <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden mb-6">
          <div className="h-full bg-indigo-600 transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>

        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">{currentQ.prompt}</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 mb-6">{currentQ.sub}</p>

        <div>{currentQ.render()}</div>

        <div className="mt-8 pt-5 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <button
            onClick={() => setStep(Math.max(0, step - 1))}
            disabled={step === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 disabled:opacity-30 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          {step < questions.length - 1 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
            >
              <span>Next</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={() => setShowResults(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>See My Top 3 Matches</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 12. BLOCK 2: VISUAL ROADMAP VIEW
// ============================================================================

function RoadmapView({
  profile,
  currentTrack,
  allMilestones,
  roadmapStats,
  onToggleMilestone,
  onSwitchTrack,
  onApplyAlternative,
  onNavigate
}) {
  const [showAlt, setShowAlt] = useState(false);
  const completedSet = new Set(profile.completedMilestones || []);
  const stageTracks = getTracksForStage(profile.stage || 'class10');

  const horizons = [
    { key: 'short', title: 'Short-Term Horizon (Next 4 Weeks)', sub: 'Immediate confidence builders & starter artifacts', pct: roadmapStats.short },
    { key: 'mid', title: 'Mid-Term Horizon (6–12 Months)', sub: 'Core exams, certifications & portfolio depth', pct: roadmapStats.mid },
    { key: 'long', title: 'Long-Term Horizon (3–5 Years)', sub: 'Degree, internships & first career launch', pct: roadmapStats.long }
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Visual Step-by-Step Roadmap
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                {roadmapStats.totalPct}% Complete
              </span>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              {profile.focusNote || currentTrack.title}
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {currentTrack.tagline} • {currentTrack.outcomeLabel}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <label className="text-xs font-semibold text-slate-500">Path:</label>
            <select
              value={currentTrack.id}
              onChange={(e) => onSwitchTrack(e.target.value)}
              className="rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs font-semibold cursor-pointer"
            >
              {stageTracks.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex justify-between text-xs font-medium text-slate-500 mb-1.5">
            <span>{roadmapStats.totalDone} of {roadmapStats.totalCount} milestones ticked off</span>
            <span>Ticking a milestone boosts your Skill-Gap levels & updates your Weekly Plan</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-indigo-600 dark:bg-indigo-400 rounded-full transition-all duration-500"
              style={{ width: `${roadmapStats.totalPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Horizon Cards */}
      <div className="space-y-6">
        {horizons.map((h) => {
          const items = allMilestones.filter((m) => m.horizon === h.key);
          return (
            <div
              key={h.key}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs"
            >
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">{h.title}</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{h.sub}</p>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 dark:bg-slate-800">
                  {h.pct}% Done
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {items.map((m) => {
                  const done = completedSet.has(m.id);
                  return (
                    <div
                      key={m.id}
                      onClick={() => onToggleMilestone(m)}
                      className={`p-4 rounded-xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                        done
                          ? 'border-emerald-200/80 dark:border-emerald-900/50 bg-emerald-50/40 dark:bg-emerald-950/20'
                          : 'border-slate-200/80 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 bg-slate-50/40 dark:bg-slate-800/30'
                      }`}
                    >
                      <button type="button" className="mt-0.5 shrink-0">
                        {done ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Circle className="w-5 h-5 text-slate-400" />
                        )}
                      </button>

                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                            {m.type}
                          </span>
                          <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                            <Clock className="w-3 h-3" /> {m.effort}
                          </span>
                        </div>
                        <h3 className={`text-sm sm:text-base font-semibold mt-1.5 ${done ? 'line-through text-slate-400' : 'text-slate-900 dark:text-white'}`}>
                          {m.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">{m.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Alternative Pathway */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
        <button
          onClick={() => setShowAlt(!showAlt)}
          className="w-full flex items-center justify-between text-left cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <Layers className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            <div>
              <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                Alternative Pathway: {currentTrack.alternativeTrack.title}
              </h3>
              <p className="text-xs text-slate-500">Always keep a smart Plan-B ready—tap to view</p>
            </div>
          </div>
          {showAlt ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
        </button>

        {showAlt && (
          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-slate-600 dark:text-slate-300">{currentTrack.alternativeTrack.reason}</p>
            <button
              onClick={() => onApplyAlternative(currentTrack.alternativeTrack.title)}
              className="px-4 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-xs font-semibold shrink-0 cursor-pointer"
            >
              {currentTrack.alternativeTrack.shiftAction}
            </button>
          </div>
        )}
      </div>

      <NextStepCTA
        subtext="Check your current vs. target skill levels and follow a calm 45-minute daily learning routine."
        label="Go to Learn & Upskill"
        onClick={() => onNavigate('learn')}
      />
    </div>
  );
}

// ============================================================================
// 13. BLOCK 3: LEARN & UPSKILL (SKILL-GAP BARS + 45-MIN PLAN + MICRO-TASKS)
// ============================================================================

function LearnUpskillView({
  profile,
  currentTrack,
  skillGaps,
  onUpdateSkillLevel,
  onCompleteSkillTask,
  onNavigate
}) {
  const [selectedSkillId, setSelectedSkillId] = useState(skillGaps[0]?.id || 'math_logic');
  const activeSkill = skillGaps.find((s) => s.id === selectedSkillId) || skillGaps[0];
  const bundle = SKILL_RESOURCES[activeSkill?.id] || SKILL_RESOURCES.python_c10;
  const isTaskDone = (profile.completedSkillTasks || []).includes(activeSkill?.id);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          Skill-Gap Analysis & Daily 45-Min Engine
        </span>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
          Learn & Upskill for {currentTrack.title}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Tap any skill below to see 3 curated free resources, a 45-minute daily plan, and a hands-on micro-task.
        </p>
      </div>

      {/* Skill Gap Bar Chart */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-bold text-base text-slate-900 dark:text-white">
            Current Level vs. Required Level (1–5 Scale)
          </h2>
          <div className="flex items-center gap-4 text-xs">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-xs bg-indigo-600 inline-block" /> Current
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-xs bg-indigo-200 dark:bg-indigo-900 inline-block" /> Required
            </span>
          </div>
        </div>

        {skillGaps.map((skill) => {
          const isSelected = skill.id === activeSkill?.id;
          return (
            <div
              key={skill.id}
              onClick={() => setSelectedSkillId(skill.id)}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                isSelected
                  ? 'border-indigo-600 bg-indigo-50/50 dark:bg-indigo-950/30'
                  : 'border-slate-100 dark:border-slate-800 hover:border-indigo-200'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-slate-900 dark:text-white">{skill.name}</span>
                  {skill.gap > 0 ? (
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                      Gap: -{skill.gap}
                    </span>
                  ) : (
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                      Ready ✓
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                  <span className="text-xs text-slate-500">
                    <strong className="text-slate-900 dark:text-white">{skill.current}</strong> / {skill.target}
                  </span>
                  <input
                    type="range"
                    min="1"
                    max="5"
                    step="0.5"
                    value={skill.current}
                    onChange={(e) => onUpdateSkillLevel(skill.id, e.target.value)}
                    className="w-24 accent-indigo-600 cursor-pointer"
                  />
                </div>
              </div>

              <div className="relative h-3 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-indigo-200/80 dark:bg-indigo-900/60 rounded-full"
                  style={{ width: `${(skill.target / 5) * 100}%` }}
                />
                <div
                  className="relative h-full bg-indigo-600 dark:bg-indigo-400 rounded-full transition-all duration-300"
                  style={{ width: `${(skill.current / 5) * 100}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* 45-Min Plan + Curated Free Resources */}
      {activeSkill && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                <Clock className="w-3.5 h-3.5" /> Daily 45-Minute Split
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-2.5">{activeSkill.name}</h3>

              <div className="mt-4 space-y-2.5 text-xs sm:text-sm">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <strong className="text-indigo-600 dark:text-indigo-400">1. </strong>{bundle.dailyPlan.concept}
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <strong className="text-indigo-600 dark:text-indigo-400">2. </strong>{bundle.dailyPlan.practice}
                </div>
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60">
                  <strong className="text-indigo-600 dark:text-indigo-400">3. </strong>{bundle.dailyPlan.artifact}
                </div>
              </div>

              <div className="mt-4 p-4 rounded-xl border border-indigo-200/80 dark:border-indigo-800/70 bg-indigo-50/50 dark:bg-indigo-950/30">
                <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 mb-1">
                  Practical Micro-Task
                </div>
                <p className="text-sm text-slate-800 dark:text-slate-200">{bundle.miniTask}</p>
              </div>
            </div>

            <button
              onClick={() => onCompleteSkillTask(activeSkill.id)}
              className={`mt-5 w-full py-2.5 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer ${
                isTaskDone ? 'bg-emerald-600 text-white' : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isTaskDone ? 'Completed (+0.5 Skill XP Applied)' : 'Complete Practical Task (+0.5 Skill XP)'}</span>
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Curated Free Resources</span>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
              Top 3 Free Picks for {activeSkill.name}
            </h3>
            <p className="text-xs text-slate-500 mt-1 mb-4">
              Avoid tutorial overload—pick just one resource below and pair it with the 45-minute routine.
            </p>

            <div className="space-y-3">
              {bundle.resources.map((res, idx) => (
                <a
                  key={idx}
                  href={res.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block p-4 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-400 bg-slate-50/50 dark:bg-slate-800/40 transition-all group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                        {res.type}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-1.5 group-hover:text-indigo-600">
                        {res.title}
                      </h4>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 shrink-0 mt-1" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      <NextStepCTA
        subtext="Turn what you're learning into tangible proof-of-work projects with step-by-step build plans."
        label="Go to Build & Showcase"
        onClick={() => onNavigate('build')}
      />
    </div>
  );
}

// ============================================================================
// 14. BLOCK 4: BUILD & SHOWCASE (3 MATCHED PROJECTS + GITHUB/PORTFOLIO CHECKLIST)
// ============================================================================

function BuildShowcaseView({
  profile,
  currentTrack,
  onToggleGithubCheck,
  onAddProjectToRoadmap,
  onNavigate
}) {
  const stage = profile.stage || 'class10';
  const projects = PROJECT_IDEAS_SEED[stage] || PROJECT_IDEAS_SEED.btech;
  const checkedSet = new Set(profile.completedGithubChecks || []);
  const addedIds = new Set((profile.customMilestones || []).map((m) => m.id));

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs">
        <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
          Block 4 • Build & Showcase Proof-of-Work
        </span>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
          3 Stage-Matched Projects for {profile.name}
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Curated for <strong>{currentTrack.title}</strong> so you build real artifacts instead of passively watching tutorials.
        </p>
      </div>

      {/* 3 Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {projects.map((proj) => {
          const isAdded = addedIds.has(proj.id);
          return (
            <div
              key={proj.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                    {proj.difficulty}
                  </span>
                </div>

                <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mt-3">
                  {proj.title}
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                  {proj.whyItFits}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {proj.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  <div className="text-xs font-bold text-slate-800 dark:text-slate-200">Step-by-Step Build Plan:</div>
                  {proj.steps.map((st, idx) => (
                    <div key={idx} className="text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2">
                      <span className="font-bold text-indigo-600 dark:text-indigo-400">{idx + 1}.</span>
                      <span>{st}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onAddProjectToRoadmap(proj)}
                disabled={isAdded}
                className={`mt-5 w-full py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                  isAdded
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>{isAdded ? 'Added to Short-Term Roadmap ✓' : 'Add to My Roadmap'}</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Interactive GitHub / Portfolio README Checklist */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Portfolio & GitHub README Readiness Checklist
            </h3>
            <p className="text-xs text-slate-500">
              Make every project look clean and recruiter/mentor-ready
            </p>
          </div>
          <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">
            {checkedSet.size}/{GITHUB_CHECKLIST_ITEMS.length} Ready
          </span>
        </div>

        <div className="space-y-2">
          {GITHUB_CHECKLIST_ITEMS.map((item) => {
            const done = checkedSet.has(item.id);
            return (
              <button
                key={item.id}
                onClick={() => onToggleGithubCheck(item.id)}
                className="w-full p-3 rounded-xl border border-slate-100 dark:border-slate-800 hover:border-indigo-200 flex items-center gap-3 text-left text-xs sm:text-sm cursor-pointer"
              >
                {done ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-400 shrink-0" />
                )}
                <span className={done ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-200'}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <NextStepCTA
        subtext="Discover Olympiads, hackathons, workshops, and scholarships matched to your stage with .ics calendar reminders."
        label="Explore Opportunities Radar"
        onClick={() => onNavigate('opportunities')}
      />
    </div>
  );
}

// ============================================================================
// 15. BLOCK 5: OPPORTUNITIES RADAR (STAGE-FILTERED + .ICS REMINDERS)
// ============================================================================

function OpportunitiesRadarView({
  profile,
  currentStageObj,
  stageOpportunities,
  onToggleReminder,
  onAskAgentPrep,
  onNavigate
}) {
  const [filter, setFilter] = useState('All');
  const reminderSet = new Set(profile.reminders || []);

  const filtered = useMemo(() => {
    return stageOpportunities.filter((opp) => {
      if (filter === 'All') return true;
      if (filter === 'HighFit') return opp.fitScore >= 80;
      if (filter === 'Saved') return reminderSet.has(opp.id);
      return opp.category === filter;
    });
  }, [stageOpportunities, filter, reminderSet]);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Stage-Filtered & Offline Seeded • {stageOpportunities.length} Opportunities
            </span>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              Opportunities Radar ({currentStageObj.label})
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Each opportunity computes a live Fit Score % against {profile.name}’s skills & path, with downloadable .ics calendar invites.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {['All', 'HighFit', 'Olympiad', 'Hackathon', 'Internship', 'Workshop', 'Scholarship', 'Saved'].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  filter === tab
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {tab === 'HighFit' ? 'High Fit (80%+)' : tab === 'Saved' ? `Reminders (${reminderSet.size})` : tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-10 text-center">
          <p className="text-sm text-slate-500">No items under "{filter}" for {currentStageObj.short}.</p>
          <button
            onClick={() => setFilter('All')}
            className="mt-3 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
          >
            Show All Stage Opportunities
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((opp) => {
            const hasReminder = reminderSet.has(opp.id);
            return (
              <div
                key={opp.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-slate-100 dark:bg-slate-800">
                        {opp.category}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-200/70 dark:border-indigo-800">
                        {opp.fitScore}% Fit Score
                      </span>
                    </div>

                    <span
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold ${
                        opp.daysLeft <= 4
                          ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                          : opp.daysLeft <= 12
                          ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                          : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300'
                      }`}
                    >
                      Closes in {opp.daysLeft}d • {opp.deadlineLabel}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-3">{opp.title}</h2>
                  <p className="text-xs font-medium text-slate-500 mt-0.5">
                    {opp.organizer} • {opp.location}
                  </p>

                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-3 leading-relaxed">{opp.summary}</p>

                  <div className="mt-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 space-y-1.5 text-xs">
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">Eligibility:</span>
                      <span className="font-semibold text-emerald-700 dark:text-emerald-400 text-right">
                        ✓ {opp.eligibility}
                      </span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-slate-500">Outcome / Award:</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200 text-right">
                        {opp.stipendOrPrize}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Row: In-app Reminder + .ICS Calendar Download + 3-Day Prep Plan */}
                <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => onToggleReminder(opp, false)}
                    className={`flex-1 py-2 px-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-colors cursor-pointer ${
                      hasReminder
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300'
                        : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {hasReminder ? <BellRing className="w-3.5 h-3.5" /> : <Bell className="w-3.5 h-3.5" />}
                    <span>{hasReminder ? 'Saved' : 'Remind Me'}</span>
                  </button>

                  <button
                    onClick={() => onToggleReminder(opp, true)}
                    title="Download .ics Calendar Event"
                    className="py-2 px-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-center gap-1 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>.ics</span>
                  </button>

                  <button
                    onClick={() => onAskAgentPrep(opp)}
                    className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>3-Day Prep</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <NextStepCTA
        subtext="Open your AI Career Agent to see how your deadlines, skill gaps, and weekly tasks fit together."
        label="Open AI Career Agent"
        onClick={() => onNavigate('agent')}
      />
    </div>
  );
}

// ============================================================================
// 16. BLOCK 8: AI CAREER AGENT (WEEKLY PLAN + PROPOSALS + VOICE + TELUGU/HINDI)
// ============================================================================

function AICareerAgentView({
  compact = false,
  profile,
  setProfile,
  currentTrack,
  roadmapStats,
  weeklyTasks,
  weeklyStats,
  skillGaps,
  stageOpportunities,
  toggleWeeklyTask,
  geminiKey,
  setGeminiKey,
  showToast,
  onNavigate
}) {
  const [chatInput, setChatInput] = useState('');
  const [language, setLanguage] = useState('English'); // English | Telugu | Hindi
  const [isListening, setIsListening] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [editingProposalId, setEditingProposalId] = useState(null);
  const [editedTitle, setEditedTitle] = useState('');
  const [showKeyBox, setShowKeyBox] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const urgentOpp = stageOpportunities[0];
  const proposals = profile.proposals || [];
  const chatHistory = profile.chatHistory || [];

  // Voice Input via Web Speech API
  const handleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      showToast('Voice input works best in Chrome/Edge—type your question below!');
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = language === 'Telugu' ? 'te-IN' : language === 'Hindi' ? 'hi-IN' : 'en-IN';
    recognition.interimResults = false;
    setIsListening(true);

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript;
      if (transcript) {
        setChatInput(transcript);
        handleSendChat(transcript);
      }
      setIsListening(false);
    };
    recognition.onerror = () => {
      setIsListening(false);
      showToast('Could not capture audio—please try again or type below.');
    };
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  // Regenerate Mon-Sun Weekly Plan (Gemini Structured Output + Deterministic Fallback)
  const handleRegenerateWeek = async () => {
    setIsGenerating(true);
    const aiPlan = await callGeminiWithRAG({
      apiKey: geminiKey,
      promptType: 'weekly_plan',
      userPrompt: `Generate a realistic Mon-Sun 7-day career action plan within ${profile.hoursPerWeek || 8} hours/week.`,
      language,
      profile,
      currentTrack,
      skillGaps,
      stageOpportunities
    });

    const finalPlan = aiPlan || generateWeeklyPlanFromState(profile);
    setProfile((prev) => ({ ...prev, weeklyPlan: finalPlan }));
    setIsGenerating(false);
    showToast(aiPlan ? 'Generated Gemini structured JSON weekly plan!' : 'Synced fresh Mon–Sun plan from your live progress!');
  };

  // Compassionate Re-Plan when tasks are missed (Zero guilt/scolding)
  const handleAdaptMissedTasks = () => {
    setProfile((prev) => {
      const list = prev.weeklyPlan && prev.weeklyPlan.length ? prev.weeklyPlan : generateWeeklyPlanFromState(prev);
      const pendingCount = list.filter((t) => !t.done).length;
      const adapted = list.map((t, idx) => {
        if (t.done) return t;
        return {
          ...t,
          duration: idx < 4 ? '25m (Light)' : '35m (Weekend)',
          title: t.title.replace(/^\[Light Re-Plan\]\s*/, '')
        };
      }).map((t) => (t.done ? t : { ...t, title: `[Light Re-Plan] ${t.title}` }));

      const reassuringReply =
        language === 'Telugu'
          ? `ఏం పర్వాలేదు ${prev.name}! స్కూల్/కాలేజీ పనులు ఉన్నప్పుడు ఇలా జరగడం సహజం. మిగిలిన ${pendingCount} టాస్క్‌లను ఒత్తిడి లేకుండా 25 నిమిషాల చిన్న బ్లాక్‌లుగా సర్దుబాటు చేశాను.`
          : language === 'Hindi'
          ? `कोई बात नहीं ${prev.name}! पढ़ाई और एग्ज़ाम के बीच ऐसा होना बिल्कुल सामान्य है। मैंने बाकी ${pendingCount} टास्क को बिना किसी दबाव के 25-मिनट के हल्के ब्लॉक में री-प्लान कर दिया है।`
          : `Zero guilt at all, ${prev.name}! Busy school/college days happen. I’ve gently trimmed your ${pendingCount} remaining tasks into calm 25-minute micro-blocks so you keep momentum without stress.`;

      return {
        ...prev,
        weeklyPlan: adapted,
        chatHistory: [...(prev.chatHistory || []), { id: `a-${Date.now()}`, sender: 'agent', text: reassuringReply }]
      };
    });
    showToast('Week re-planned kindly—lighter 25m blocks, zero guilt!');
  };

  // Human-in-the-loop Proposal Accept / Edit / Reject
  const handleAcceptProposal = (prop, customTitle) => {
    const finalTitle = customTitle || prop.title;
    setProfile((prev) => {
      const updatedProposals = (prev.proposals || []).map((p) =>
        p.id === prop.id ? { ...p, status: 'accepted', title: finalTitle } : p
      );
      const nextCustom = [...(prev.customMilestones || [])];
      let nextFocus = prev.focusNote;

      if (prop.actionType === 'add_milestone' && prop.payload) {
        const mObj = { ...prop.payload, title: customTitle || prop.payload.title };
        if (!nextCustom.some((m) => m.id === mObj.id)) nextCustom.push(mObj);
      } else if (prop.actionType === 'set_focus_note') {
        nextFocus = customTitle || prop.payload;
      }

      const next = {
        ...prev,
        proposals: updatedProposals,
        customMilestones: nextCustom,
        focusNote: nextFocus,
        chatHistory: [
          ...(prev.chatHistory || []),
          {
            id: `a-${Date.now()}`,
            sender: 'agent',
            text: `Done! Applied your decision: "${finalTitle}". Your roadmap and weekly checklist are now updated.`
          }
        ]
      };
      next.weeklyPlan = generateWeeklyPlanFromState(next);
      return next;
    });
    setEditingProposalId(null);
    showToast('Proposal accepted & applied to Roadmap!');
  };

  const handleRejectProposal = (propId) => {
    setProfile((prev) => ({
      ...prev,
      proposals: (prev.proposals || []).map((p) => (p.id === propId ? { ...p, status: 'rejected' } : p))
    }));
    showToast('Proposal rejected—you stay 100% in control.');
  };

  // Data-Grounded Chat (English / Telugu / Hindi + Gemini API + Offline Fallback)
  const handleSendChat = async (overridePrompt) => {
    const query = (overridePrompt || chatInput).trim();
    if (!query) return;
    setChatInput('');

    setProfile((prev) => ({
      ...prev,
      chatHistory: [...(prev.chatHistory || []), { id: `u-${Date.now()}`, sender: 'user', text: query }]
    }));
    setIsGenerating(true);

    const geminiReply = await callGeminiWithRAG({
      apiKey: geminiKey,
      promptType: 'chat',
      userPrompt: query,
      language,
      profile,
      currentTrack,
      skillGaps,
      stageOpportunities
    });

    if (geminiReply) {
      setProfile((prev) => ({
        ...prev,
        chatHistory: [...(prev.chatHistory || []), { id: `a-${Date.now()}`, sender: 'agent', text: geminiReply }]
      }));
      setIsGenerating(false);
      return;
    }

    // Grounded Offline Fallback in English / Telugu / Hindi
    setTimeout(() => {
      const lower = query.toLowerCase();
      const topGap = [...skillGaps].sort((a, b) => b.gap - a.gap)[0];
      let reply = '';

      if (language === 'Telugu') {
        reply = `${profile.name}, మీ ప్రస్తుత ప్రోగ్రెస్ (${roadmapStats.totalPct}% రోడ్‌మ్యాప్ పూర్తి, వారానికి ${profile.hoursPerWeek} గంటలు) ప్రకారం మీ లక్ష్యం (**${currentTrack.title}**) ఖచ్చితంగా సాధించదగినదే! ఈ వారం **${topGap?.name}** పై రోజుకు 45 నిమిషాలు సాధన చేస్తూ, ${urgentOpp?.daysLeft} రోజుల్లో ముగిసే **${urgentOpp?.title}** కోసం సిద్ధమవ్వండి.`;
      } else if (language === 'Hindi') {
        reply = `${profile.name}, आपके लाइव डेटा (${roadmapStats.totalPct}% रोडमैप पूरा, ${profile.hoursPerWeek} घंटे/सप्ताह) के अनुसार आपका लक्ष्य (**${currentTrack.title}**) बिल्कुल व्यावहारिक है! इस सप्ताह **${topGap?.name}** पर रोज़ 45 मिनट अभ्यास करें और ${urgentOpp?.daysLeft} दिनों में बंद होने वाले **${urgentOpp?.title}** के लिए तैयारी करें।`;
      } else if (lower.includes('bipc') || lower.includes('switch')) {
        reply = `Great question, ${profile.name}! Yes—even if someone chooses BiPC after Class 10, they can still enter Computer Science & Computational Biology via **MBiPC (taking Maths as an optional subject)**, **IISER Aptitude Test (IAT)**, or **B.Tech Biotechnology / Bioinformatics** programs. Right now, your **${currentTrack.title}** path keeps both engineering and design open from Day 1.`;
      } else if (lower.includes('realistic') || lower.includes('late')) {
        reply = `100% realistic, ${profile.name}! You are at **${profile.year}** (${profile.college}) with **${profile.hoursPerWeek} hrs/week** budgeted. You've already completed **${roadmapStats.totalPct}%** of your ${currentTrack.title} roadmap and **${weeklyStats.done}/${weeklyStats.total}** weekly tasks. Staying steady with 45-min daily blocks puts you ahead of most peers.`;
      } else if (lower.includes('3-day') || lower.includes('prep') || lower.includes('contest') || lower.includes('hackathon')) {
        reply = `Here is your 3-Day Prep Plan for **${urgentOpp?.title}** (${urgentOpp?.fitScore}% fit):\n• **Day 1 (45m):** Review eligibility (${urgentOpp?.eligibility}) and 5 past sample problems.\n• **Day 2 (60m):** ${urgentOpp?.prepTip}\n• **Day 3 (45m):** Do a timed practice run and submit before ${urgentOpp?.deadlineLabel}.`;
      } else {
        reply = `Based on your live profile (${roadmapStats.totalPct}% roadmap complete, ${weeklyStats.done}/${weeklyStats.total} weekly tasks done): your highest-impact move right now is closing your **${topGap?.name}** gap (${topGap?.current}/${topGap?.target}) via 45-min daily blocks while preparing for **${urgentOpp?.title}** (${urgentOpp?.daysLeft} days left).`;
      }

      setProfile((prev) => ({
        ...prev,
        chatHistory: [...(prev.chatHistory || []), { id: `a-${Date.now()}`, sender: 'agent', text: reply }]
      }));
      setIsGenerating(false);
    }, 300);
  };

  // Generate Parent / Mentor Shareable Summary
  const mentorSummaryText = useMemo(() => {
    return [
      `PATHPILOT WEEKLY MENTOR & PARENT BRIEF`,
      `Student: ${profile.name} (${profile.year} • ${profile.college})`,
      `Chosen Path: ${profile.focusNote || currentTrack.title}`,
      `Roadmap Progress: ${roadmapStats.totalPct}% (${roadmapStats.totalDone}/${roadmapStats.totalCount} milestones)`,
      `This Week's Plan (${weeklyStats.done}/${weeklyStats.total} completed • ${profile.hoursPerWeek} hrs/week budget):`,
      ...weeklyTasks.map((t) => `  [${t.done ? 'x' : ' '}] ${t.day} (${t.duration}): ${t.title}`),
      `Upcoming Deadline: ${urgentOpp?.title} (${urgentOpp?.deadlineLabel}, ${urgentOpp?.fitScore}% Fit)`
    ].join('\n');
  }, [profile, currentTrack, roadmapStats, weeklyStats, weeklyTasks, urgentOpp]);

  return (
    <div className="space-y-6">
      {/* Proactive Deadline Nudge */}
      {urgentOpp && (
        <div className="rounded-2xl border border-indigo-200 dark:border-indigo-500/40 bg-indigo-50/90 dark:bg-indigo-950/40 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 mt-0.5">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
                Proactive Agent Nudge
              </div>
              <p className="text-sm font-medium text-slate-900 dark:text-white mt-0.5">
                <strong>{urgentOpp.title}</strong> closes in <strong>{urgentOpp.daysLeft} days</strong> and fits your interests ({urgentOpp.fitScore}% match). Want a 3-day prep plan?
              </p>
            </div>
          </div>
          <button
            onClick={() => handleSendChat(`Give me a 3-day prep plan for ${urgentOpp.title}`)}
            className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shrink-0 cursor-pointer"
          >
            Yes, Build 3-Day Plan
          </button>
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? '' : 'lg:grid-cols-12'} gap-6`}>
        {/* LEFT: MON-SUN WEEKLY ACTION PLAN */}
        <div className={`${compact ? '' : 'lg:col-span-7'} rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs`}>
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Mon–Sun Action Plan • {weeklyStats.done}/{weeklyStats.total} Done
              </span>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
                Adaptive Weekly Checklist
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleAdaptMissedTasks}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-amber-50 hover:bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 border border-amber-200/80 dark:border-amber-800 cursor-pointer"
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Re-plan Kindly</span>
              </button>

              <button
                onClick={() => setShareModalOpen(true)}
                title="Export Weekly Plan for Parents / Mentor"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </button>

              <button
                onClick={handleRegenerateWeek}
                title="Regenerate Weekly Plan"
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          <div className="mt-4 space-y-2.5">
            {weeklyTasks.map((task) => (
              <div
                key={task.id}
                onClick={() => toggleWeeklyTask(task.id)}
                className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                  task.done
                    ? 'border-emerald-200/70 dark:border-emerald-900/50 bg-emerald-50/40 dark:bg-emerald-950/20'
                    : 'border-slate-200/80 dark:border-slate-800 hover:border-indigo-300 bg-slate-50/40 dark:bg-slate-800/30'
                }`}
              >
                <button type="button" className="mt-0.5 shrink-0">
                  {task.done ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-400" />
                  )}
                </button>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-200/80 dark:bg-slate-800">
                      {task.day}
                    </span>
                    <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">
                      {task.category}
                    </span>
                    <span className="text-xs text-slate-400 ml-auto">{task.duration}</span>
                  </div>
                  <p className={`text-sm font-medium mt-1 ${task.done ? 'line-through text-slate-400' : 'text-slate-800 dark:text-slate-100'}`}>
                    {task.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: PROPOSALS (STUDENT IN CONTROL) + MULTILINGUAL VOICE CHAT */}
        <div className={`${compact ? '' : 'lg:col-span-5'} space-y-6`}>
          {/* Proposal Cards */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
            <h3 className="font-bold text-base text-slate-900 dark:text-white">
              Decision Proposals (You Stay in Control)
            </h3>
            <p className="text-xs text-slate-500 mb-3">
              Major path or milestone changes never happen automatically—accept, edit, or reject.
            </p>

            <div className="space-y-3">
              {proposals.map((prop) => (
                <div
                  key={prop.id}
                  className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                      {prop.badge}
                    </span>
                    {prop.status !== 'pending' && (
                      <span
                        className={`text-[11px] font-bold uppercase ${
                          prop.status === 'accepted' ? 'text-emerald-600' : 'text-slate-400'
                        }`}
                      >
                        {prop.status}
                      </span>
                    )}
                  </div>

                  {editingProposalId === prop.id ? (
                    <div className="mt-2 space-y-2">
                      <input
                        type="text"
                        value={editedTitle}
                        onChange={(e) => setEditedTitle(e.target.value)}
                        className="w-full rounded-lg border border-indigo-400 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-medium"
                      />
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleAcceptProposal(prop, editedTitle)}
                          className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
                        >
                          Save & Accept
                        </button>
                        <button
                          onClick={() => setEditingProposalId(null)}
                          className="px-3 py-1 rounded-lg border border-slate-300 dark:border-slate-700 text-xs cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white mt-2">{prop.title}</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">{prop.rationale}</p>
                      <p className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400 mt-1.5">
                        Impact: {prop.impact}
                      </p>

                      {prop.status === 'pending' && (
                        <div className="mt-3 flex items-center gap-2">
                          <button
                            onClick={() => handleAcceptProposal(prop)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" /> Accept
                          </button>
                          <button
                            onClick={() => {
                              setEditingProposalId(prop.id);
                              setEditedTitle(prop.title);
                            }}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" /> Edit
                          </button>
                          <button
                            onClick={() => handleRejectProposal(prop.id)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-slate-500 hover:text-rose-600 text-xs font-semibold cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" /> Reject
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Agent Chat with Language Toggle & Voice Input */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">Ask PathPilot</h3>
              </div>

              <div className="flex items-center gap-1.5">
                {['English', 'Telugu', 'Hindi'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`px-2 py-0.5 rounded-md text-[11px] font-semibold cursor-pointer ${
                      language === lang
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {lang === 'Telugu' ? 'తెలుగు' : lang === 'Hindi' ? 'हिंदी' : 'EN'}
                  </button>
                ))}
                <button
                  onClick={() => setShowKeyBox(!showKeyBox)}
                  className="text-[11px] text-slate-400 hover:text-indigo-500 ml-1 cursor-pointer"
                >
                  API
                </button>
              </div>
            </div>

            {showKeyBox && (
              <div className="mb-3 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <input
                  type="password"
                  value={geminiKey}
                  onChange={(e) => setGeminiKey(e.target.value)}
                  placeholder="Optional Gemini API key (uses grounded offline engine if empty)"
                  className="w-full text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg px-2.5 py-1.5"
                />
              </div>
            )}

            <div className="max-h-56 overflow-y-auto space-y-2.5 pr-1 mb-3">
              {chatHistory.map((m) => (
                <div
                  key={m.id}
                  className={`p-3 rounded-xl text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                    m.sender === 'user'
                      ? 'bg-indigo-600 text-white ml-8'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 mr-4'
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {isGenerating && (
                <div className="text-xs text-slate-400 animate-pulse px-2">PathPilot is grounding answer in your profile...</div>
              )}
            </div>

            {/* Quick Suggested Prompts */}
            <div className="flex flex-wrap gap-1.5 mb-3">
              {[
                'Is my goal realistic?',
                'Can I switch to CS after BiPC?',
                'Give me a 3-day prep plan'
              ].map((q) => (
                <button
                  key={q}
                  onClick={() => handleSendChat(q)}
                  className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-indigo-50 hover:bg-indigo-100 text-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-300 cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input with Mic + Send */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendChat();
              }}
              className="flex items-center gap-2"
            >
              <button
                type="button"
                onClick={handleVoiceInput}
                title="Voice Input"
                className={`p-2.5 rounded-xl border cursor-pointer ${
                  isListening
                    ? 'border-rose-500 bg-rose-50 text-rose-600 animate-pulse'
                    : 'border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                }`}
              >
                {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>

              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder={`Ask in ${language} using your real progress...`}
                className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3.5 py-2 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />

              <button
                type="submit"
                aria-label="Send message"
                className="p-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Share Weekly Plan with Parent / Mentor Modal */}
      {shareModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Share Weekly Plan with Parents or Mentor
              </h3>
              <button onClick={() => setShareModalOpen(false)} className="p-1 rounded-lg cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
            <pre className="mt-4 p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs whitespace-pre-wrap font-mono text-slate-700 dark:text-slate-300">
              {mentorSummaryText}
            </pre>
            <div className="mt-4 flex justify-end gap-2">
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(mentorSummaryText);
                  setCopiedSummary(true);
                  setTimeout(() => setCopiedSummary(false), 2500);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copiedSummary ? 'Copied Summary!' : 'Copy for WhatsApp / Email'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {!compact && (
        <NextStepCTA
          subtext="Head back to your Home Dashboard to inspect your updated progress ring and next best action."
          label="Back to Home Dashboard"
          onClick={() => onNavigate('dashboard')}
        />
      )}
    </div>
  );
}