export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface ExperienceLink {
  label: string;
  url: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location?: string;
  period: string;
  metric: string;
  bullets: string[];
  tags: string[];
  links?: ExperienceLink[];
}

export interface ProjectLink {
  label: 'Code' | 'Live';
  url: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  metric: string;
  title: string;
  meta: string;
  hook: string;
  bullets: string[];
  tags: string[];
  featured: boolean;
  links: ProjectLink[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CertificationItem {
  name: string;
  issuer: string;
  credentialUrl?: string;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    brand: string;
    brandShort: string;
    items: NavItem[];
    resume: {
      label: string;
      href: string;
    };
  };
  hero: {
    badge: string;
    name: string;
    title: string;
    headline: string;
    location: string;
    primaryCta: {
      label: string;
      href: string;
    };
    resumeCta: {
      label: string;
      href: string;
    };
    githubUrl: string;
    linkedinUrl: string;
  };
  about: {
    paragraphs: string[];
    spokenLanguages: string[];
    facts: {
      label: string;
      value: string;
    }[];
  };
  experience: ExperienceItem[];
  projects: ProjectItem[];
  moreOnGithub: {
    label: string;
    url: string;
  };
  skills: SkillGroup[];
  education: {
    degree: string;
    school: string;
    year: string;
    coursework: string[];
    certifications: CertificationItem[];
  };
  contact: {
    heading: string;
    subcopy: string;
    locationBanner: string;
    email: string;
    linkedinUrl: string;
    githubUrl: string;
    footerLeft: string;
    footerRight: string;
  };
}

export const siteContent: SiteContent = {
  meta: {
    title: 'Tanvir Ahamed Himel | Software Engineer',
    description:
      'Tanvir Ahamed Himel — Software Engineer specializing in AI/ML, RAG pipelines, Spark data engineering, and real-time systems.',
  },
  nav: {
    brand: 'T.HIMEL // SOFTWARE_ENG',
    brandShort: 'TH // SWE',
    items: [
      { label: '01.SYSTEMS', href: '#systems', id: 'systems' },
      { label: '02.EXPERIENCE', href: '#experience', id: 'experience' },
      { label: '03.STACK', href: '#stack', id: 'stack' },
      { label: '04.TELEMETRY', href: '#telemetry', id: 'telemetry' },
      { label: '05.ABOUT', href: '#about', id: 'about' },
      { label: '06.UPLINK', href: '#contact', id: 'contact' },
    ],
    // TODO: add resume.pdf to /public/resume.pdf
    resume: {
      label: 'RESUME',
      href: '/resume.pdf',
    },
  },
  hero: {
    badge: 'LIVE WEBGL SHADER // DRAG TO ORBIT',
    name: 'Tanvir Ahamed Himel',
    title: 'Software Engineer · AI/ML & Data',
    headline: 'Systems that turn messy data into software people trust.',
    location: 'Calgary, AB · Open to relocation',
    primaryCta: {
      label: 'Inspect Systems ↓',
      href: '#systems',
    },
    // TODO: add resume.pdf to /public/resume.pdf
    resumeCta: {
      label: 'Download Resume',
      href: '/resume.pdf',
    },
    githubUrl: 'https://github.com/tanvirahamed2001',
    linkedinUrl: 'https://linkedin.com/in/tanvir-ahamed-himel',
  },
  about: {
    paragraphs: [
      "I'm a Computer Science graduate from the University of Calgary (2026). I like problems where the data is messy and the stakes are real: extracting fields from noisy scanned documents, keeping a distributed game alive when a server crashes, or helping a metal company track shipments from plant to customer. I care about clean, maintainable code, measurable results, and building things people actually use.",
      "Right now I'm building RAG and data extraction pipelines in an AI/ML externship in partnership with Pfizer, and experimenting with Amazon Kiro and Amazon Bedrock for AI-assisted development. I speak English, Bengali, Hindi, Urdu, and basic Arabic, and I've spent 4+ years tutoring, so I'm comfortable explaining technical work to anyone.",
    ],
    spokenLanguages: ['English', 'Bengali', 'Hindi', 'Urdu', 'Basic Arabic'],
    facts: [
      { label: 'Education', value: 'BSc Computer Science · UCalgary (2026)' },
      { label: 'Active Roles', value: 'AI/ML Extern (Pfizer) · SWE (Sattar Metal)' },
      { label: 'Base', value: 'Calgary, AB · Open to relocation' },
      { label: 'Instruction', value: '4+ years tutoring (Mathnasium / IELTS)' },
    ],
  },
  experience: [
    {
      id: 'extern-pfizer',
      role: 'AI/ML Extern, Document Intelligence',
      company: 'Extern (in partnership with Pfizer)',
      location: 'Remote',
      period: 'May 2026 to Present',
      metric: 'OCR + RAG // CITED AUDIT',
      bullets: [
        'Compliance reviewers keyed vendor document data by hand; built Python OCR pipelines (PaddleOCR, Tesseract) that extract fields into validated records, replacing manual entry.',
        'Built a RAG assistant with LlamaIndex that answers with cited sources; benchmarked Mistral-7B against Phi-2 to choose a model that eliminated hallucinations in compliance audits.',
        'Traced wrong fields on noisy scans to image quality; added preprocessing and data checks so only clean data reached reviewers.',
      ],
      tags: [
        'Python',
        'LlamaIndex',
        'PaddleOCR',
        'Tesseract',
        'RAG',
        'Local LLMs',
        'Gradio',
        'Pandas',
      ],
      links: [
        {
          label: 'Repo',
          url: 'https://github.com/tanvirahamed2001/pfizer-ai-document-intelligence-externship',
        },
      ],
    },
    {
      id: 'sattar-metal',
      role: 'Software Engineer (Part-Time)',
      company: 'Sattar Metal Industries',
      location: 'Remote',
      period: 'Sep 2023 to Present',
      metric: '100+ USERS // -17% LATENCY',
      bullets: [
        "The company couldn't track metal shipments from plant to customer; integrated IoT tracker data with SAP ERP through Java and Node.js REST APIs, giving logistics and warehouse teams live status for 100+ users on an $8M digital transformation program.",
        'Rewrote slow inventory and procurement queries against SAP data, cutting report generation time by 17%.',
        'Built Power BI reporting on receivables aging and payment history for the finance team.',
      ],
      tags: ['Java', 'React.js', 'Node.js', 'REST APIs', 'SAP ERP', 'AWS', 'Power BI', 'SQL'],
    },
    {
      id: 'tutor-mathnasium',
      role: 'Tutor',
      company: 'Mathnasium',
      period: '4+ years',
      metric: '4+ YEARS // INSTRUCTION',
      bullets: ['English, IELTS, and Math instruction (Mathnasium).'],
      tags: [],
    },
  ],
  projects: [
    {
      id: 'flarewatch',
      code: 'SYS_01 // DATA & AI',
      metric: '27M+ ROWS // 86% RF ACC',
      title: 'FlareWatch: Alberta Energy Emissions Intelligence',
      meta: 'Mar 2026 · Calgary Databricks AI Agent Hackathon',
      hook: 'Regulatory risk scoring for Alberta oil & gas operators on real Petrinex data.',
      bullets: [
        "Regulators couldn't see facility risk across 27M+ rows in 8 datasets; built a Spark/Delta Lake pipeline and risk-scoring engine ranking 600+ operators HIGH/MEDIUM/LOW.",
        'Trained a Random Forest classifier (tracked in MLflow) at 86% accuracy; exposed the data through a Genie AI assistant so non-technical users can query in plain English.',
        'Defined an emissions-per-barrel metric and correlated flaring with WTI oil prices, surfacing the highest-intensity facility in the data.',
      ],
      tags: ['Python', 'PySpark', 'Databricks', 'Delta Lake', 'MLflow', 'SQL', 'Genie AI'],
      featured: true,
      links: [{ label: 'Code', url: 'https://github.com/tanvirahamed2001/FlareWatch' }],
    },
    {
      id: 'holdemnet',
      code: 'SYS_02 // DISTRIBUTED',
      metric: 'BULLY ELECTION // ZERO LOSS',
      title: 'HoldemNet: Fault-Tolerant Distributed Poker',
      meta: 'Jan 2025 to Apr 2025 · Distributed Systems Course Project',
      hook: "Multiplayer Texas Hold'em that survives server crashes mid-game.",
      bullets: [
        'A single server crash ended every game; designed a Java client-server system with heartbeat checks and Bully leader election, so a backup takes over and games keep running.',
        'Players could see moves in different orders across servers; ordered events with Lamport clocks and a replication manager so every player sees the same table.',
        'Proved failover by injecting primary-node crashes during live games and confirming no game state was lost.',
      ],
      tags: ['Java', 'TCP Sockets', 'Concurrency', 'Replication', 'Leader Election'],
      featured: true,
      links: [{ label: 'Code', url: 'https://github.com/tanvirahamed2001/Poker-Game' }],
    },
    {
      id: 'varkly',
      code: 'SYS_03 // FULL-STACK AI',
      metric: 'SERVERLESS // WHISPER VOICE',
      title: 'Varkly: VARK Learning Style Quiz',
      meta: 'Mar 2026 · ZOOTech Cursor Hackathon',
      hook: 'A 13-question quiz that turns your learning style into copy-ready AI prompts.',
      bullets: [
        'Serverless by design: quiz state lives in sessionStorage and results are base64-encoded into shareable /r/:hash URLs, with no accounts and no database.',
        'Added a hands-free voice mode by integrating Whisper speech-to-text and OpenRouter LLM services through APIs.',
      ],
      tags: ['TypeScript', 'React', 'Vite', 'Tailwind', 'Framer Motion', 'Whisper', 'OpenRouter', 'Vercel'],
      featured: false,
      links: [
        { label: 'Live', url: 'https://varkly.app/' },
        { label: 'Code', url: 'https://github.com/tanvirahamed2001/ZooTech-Hackathon-2026' },
      ],
    },
    {
      id: 'uav-sensor-monitor',
      code: 'SYS_04 // REAL-TIME C++',
      metric: 'MULTITHREADED // MUTEX QUEUE',
      title: 'UAV Sensor Monitor & Fault Detection',
      meta: 'C++',
      hook: 'A real-time telemetry pipeline that detects faults and triggers failsafes.',
      bullets: [
        'Decoupled high-frequency sensor ingestion from fault evaluation with a multithreaded producer-consumer design (mutex-protected shared queue) and no race conditions.',
        'Detects single and compound faults (altitude drop, motor overheat, battery critical, GPS loss) with automated failsafe responses; thresholds load from a config file without recompiling, and CSV logs make every fault reproducible.',
      ],
      tags: ['C++', 'Multithreading', 'Mutex', 'Real-time Systems'],
      featured: false,
      links: [
        { label: 'Code', url: 'https://github.com/tanvirahamed2001/UAV-Sensor-Monitor' },
      ],
    },
    {
      id: 'swifttrek',
      code: 'SYS_05 // WEB SYSTEMS',
      metric: '16 COMPONENTS // DOCKER',
      title: 'SwiftTrek: Travel Booking Web App',
      meta: 'Jan 2025 to Apr 2025 · SENG 513 Project',
      hook: 'One booking flow for hotels, cars, and transportation.',
      bullets: [
        'Travellers juggled separate sites; built a single booking flow across 16 React components and 12 routes for 3 account types (guest, business, admin).',
        'Containerized with Docker and served through Nginx; Firebase Auth and Firestore for accounts and data.',
      ],
      tags: ['React', 'JavaScript', 'Firebase Auth', 'Firestore', 'Docker', 'Nginx'],
      featured: false,
      links: [{ label: 'Code', url: 'https://github.com/dylandizon/swifttrek' }],
    },
    {
      id: 'cinemagic',
      code: 'SYS_06 // INTERFACE & UX',
      metric: 'FIGMA → REACT // LIVE UI',
      title: 'CineMagic: Indie Theatre Ticket Booking',
      meta: 'Sep 2023 to Dec 2023 · HCI Course Project',
      hook: 'Discovery and ticketing for an independent Calgary theatre.',
      bullets: [
        'As UI lead, designed Figma wireframes and prototypes, then built the transaction flow in React: showtimes, ticket categories with a live subtotal, interactive seat map, promo-code checkout, and order history.',
      ],
      tags: ['React', 'JavaScript', 'React Hooks', 'Figma', 'Vercel'],
      featured: false,
      links: [
        { label: 'Live', url: 'https://cinemagic-rust.vercel.app/' },
        { label: 'Code', url: 'https://github.com/tanvirahamed2001/CineMagic' },
      ],
    },
  ],
  moreOnGithub: {
    label: 'More on GitHub ↗',
    url: 'https://github.com/tanvirahamed2001',
  },
  skills: [
    {
      category: 'Languages',
      items: ['Java', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'C++'],
    },
    {
      category: 'Frontend',
      items: ['React', 'Vite', 'Tailwind CSS', 'HTML/CSS', 'Figma'],
    },
    {
      category: 'Backend & APIs',
      items: ['Node.js', 'REST APIs', 'TCP sockets', 'Firebase'],
    },
    {
      category: 'Data & AI',
      items: [
        'Apache Spark (PySpark)',
        'Databricks',
        'Delta Lake',
        'MLflow',
        'Pandas',
        'LlamaIndex',
        'RAG',
        'OCR (PaddleOCR, Tesseract)',
        'Power BI',
      ],
    },
    {
      category: 'Cloud & DevOps',
      items: ['AWS', 'Docker', 'Nginx', 'Vercel', 'Git'],
    },
    {
      category: 'Enterprise',
      items: ['SAP ERP integration', 'Jira', 'Agile'],
    },
  ],
  education: {
    degree: 'BSc, Computer Science',
    school: 'University of Calgary',
    year: '2026',
    coursework: [
      'Distributed Systems',
      'Web-Based Systems',
      'Human-Computer Interaction',
      'Database Systems',
      'Software Engineering',
    ],
    // TODO: add completed certificates with credential links; section is omitted while empty
    certifications: [],
  },
  contact: {
    heading: "Let's build something.",
    subcopy:
      'Open to new-grad software engineering, AI/ML, and data roles.',
    locationBanner: 'CALGARY, AB // OPEN TO RELOCATION & REMOTE',
    email: 'ahmtanvir02@gmail.com',
    linkedinUrl: 'https://linkedin.com/in/tanvir-ahamed-himel',
    githubUrl: 'https://github.com/tanvirahamed2001',
    footerLeft: '© 2026 Tanvir Ahamed Himel',
    footerRight: 'RAW WEBGL GLSL // REACT + TYPESCRIPT',
  },
};
