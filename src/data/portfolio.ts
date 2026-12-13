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
  summary?: string;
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

export interface AboutHighlight {
  label: string;
  value: string;
  sub?: string;
}

export const portfolioData = {
  brand: 'Kawin.D',
  fullName: 'Kawin D',
  role: 'Full-Stack Developer | AI & Data Science',
  headline: 'Building Intelligent Software &\nAI-Powered Experiences.',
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
    "I'm a third-year B.Tech Artificial Intelligence and Data Science student passionate about building practical full-stack applications, scalable backend systems, and AI-powered software using Python, Java, React, and FastAPI.",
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
    subtitle: '',
    seeking: 'Seeking: Full-Stack Development • Software Engineering • Python • Java • AI Internships',
    seekingRoles: [
      'Full-Stack Development',
      'Software Engineering',
      'Python',
      'Java',
      'AI Internships',
    ],
    paragraphs: [
      'I am a third-year B.Tech Artificial Intelligence and Data Science student at VSB Engineering College, Karur (2024–2028), with a strong interest in full-stack development, software engineering, and applied artificial intelligence.',
      'I enjoy transforming ideas into functional software through backend development, responsive user interfaces, database integration, and AI-powered features.',
      'Through internships and personal projects, I have gained practical experience working with FastAPI, Spring Boot, React, TypeScript, MySQL, PostgreSQL, Redis, and AI technologies such as Ollama, Google Gemini, and YOLOv8.',
      'I focus on developing useful applications that combine reliable software architecture with intelligent functionality.',
    ],
    highlights: [
      {
        label: 'Academic Track',
        value: 'B.Tech Artificial Intelligence and Data Science',
        sub: 'VSB Engineering College, Karur • 2024–2028 • CGPA: 7.87 / 10',
      },
      {
        label: 'Core Focus',
        value: 'Full-Stack Development & Applied AI',
        sub: 'FastAPI, Spring Boot, React, TypeScript & Applied AI',
      },
      {
        label: 'Languages',
        value: 'English and Tamil',
        sub: 'Erode, Tamil Nadu, India',
      },
    ] satisfies AboutHighlight[],
  },
  skillsSection: {
    eyebrow: 'TECH STACK',
    heading: 'Technologies Behind My Work',
    subtitle: 'Technologies and tools I have worked with across my internships, academic learning, and software projects.',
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
          { name: 'Large Language Model Integration', iconKey: 'llm' },
          { name: 'Ollama (Qwen 8B)', iconKey: 'ollama' },
          { name: 'YOLOv8', iconKey: 'vision' },
          { name: 'scikit-learn', iconKey: 'ml' },
          { name: 'XGBoost', iconKey: 'ml' },
        ],
      },
      {
        id: 'tools',
        title: 'Development Tools',
        skills: [
          { name: 'Git', iconKey: 'git' },
          { name: 'GitHub', iconKey: 'github' },
          { name: 'Docker', iconKey: 'docker' },
          { name: 'Visual Studio Code', iconKey: 'vscode' },
          { name: 'MySQL Workbench', iconKey: 'mysql' },
          { name: 'Figma', iconKey: 'figma' },
          { name: 'Framer', iconKey: 'framer' },
        ],
      },
    ] satisfies SkillCategory[],
  },
  projectsSection: {
    eyebrow: 'PROJECTS',
    heading: "Projects I've Built",
    subtitle:
      'A selection of software and AI-powered applications demonstrating my approach to problem-solving, system development, and practical implementation.',
    projects: [
      {
        id: 'zyntrix-ai',
        title: 'Zyntrix AI',
        subtitle: 'Multi-Model & Local-First AI Orchestration Platform',
        description:
          'Zyntrix AI is a multi-model AI orchestration platform designed to coordinate AI models and agents across local and cloud providers. It brings model routing, contextual retrieval, memory management, and agent execution together in a unified workspace.',
        features: [
          'Dynamic model routing with configurable execution modes across local Ollama and cloud model providers.',
          'Retrieval-Augmented Generation (RAG) using ChromaDB and Sentence Transformers with workspace-isolated context.',
          'Memory management and bounded DAG-based agent execution through BoundedPlanner.',
          'Secure provider credential storage using AES-256-GCM encryption.',
          'Authentication using JWT and Google OAuth.',
          'Redis-based locking, role-based access control, and telemetry audit logging.',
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
          'RecoverAI is an AI-powered revenue recovery platform designed to help businesses address failed digital payments and abandoned checkouts. It processes payment events, identifies failure causes, and uses machine learning to recommend suitable recovery actions.',
        features: [
          'Real-time payment event ingestion and failure diagnosis.',
          'Expected Recovery Value (ERV) optimization to select appropriate recovery strategies.',
          'Machine learning-based recovery propensity scoring using scikit-learn and XGBoost.',
          'Gemini-powered localized recovery messaging.',
          'Recovery options involving smart checkout links, WhatsApp, SMS, email, and payment-method switching.',
          'Multi-tenant Supabase PostgreSQL backend with Server-Sent Events for live updates.',
          'Razorpay test-mode integration.',
        ],
        stack: ['React', 'TypeScript', 'Vite', 'Python', 'FastAPI', 'scikit-learn', 'XGBoost', 'Gemini API', 'PostgreSQL', 'Razorpay'],
        githubUrl: 'https://github.com/Kawin13/RecoverAi',
        liveUrl: 'https://recover-ai-rho-steel.vercel.app/',
        coverImage: '/images/recoverai-cover.jpg',
        architectureSummary: ['FastAPI Ingestion & Guardrails', 'XGBoost Propensity + ERV Engine', 'Gemini Messaging + Live SSE UI'],
        screenshotNote: 'Placeholder preview — project screenshot pending',
      },
      {
        id: 'growvia',
        title: 'Growvia',
        subtitle: 'India-Wide Peer-to-Peer Learning & Skill Exchange Platform',
        description:
          'Growvia is a student-focused peer-learning platform designed to connect college students across India through knowledge sharing and skill exchange. It enables students to discover peers, share their expertise, learn new skills, and collaborate through a community-driven learning experience.',
        features: [
          'Student profiles showcasing skills, interests, and areas of expertise.',
          'Skill discovery to connect learners with students willing to teach.',
          'Peer-to-peer learning requests and session scheduling.',
          'Messaging and communication between students.',
          'Learning session completion tracking and peer reviews.',
          'Credit-based learning model that encourages knowledge sharing.',
        ],
        stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'Supabase', 'Redis', 'Docker'],
        githubUrl: 'https://github.com/Kawin13/Growvia',
        liveUrl: 'https://growvia-eight.vercel.app',
        coverImage: '/images/growvia-cover.jpg',
        architectureSummary: ['React + TypeScript + Tailwind UI', 'FastAPI + WebSocket + Redis', 'PostgreSQL (Supabase) + Docker'],
        screenshotNote: 'Placeholder preview — project screenshot pending',
      },
      {
        id: 'crowd-density',
        title: 'Crowd Density Monitoring & Management System',
        subtitle: 'Three-Service Real-Time Occupancy Intelligence Platform',
        description:
          'A real-time crowd monitoring system that processes CCTV streams and uploaded videos to detect people, monitor occupancy levels, and generate automated safety alerts.',
        features: [
          'YOLOv8-based person detection using live RTSP streams and uploaded videos.',
          'Crowd capacity monitoring with a five-level risk classification system.',
          'Java 21 Spring Boot REST API with JWT authentication and role-based access control.',
          'Occupancy analytics, including hourly and peak-hour statistics.',
          'PDF and Excel compliance report generation.',
          'Three-service architecture with Docker Compose containerization.',
        ],
        stack: ['React.js', 'Vite', 'Java 21', 'Spring Boot', 'FastAPI', 'YOLOv8', 'MySQL', 'Docker Compose'],
        githubUrl: 'https://github.com/Kawin13/Crowd-density-monitoring-and-management-system',
        coverImage: '/images/crowd-density-cover.jpg',
        architectureSummary: ['React.js + Vite Dashboard', 'Spring Boot 3.2 REST API', 'FastAPI + YOLOv8 + MySQL'],
        screenshotNote: 'Placeholder preview — project screenshot pending',
      },
    ] satisfies ProjectItem[],
  },
  experienceSection: {
    eyebrow: 'EXPERIENCE',
    heading: 'Professional & Internship Experience',
    subtitle:
      'Practical experience gained through industry internships, software development, and hands-on work with AI and application technologies.',
    items: [
      {
        id: 'techzolo',
        role: 'AI Development Intern',
        company: 'TechZolo Technologies LLP',
        duration: '3 Months',
        mode: 'Hybrid',
        summary:
          'Contributed to Vikrm AI, an AI-powered application developed using Python, FastAPI, React.js, Vite, MySQL, Redis, and Docker Compose.',
        bullets: [
          'Worked on backend API development and application integration.',
          'Contributed to database operations and backend functionality.',
          'Explored local Large Language Model integration using Qwen 8B through Ollama.',
          'Worked with frontend and backend components to support application integration.',
        ],
        technologies: ['Python', 'FastAPI', 'React.js', 'Vite', 'MySQL', 'Redis', 'Ollama (Qwen 8B)', 'Docker Compose'],
      },
      {
        id: 'pegasystems',
        role: 'National Internship Program',
        company: 'Pegasystems Worldwide India Private Limited',
        duration: '4 August 2026 – 3 September 2026',
        mode: 'In Collaboration With: SmartBridge • 60 Hours',
        summary:
          'Completed an industry-integrated internship focused on the Pega Platform, low-code application development, workflow automation, and business process management.',
        bullets: [
          'Low-code application development.',
          'Workflow design and automation.',
          'Business process management.',
          'Practical platform-based implementation.',
        ],
        technologies: ['Pega Platform', 'Workflow Automation', 'Low-Code Development'],
      },
      {
        id: 'infosys',
        role: 'Internship 6.0',
        company: 'Infosys Springboard',
        duration: 'December 2025 – February 2026',
        mode: 'Project: Real-Time Maritime Vessel Tracking and Port Analytics System with Safety Visualization Tools.',
        summary:
          'Worked on an internship project focused on maritime vessel tracking, port analytics, and safety visualization. Completed the mandatory internship assignment and gained exposure to practical application development.',
        bullets: [],
        technologies: ['Vessel Tracking', 'Port Analytics', 'Safety Visualization'],
      },
    ] satisfies ExperienceItem[],
  },
  educationSection: {
    eyebrow: 'EDUCATION',
    heading: 'Academic Background',
    subtitle:
      'Building a strong foundation in computer science, artificial intelligence, and data science through academic learning and practical development.',
    items: [
      {
        id: 'vsb',
        institution: 'VSB Engineering College, Karur',
        degree: 'Bachelor of Technology — Artificial Intelligence and Data Science',
        duration: '2024–2028',
        highlights: [
          { label: 'CGPA', value: '7.87 / 10' },
          { label: 'Academic Status', value: 'Third-Year Undergraduate' },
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
    heading: 'Certifications & Technical Achievements',
    subtitle: 'Professional learning, technical certifications, and participation in technology-focused events.',
    certifications: [
      {
        id: 'nptel',
        issuer: 'NPTEL — IIT Kharagpur',
        title: 'Cloud Computing',
        badge: 'ELITE • 84%',
        period: 'July–October 2026 (12 Weeks)',
        details: 'Assignments: 25/25 • Proctored Examination: 58.5/75 • Consolidated Score: 84%',
        items: ['Cloud Architecture', 'Virtualization and Service Models', 'Distributed Computing'],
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
        title: 'Digital & Generative AI Fluency',
        items: ['IoT and Digital Transformation (Gold)', 'Generative AI Fluency'],
      },
      {
        id: 'other-certs',
        issuer: 'Great Learning, Cisco & Udemy',
        title: 'Additional Technical Certifications',
        items: [
          'Prompt Engineering Masterclass — Great Learning',
          'Introduction to IoT and Digital Transformation — Cisco',
          'C++ and Java Crash Course — Udemy',
          'Agile Fundamentals — Udemy',
          'Portfolio Website Development — Udemy',
        ],
      },
    ] satisfies CertificationGroup[],
    hackathons: [
      'Oblivion Hackathon, SNS College of Technology, Coimbatore.',
      'THIRAN — Sri Eshwar College of Engineering.',
      'Build With AI — Innovatex 4.0 International Tech Fest.',
      'Fastathon — SRM Institute of Science and Technology.',
    ],
  },
  contactSection: {
    eyebrow: 'CONTACT',
    heading: "Let's Build Something Useful",
    paragraphs: [
      "I'm currently seeking internship opportunities in Full-Stack Development, Software Engineering, Python, Java, and Artificial Intelligence.",
      "I'm interested in collaborating on meaningful projects, solving practical technical challenges, and learning through real-world development opportunities.",
      'Feel free to connect with me through email, LinkedIn, or GitHub.',
    ],
  },
  footer: {
    bio: 'Artificial Intelligence and Data Science student passionate about building practical software applications and intelligent digital solutions.',
    copyright: '© 2026 Kawin.D. All rights reserved.',
  },
} as const;
