export interface NavItem {
  prefix: string;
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

export interface ProjectKpi {
  label: string;
  value: string;
  detail?: string;
}

export interface ProjectProblem {
  title: string;
  description: string;
}

export interface ProjectDemoSlot {
  id: string;
  title: string;
  duration: string;
  caption: string;
  /** Swap with a hosted MP4/WebM URL or local `/videos/...` path when ready */
  videoUrl: string;
  placeholderPath: string;
}

export interface ProjectDashboardConfig {
  protocol: string;
  kpis: ProjectKpi[];
  pipelineNodes: string[];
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
  dashboard: ProjectDashboardConfig;
  categories?: string[];
  statusBadge?: string;
  tractionPill?: string;
  problemsSolved?: ProjectProblem[];
  demos?: ProjectDemoSlot[];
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

export interface TravelDestination {
  country: string;
  landmark: string;
  coordinates: string;
  status: 'VISITED' | 'NEXT_DESTINATION';
  image: string;
}

export interface AnimeEntry {
  title: string;
  studio: string;
  year: string;
  tag: string;
  image: string;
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
  };
  hero: {
    name: string;
    title: string;
    degree: string;
    location: string;
    primaryCta: {
      label: string;
      href: string;
    };
    githubUrl: string;
    linkedinUrl: string;
  };
  about: {
    paragraphs: string[];
    spokenLanguages: string[];
    hobbiesHeader: string;
    hobbiesList: { label: string; href: string }[];
    facts: {
      label: string;
      value: string;
    }[];
    football: {
      team: {
        name: string;
        tagline: string;
        logo: string;
        stats: { label: string; value: string }[];
      };
      player: {
        name: string;
        role: string;
        portrait: string;
        stats: { label: string; value: string }[];
      };
    };
    travel: TravelDestination[];
    anime: AnimeEntry[];
    gaming: {
      game: string;
      hero: string;
      arcana: string;
      signature: string;
      image: string;
      videos: { src: string; type: string }[];
    };
    gym: {
      title: string;
      image: string;
      stats: { label: string; value: string }[];
    };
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
    logo: string;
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
      { prefix: '01.', label: 'Contact', href: '#contact', id: 'contact' },
      { prefix: '02.', label: 'Projects', href: '#projects', id: 'projects' },
      { prefix: '03.', label: 'Experience', href: '#experience', id: 'experience' },
      { prefix: '04.', label: 'Skills', href: '#skills', id: 'skills' },
      { prefix: '05.', label: 'GitHub', href: '#github', id: 'github' },
      { prefix: '06.', label: 'About', href: '#about', id: 'about' },
    ],
  },
  hero: {
    name: 'Tanvir Ahamed Himel',
    title: 'Software Engineer · AI/ML & Data',
    degree: 'Bachelor of Computer Science, University of Calgary (2026)',
    location: 'Calgary, AB · Open to relocation',
    primaryCta: {
      label: 'View Projects',
      href: '#projects',
    },
    githubUrl: 'https://github.com/tanvirahamed2001',
    linkedinUrl: 'https://www.linkedin.com/in/tanvir-ahamed-himel-1b96a0260/',
  },
  about: {
    paragraphs: [
      "I'm a Computer Science graduate from the University of Calgary (2026). I like problems where the data is messy and the stakes are real: extracting fields from noisy scanned documents, keeping a distributed game alive when a server crashes, or helping a metal company track shipments from plant to customer. I care about clean, maintainable code, measurable results, and building things people actually use.",
      "Right now I'm building RAG and data extraction pipelines in an AI/ML externship in partnership with Pfizer, and experimenting with Amazon Kiro and Amazon Bedrock for AI-assisted development. I speak English, Bengali, Hindi, Urdu, and basic Arabic.",
    ],
    spokenLanguages: ['English', 'Bengali', 'Hindi', 'Urdu', 'Basic Arabic'],
    hobbiesHeader:
      "Hobbies: If I'm not coding, building, or solving problems, you'll find me doing these...",
    hobbiesList: [
      { label: 'Football', href: '#hobby-football' },
      { label: 'Traveling', href: '#hobby-travel' },
      { label: 'Anime', href: '#hobby-anime' },
      { label: 'Video Games', href: '#hobby-gaming' },
      { label: 'Gym', href: '#hobby-gym' },
    ],
    facts: [
      { label: 'Active Roles', value: 'AI/ML Extern (Pfizer) · SWE (Sattar Metal)' },
      { label: 'Base', value: 'Calgary, AB · Open to relocation' },
    ],
    football: {
      team: {
        name: 'Real Madrid CF',
        tagline: '¡Hala Madrid y nada más!',
        logo: '/images/about/real-madrid-logo.png',
        stats: [
          { label: 'Founded', value: '1902' },
          { label: 'Stadium', value: 'Santiago Bernabéu' },
          { label: 'UCL Titles', value: '15' },
          { label: 'League', value: 'La Liga' },
        ],
      },
      player: {
        name: 'Cristiano Ronaldo',
        role: 'All-Time Favorite Player · CR7 · The GOAT 🐐',
        portrait: '/images/about/cristiano-ronaldo.jpg',
        stats: [
          { label: 'UCL Titles', value: '5' },
          { label: "Ballon d'Or", value: '5' },
          { label: 'Career Goals', value: '900+' },
          { label: 'Real Madrid', value: '450 Goals' },
        ],
      },
    },
    travel: [
      {
        country: 'India',
        landmark: 'Agra · Delhi · Heritage Circuit',
        coordinates: '28.6139° N, 77.2090° E',
        status: 'VISITED',
        image: '/images/about/india.jpg',
      },
      {
        country: 'United States',
        landmark: 'New York · Coast to Coast',
        coordinates: '40.7128° N, 74.0060° W',
        status: 'VISITED',
        image: '/images/about/usa.jpg',
      },
      {
        country: 'Canada',
        landmark: 'Calgary · Banff · Rockies',
        coordinates: '51.0447° N, 114.0719° W',
        status: 'VISITED',
        image: '/images/about/canada.jpg',
      },
      {
        country: 'Morocco',
        landmark: 'Chefchaouen · Marrakech',
        coordinates: '31.6295° N, 7.9811° W',
        status: 'NEXT_DESTINATION',
        image: '/images/about/morocco.jpg',
      },
    ],
    anime: [
      {
        title: 'Code Geass',
        studio: 'Sunrise',
        year: '2006',
        tag: 'MECHA // STRATEGY',
        image: '/images/about/code-geass.jpg',
      },
      {
        title: 'Hunter x Hunter',
        studio: 'Madhouse',
        year: '2011',
        tag: 'ADVENTURE // SHONEN',
        image: '/images/about/hunter-x-hunter.jpg',
      },
      {
        title: 'Jujutsu Kaisen',
        studio: 'MAPPA',
        year: '2020',
        tag: 'ACTION // SUPERNATURAL',
        image: '/images/about/jujutsu-kaisen.jpg',
      },
    ],
    gaming: {
      game: 'Dota 2',
      hero: 'Terrorblade',
      arcana: 'Fractal Horns of Inner Abysm',
      signature: 'METAMORPHOSIS // SUNDER',
      image: '/images/about/terrorblade-arcana.jpg',
      videos: [
        { src: '/videos/terrorblade-sunder.mp4', type: 'video/mp4' },
      ],
    },
    gym: {
      title: 'Muscle Mechanics',
      image: '/images/about/gym.jpg',
      stats: [
        { label: 'Bench Right Now', value: '225 pounds' },
        { label: 'Favorite Day', value: 'Upper Body' },
      ],
    },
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
        'Built a RAG assistant with LlamaIndex that answers with cited sources; benchmarked Mistral-7B against Phi-2 and chose the setup that reduced unsupported answers in compliance audits.',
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
      // TODO: re-add externship repo link once the project is published
    },
    {
      id: 'sattar-metal',
      role: 'Software Engineer (Part-Time)',
      company: 'Sattar Metal Industries',
      location: 'Remote',
      period: 'Sep 2023 to Present',
      metric: '100+ USERS // -17% REPORT TIME',
      bullets: [
        "The company couldn't track metal shipments from plant to customer; integrated IoT tracker data with SAP ERP through Java and Node.js REST APIs, giving logistics and warehouse teams live status for 100+ users on an $8M digital transformation program.",
        'Rewrote slow inventory and procurement queries against SAP data, cutting report generation time by 17%.',
        'Built Power BI reporting on receivables aging and payment history for the finance team.',
      ],
      tags: ['Java', 'React.js', 'Node.js', 'REST APIs', 'SAP ERP', 'AWS', 'Power BI', 'SQL'],
    },
  ],
  projects: [
    {
      id: 'football-vision',
      code: 'CV_01 // COMPUTER VISION',
      metric: '0.897 mAP50 // -97% BALL JUMPS',
      title: 'Football-Vision: Broadcast Football Analytics & Computer Vision Pipeline',
      meta: 'December 2026',
      categories: ['Computer Vision', 'AI/ML', 'Python', 'AWS', 'Data Pipeline'],
      statusBadge: 'In Progress — Fix 6: Pitch Homography Radar',
      tractionPill: '15,000+ LinkedIn impressions',
      hook: 'End-to-end computer vision pipeline that turns 1080p football broadcast footage into tracked player/ball trajectories, team possession splits, pass/turnover telemetry, and a live tactical HUD.',
      bullets: [
        'Containerized and fine-tuned YOLO11m at 1280px on an AWS EC2 g4dn.xlarge (Tesla T4) with S3 artifact storage, raising raw ball detections from 373 to 1,501 frames (28.9% -> 96.6% coverage) and lifting detected passes/turnovers from 2/7 to 29/41.',
        'Stabilized unseen UCL broadcast tracking (Real Madrid vs. Arsenal) with a morphological green-turf upper-envelope mask, sparse Lucas-Kanade camera-pan compensation, dynamic programming tracklet scoring, and velocity/gap-gated trail breaking—cutting >120px jumps from 99 to 3.',
        'Added CIE LAB + K-Means jersey clustering with per-team 1.5x 90th-percentile outlier filtering to isolate goalkeepers and referees, restoring realistic possession splits (100%/0% -> 86.4%/13.6%), backed by 115 passing unit tests.',
      ],
      tags: [
        'Python',
        'PyTorch',
        'Ultralytics YOLO11',
        'BoT-SORT',
        'OpenCV',
        'scikit-learn',
        'NumPy',
        'FFmpeg',
        'Docker',
        'AWS (EC2 g4dn.xlarge / Tesla T4, S3)',
        'Apple Silicon MPS',
        'pytest',
      ],
      featured: true,
      links: [],
      dashboard: {
        protocol: 'CV_BROADCAST_PIPELINE',
        kpis: [
          { label: 'mAP50', value: '0.897', detail: 'AWS 1280px YOLO11m' },
          { label: 'Raw Ball Detections', value: '4.0x', detail: '28.9% -> 96.6% coverage' },
          { label: 'Ball Jumps (>120px)', value: '-97%', detail: '99 -> 3 on unseen UCL footage' },
          { label: 'Passing Unit Tests', value: '115', detail: '+24% player detections/frame' },
        ],
        pipelineNodes: [
          '1080p Broadcast',
          'YOLO11m 1280px (AWS T4)',
          'BoT-SORT + Turf Mask',
          'LAB K-Means Teams',
          'Live Tactical HUD',
        ],
      },
      problemsSolved: [
        {
          title: 'Small-Ball Recall at Wide Angles',
          description:
            'Standard 640px models lost the ball across wide tactical shots. Containerized and fine-tuned YOLO11m at 1280px on an AWS EC2 g4dn.xlarge (Tesla T4) with S3 artifact storage, raising raw ball detections from 373 to 1,501 frames and lifting detected passes/turnovers from 2/7 to 29/41.',
        },
        {
          title: 'False Positives & Teleporting Trails on Unseen Footage',
          description:
            'On an unseen UCL clip (Real Madrid vs. Arsenal), lowering confidence to 0.10 caught motion-blurred balls but surfaced static false positives on ad boards and pitch marks. Added a morphological green-turf upper-envelope mask, sparse Lucas-Kanade camera-pan compensation, dynamic programming tracklet scoring, and velocity/gap-gated trail breaking—cutting >120px jumps from 99 to 3 while preserving 57.5% real-ball detections.',
        },
        {
          title: 'Goalkeeper & Referee Misclassification',
          description:
            'Added CIE LAB + K-Means jersey clustering with per-team 1.5x 90th-percentile outlier filtering to isolate keepers and referees, restoring realistic possession tracking (100%/0% -> 86.4%/13.6%).',
        },
        {
          title: 'Known Limitation & Roadmap',
          description:
            'The current 2D HUD minimap uses linear screen-space scaling, which drifts during camera zooms and pans. Next iteration: 32-keypoint YOLOv11-pose pitch landmark detection with RANSAC homography (cv2.findHomography) to project onto a canonical 105m x 68m pitch plane for metric sprint speeds and pass distances.',
        },
      ],
      demos: [
        {
          id: 'demo-baseline-vs-aws',
          title: 'Local 640px Baseline vs. AWS 1280px Cloud-Trained YOLO11m',
          duration: '33s',
          caption: 'Split-screen comparison + full HUD',
          videoUrl: '',
          placeholderPath: '/videos/football-vision-baseline-vs-aws.mp4',
        },
        {
          id: 'demo-ucl-unseen',
          title: 'Unseen UCL Broadcast Clip',
          duration: '10s',
          caption: 'Mbappé opening goal, Fix 5 ball tracking + keeper/ref separation',
          videoUrl: '',
          placeholderPath: '/videos/football-vision-ucl-clip.mp4',
        },
      ],
    },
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
      dashboard: {
        protocol: 'SPARK_LAKEHOUSE',
        kpis: [
          { label: 'Rows', value: '27M+' },
          { label: 'Operators', value: '600+' },
          { label: 'RF Acc', value: '86%' },
          { label: 'Datasets', value: '8' },
        ],
        pipelineNodes: [
          'Petrinex 27M Rows',
          'PySpark + Delta',
          'MLflow RF (86%)',
          'Genie AI SQL',
        ],
      },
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
      dashboard: {
        protocol: 'TCP_REPL_CLUSTER',
        kpis: [
          { label: 'Election', value: 'Bully' },
          { label: 'Ordering', value: 'Lamport' },
          { label: 'State Loss', value: '0%' },
          { label: 'Transport', value: 'TCP/IP' },
        ],
        pipelineNodes: [
          'Java TCP Clients',
          'Primary Table Node',
          'Lamport Replicator',
          'Bully Failover',
        ],
      },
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
      dashboard: {
        protocol: 'EDGE_VOICE_AI',
        kpis: [
          { label: 'Quiz', value: '13-Q' },
          { label: 'State', value: '/r/:hash' },
          { label: 'Voice', value: 'Whisper' },
          { label: 'LLM', value: 'OpenRouter' },
        ],
        pipelineNodes: [
          'Voice / Quiz UI',
          'Whisper STT API',
          'Session + Base64',
          'OpenRouter Prompts',
        ],
      },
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
      dashboard: {
        protocol: 'CPP_RT_PIPELINE',
        kpis: [
          { label: 'Threads', value: 'Prod/Cons' },
          { label: 'Sync', value: 'std::mutex' },
          { label: 'Faults', value: '4 Modes' },
          { label: 'Audit', value: 'CSV Log' },
        ],
        pipelineNodes: [
          'Sensor Ingestion',
          'Mutex Queue',
          'Fault Evaluator',
          'Failsafe + CSV',
        ],
      },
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
      dashboard: {
        protocol: 'DOCKER_NGINX_WEB',
        kpis: [
          { label: 'UI', value: '16 Comps' },
          { label: 'Routes', value: '12 Paths' },
          { label: 'Roles', value: '3 Tiers' },
          { label: 'Infra', value: 'Docker' },
        ],
        pipelineNodes: [
          'React 12-Route SPA',
          'Nginx Container',
          'Firebase Auth',
          'Firestore DB',
        ],
      },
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
      dashboard: {
        protocol: 'REACT_TX_ENGINE',
        kpis: [
          { label: 'UX', value: 'Figma Lead' },
          { label: 'State', value: 'Hooks' },
          { label: 'Seatmap', value: 'Interactive' },
          { label: 'Promo', value: 'Live Total' },
        ],
        pipelineNodes: [
          'Showtime Browser',
          'Live Seat Map',
          'Subtotal + Promo',
          'Order History',
        ],
      },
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
    logo: '/images/about/ucalgary-dinos-logo.png',
    coursework: [
      'Distributed Systems',
      'Web-Based Systems',
      'Human-Computer Interaction',
      'Database Systems',
      'Software Engineering',
      'Cybersecurity',
      'Data Structures and Algorithms',
    ],
    // TODO: add completed certificates with credential links; section is omitted while empty
    certifications: [],
  },
  contact: {
    heading: "Let's build something.",
    subcopy: 'Open to new-grad software engineering, AI/ML, and data roles.',
    locationBanner: 'CALGARY, AB // OPEN TO RELOCATION & REMOTE',
    email: 'ahmtanvir02@gmail.com',
    linkedinUrl: 'https://www.linkedin.com/in/tanvir-ahamed-himel-1b96a0260/',
    githubUrl: 'https://github.com/tanvirahamed2001',
    footerLeft: '© 2026 Tanvir Ahamed Himel',
    footerRight: 'RAW WEBGL GLSL // REACT + TYPESCRIPT',
  },
};
