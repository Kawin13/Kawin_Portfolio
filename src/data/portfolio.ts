export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  coverImage?: string;
  architectureSummary: string[];
  screenshotNote: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  mode?: string;
  bullets: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  duration: string;
  highlights: { label: string; value: string }[];
}

export interface CertificationGroup {
  id: string;
  issuer: string;
  title: string;
  badge?: string;
  period?: string;
  details?: string;
  items: string[];
  featured?: boolean;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: { name: string; iconKey: string }[];
}

export const portfolioData = {
  brand: 'Kawin.D',
  fullName: 'Kawin D',
  role: 'Full-Stack Developer | AI & Data Science',
  headline: 'Building Intelligent Digital Experiences.',
  availability: 'Open to Internships & Collaborations',
  location: 'Erode, Tamil Nadu, India',
  email: 'kawindharma@gmail.com',
  phone: '+91 9489136421',
  avatarUrl: '/images/kawin-portrait.jpg',
  portraitUrl: '/images/kawin-portrait.jpg',
  resumeAssetPath: '/resume/Kawin_D_Resume.pdf',
  githubUrl: 'https://github.com/Kawin13',
  linkedinUrl: 'https://www.linkedin.com/in/kawin-dharmaraj-279319273/',
  heroSummary:
    'Third-year B.Tech Artificial Intelligence and Data Science student building practical full-stack applications, REST APIs, and AI-integrated software with Python, Java, React, and FastAPI.',
  heroMarqueeIcons: [
    { name: 'Python', iconKey: 'python' },
    { name: 'React.js', iconKey: 'react' },
    { name: 'TypeScript', iconKey: 'typescript' },
    { name: 'Java', iconKey: 'java' },
    { name: 'FastAPI', iconKey: 'fastapi' },
    { name: 'Spring Boot', iconKey: 'springboot' },
    { name: 'MySQL', iconKey: 'mysql' },
    { name: 'Docker', iconKey: 'docker' },
    { name: 'Ollama', iconKey: 'ai' },
    { name: 'Git', iconKey: 'git' },
  ],
  about: {
    eyebrow: 'ABOUT ME',
    heading: 'Engineering Practical Software & AI Systems',
    subtitle: 'Combining full-stack fundamentals with applied machine learning and generative AI.',
    paragraphs: [
      'I am a third-year B.Tech Artificial Intelligence and Data Science student at VSB Engineering College, Karur (2024–2028), focused on Full-Stack, Software, Python, Java, and AI engineering.',
      'Across internships and personal projects, I have worked on backend REST APIs with FastAPI and Spring Boot, React and TypeScript interfaces, relational and in-memory data stores with MySQL, PostgreSQL, and Redis, and practical AI integrations including local LLMs via Ollama, Google Gemini, and YOLOv8 computer vision.',
    ],
    highlights: [
      {
        label: 'Academic Track',
        value: 'B.Tech AI & Data Science',
        sub: 'VSB Engineering College • 2024–2028 • CGPA 7.87 / 10',
      },
      {
        label: 'Core Focus',
        value: 'Full-Stack & Applied AI',
        sub: 'FastAPI, Spring Boot, React.js, LLMs & Computer Vision',
      },
      {
        label: 'Languages',
        value: 'English (Fluent) & Tamil (Native)',
        sub: 'Based in Erode, Tamil Nadu, India',
      },
    ],
  },
  skillsSection: {
    eyebrow: 'TECH STACK',
    heading: 'Tools I Build With',
    subtitle: 'Technologies used across my internships, coursework, and software projects.',
    categories: [
      {
        id: 'languages',
        title: 'Programming Languages',
        skills: [
          { name: 'Python', iconKey: 'python' },
          { name: 'Java', iconKey: 'java' },
          { name: 'JavaScript', iconKey: 'javascript' },
          { name: 'TypeScript', iconKey: 'typescript' },
        ],
      },
      {
        id: 'frontend',
        title: 'Frontend Development',
        skills: [
          { name: 'React.js', iconKey: 'react' },
          { name: 'Vite', iconKey: 'vite' },
          { name: 'HTML', iconKey: 'html' },
          { name: 'CSS', iconKey: 'css' },
        ],
      },
      {
        id: 'backend-db',
        title: 'Backend & Databases',
        skills: [
          { name: 'FastAPI', iconKey: 'fastapi' },
          { name: 'Spring Boot', iconKey: 'springboot' },
          { name: 'REST APIs', iconKey: 'api' },
          { name: 'MySQL', iconKey: 'mysql' },
          { name: 'Redis', iconKey: 'redis' },
          { name: 'PostgreSQL (Supabase)', iconKey: 'postgres' },
        ],
      },
      {
        id: 'ai-ml',
        title: 'AI & Data Science',
        skills: [
          { name: 'Generative AI & NLP', iconKey: 'ai' },
          { name: 'LLM Integration', iconKey: 'llm' },
          { name: 'Ollama (Qwen 8B)', iconKey: 'ollama' },
          { name: 'Gemini API', iconKey: 'gemini' },
          { name: 'YOLOv8', iconKey: 'vision' },
          { name: 'scikit-learn & XGBoost', iconKey: 'ml' },
        ],
      },
      {
        id: 'tools',
        title: 'Development Tools',
        skills: [
          { name: 'Git', iconKey: 'git' },
          { name: 'GitHub', iconKey: 'github' },
          { name: 'Docker', iconKey: 'docker' },
          { name: 'Docker Compose', iconKey: 'docker' },
          { name: 'VS Code', iconKey: 'vscode' },
          { name: 'MySQL Workbench', iconKey: 'mysql' },
        ],
      },
    ] satisfies SkillCategory[],
  },
  projectsSection: {
    eyebrow: 'PROJECTS',
    heading: 'Projects I’ve Shipped',
    subtitle: 'Selected full-stack and AI systems built with documented architectures and public repositories.',
    projects: [
      {
        id: 'zyntrix-ai',
        title: 'Zyntrix AI',
        subtitle: 'Multi-Model & Local-First AI Orchestration Platform',
        description:
          'A multi-model AI workflow orchestration platform that dynamically selects, combines, verifies, and executes AI models and agents across local Ollama and cloud providers.',
        features: [
          'Dynamic model router across 7 modes (Auto, Quality, Speed, Cost, Reasoning, Privacy) with local Ollama & cloud registries',
          'Workspace-isolated RAG context engine (ChromaDB + Sentence Transformers), memory management, and BoundedPlanner DAG execution',
          'AES-256-GCM encrypted provider keys, JWT/Google OAuth, Redis locking, RBAC, and telemetry audit logging',
        ],
        stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Vite', 'SQLAlchemy', 'Redis', 'ChromaDB', 'Ollama'],
        githubUrl: 'https://github.com/Kawin13/Zyntrix-AI',
        coverImage: '/images/zyntrix-cover.jpg',
        architectureSummary: ['FastAPI Router & DAG Engine', 'React + Vite + Zustand UI', 'ChromaDB + Redis + AES-256 Vault'],
        screenshotNote: 'Placeholder preview — project screenshot pending',
      },
      {
        id: 'recover-ai',
        title: 'RecoverAI',
        subtitle: 'Autonomous AI Revenue Recovery Agent',
        description:
          'An AI agent addressing revenue lost to failed digital payments and abandoned checkouts through real-time event ingestion, failure root-cause diagnosis, and ML propensity scoring.',
        features: [
          'Expected Recovery Value (ERV) mathematical optimizer choosing smart checkout links, WhatsApp/SMS/email prompts, or payment-method switching',
          'scikit-learn & XGBoost recovery scoring paired with Gemini-generated localized messaging and fintech guardrails',
          'Multi-tenant Supabase PostgreSQL backend, SSE live stream bus, and Razorpay test-mode integration',
        ],
        stack: ['React', 'TypeScript', 'Vite', 'Python', 'FastAPI', 'scikit-learn', 'XGBoost', 'Gemini API', 'PostgreSQL', 'Razorpay'],
        githubUrl: 'https://github.com/Kawin13/RecoverAi',
        liveUrl: 'https://recover-ai-rho-steel.vercel.app/',
        coverImage: '/images/recoverai-cover.jpg',
        architectureSummary: ['FastAPI Ingestion & Guardrails', 'XGBoost Propensity + ERV Engine', 'Gemini Messaging + Live SSE UI'],
        screenshotNote: 'Placeholder preview — project screenshot pending',
      },
      {
        id: 'crowd-density',
        title: 'Crowd Density Monitoring & Management System',
        subtitle: 'Three-Service Real-Time Occupancy Intelligence Platform',
        description:
          'A three-service platform turning CCTV RTSP streams and uploaded video into real-time occupancy data and automated safety alerts stored in MySQL.',
        features: [
          'YOLOv8 person detection on live RTSP streams and video uploads mapped against capacity and a five-level risk scale (Low to Overcrowded)',
          'Java 21 Spring Boot REST API with JWT authentication, role-based access, threshold alerts, and hourly/peak-hour analytics',
          'PDF & Excel compliance report export and full containerization via Docker Compose',
        ],
        stack: ['React.js', 'Vite', 'Java 21', 'Spring Boot', 'FastAPI', 'YOLOv8', 'MySQL', 'Docker Compose'],
        githubUrl: 'https://github.com/Kawin13/Crowd-density-monitoring-and-management-system',
        architectureSummary: ['React.js + Vite Dashboard', 'Spring Boot 3.2 REST API', 'FastAPI + YOLOv8 + MySQL'],
        screenshotNote: 'Placeholder preview — project screenshot pending',
      },
    ] satisfies ProjectItem[],
  },
  experienceSection: {
    eyebrow: 'EXPERIENCE',
    heading: 'Internship Experience',
    subtitle: 'Practical engineering and industry-integrated training across AI, workflow automation, and full-stack development.',
    items: [
      {
        id: 'techzolo',
        role: 'AI Development Intern',
        company: 'TechZolo Technologies LLP',
        duration: '3 Months',
        mode: 'Hybrid',
        bullets: [
          'Contributed to Vikrm AI, an AI-powered application built with Python, FastAPI, React.js, Vite, MySQL, Redis, and Docker Compose.',
          'Worked on local LLM integration (Qwen 8B via Ollama) and on backend API, database, and frontend-backend integration.',
        ],
        technologies: ['Python', 'FastAPI', 'React.js', 'Vite', 'MySQL', 'Redis', 'Ollama (Qwen 8B)', 'Docker Compose'],
      },
      {
        id: 'pegasystems',
        role: 'National Internship Program',
        company: 'Pegasystems Worldwide India Private Limited',
        duration: '4 Aug 2026 – 3 Sep 2026',
        mode: 'In collaboration with SmartBridge',
        bullets: [
          'Completed 60 hours of industry-integrated learning in workflow automation, low-code development, and real-world project implementation, in collaboration with SmartBridge.',
        ],
        technologies: ['Workflow Automation', 'Low-Code Development', 'Pega Platform', 'SmartBridge'],
      },
      {
        id: 'infosys',
        role: 'Internship 6.0, Intern',
        company: 'Infosys Springboard',
        duration: 'Dec 2025 – Feb 2026',
        bullets: [
          'Worked on a Real-Time Maritime Vessel Tracking and Port Analytics System with Safety Visualization Tools, covering vessel tracking, port analytics, and safety visualization; completed the mandatory assignment.',
        ],
        technologies: ['Vessel Tracking', 'Port Analytics', 'Safety Visualization'],
      },
    ] satisfies ExperienceItem[],
  },
  educationSection: {
    eyebrow: 'EDUCATION',
    heading: 'Academic Background',
    subtitle: 'Grounded in core computer science, artificial intelligence, and data science.',
    items: [
      {
        id: 'vsb',
        institution: 'VSB Engineering College, Karur',
        degree: 'B.Tech in Artificial Intelligence and Data Science (Third Year)',
        duration: '2024 – 2028',
        highlights: [
          { label: 'CGPA', value: '7.87 / 10' },
          { label: 'Status', value: 'Third Year Undergraduate' },
        ],
      },
      {
        id: 'ghss',
        institution: 'Government Higher Secondary School, Erode',
        degree: 'Higher Secondary & Secondary Education',
        duration: 'Completed',
        highlights: [
          { label: 'Class XII', value: '77.1%' },
          { label: 'Class X', value: '77.4%' },
        ],
      },
    ] satisfies EducationItem[],
  },
  certificationsSection: {
    eyebrow: 'CERTIFICATIONS',
    heading: 'Credentials & Hackathons',
    subtitle: 'Verified coursework, certifications, and competitive technical events.',
    certifications: [
      {
        id: 'nptel',
        issuer: 'NPTEL — IIT Kharagpur',
        title: 'Cloud Computing',
        badge: 'ELITE • 84%',
        period: 'Jul–Oct 2026 (12 Weeks)',
        details: 'Consolidated score: 84% (Assignments 25/25, Proctored Exam 58.5/75).',
        items: ['Cloud Architecture', 'Virtualization & Service Models', 'Distributed Computing'],
        featured: true,
      },
      {
        id: 'infosys-certs',
        issuer: 'Infosys Springboard',
        title: 'AI & Python Foundations',
        items: ['AI Primer', 'Python Foundation', 'Principles of Generative AI', 'Internship 6.0'],
      },
      {
        id: 'nasscom',
        issuer: 'NASSCOM FutureSkills Prime',
        title: 'Digital & GenAI Fluency',
        items: ['IoT and Digital Transformation (Gold)', 'Generative AI Fluency'],
      },
      {
        id: 'other-certs',
        issuer: 'Great Learning • Cisco • Udemy',
        title: 'Additional Technical Certifications',
        items: [
          'Prompt Engineering Masterclass (Great Learning)',
          'Introduction to IoT and Digital Transformation (Cisco)',
          'C++ and Java Crash Course (Udemy)',
          'Agile Fundamentals (Udemy)',
          'Portfolio Website Development (Udemy)',
        ],
      },
    ] satisfies CertificationGroup[],
    hackathons: [
      'SNS iHUB 24-Hour Hackathon, Coimbatore (22–23 Aug 2026): presented RecoverAI.',
      'THIRAN (Sri Eshwar College of Engineering); Build With AI (Innovatex 4.0 International Tech Fest).',
      'Fastathon (SRM Institute of Science and Technology).',
    ],
  },
  contactSection: {
    eyebrow: 'CONTACT',
    heading: 'Let’s Build Something Useful',
    subtitle:
      'Currently seeking Full-Stack, Software, Python, Java, and AI internship opportunities. Reach out directly via email, phone, LinkedIn, or GitHub.',
  },
  footer: {
    bio: 'Artificial Intelligence & Data Science student building practical full-stack applications and AI-integrated systems.',
    copyright: '© 2026 Kawin.D. All rights reserved.',
  },
} as const;
