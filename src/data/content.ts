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

export interface ProjectStory {
  problem: string;
  approach: string;
  result?: string;
  skill?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location?: string;
  period: string;
  metric: string;
  story?: ProjectStory;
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
  posterUrl?: string;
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
  technicalTitle?: string;
  meta: string;
  hook: string;
  story: ProjectStory;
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
    headline: string;
    subheadline: string;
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
    title: 'Software Engineer · AI & Data',
    headline: 'I build software and data tools that turn messy information into something people can trust.',
    subheadline: 'Computer Science graduate in Calgary, looking for my first full-time role in software, data, or AI.',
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
      story: {
        problem: 'Important details from scanned documents were being typed in by hand, which is slow and easy to get wrong.',
        approach: 'I built software that reads the scans and pulls the details out. Some came back wrong, and the reading tool looked like the cause. It was really the blurry scans, so I added a step that cleans them up first.',
        result: 'Details come out checked and organized, and my question and answer tool always shows where an answer came from.',
      },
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
      story: {
        problem: 'Staff needed to follow metal shipments from the plant to the customer, and the reports they relied on were slow.',
        approach: "I helped connect shipment information to the company's main business system. I also found why the reports were slow and rewrote the part that was holding them up.",
        result: 'More than 100 people use the system, and reports take 17% less time.',
      },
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
      title: 'Football-Vision: Match Stats From Ordinary TV Footage',
      meta: 'December 2026',
      categories: ['Computer Vision', 'AI/ML', 'Python', 'AWS', 'Data Pipeline'],
      statusBadge: 'In Progress — Fix 6: Pitch Homography Radar',
      tractionPill: '15,000+ LinkedIn impressions',
      hook: 'Software that watches a football match and works out who has the ball, who passed it, and when it was lost.',
      story: {
        problem: 'I wanted match stats from normal TV footage, but my software kept losing the ball. It could follow it for only 29% of the clip, so the stats meant nothing.',
        approach: 'I fixed the ball first, because every other stat depends on it. I trained the software on sharper images, then tried it on a match it had never seen. It started mistaking advertising boards for the ball, so I taught it to ignore anything off the pitch.',
        result: 'It now follows the ball for nearly 97% of the clip, counting short gaps it fills in. Passes found went from 2 to 29.',
      },
      bullets: [
        'Containerized and fine-tuned YOLO11m at 1280px on an AWS EC2 g4dn.xlarge (Tesla T4) with S3 artifact storage, raising raw ball detections from 373 to 1,501 frames (28.9% to 96.6% ball coverage, including short gaps filled in) and lifting detected passes/turnovers from 2/7 to 29/41.',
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
          { label: 'Raw Ball Detections', value: '4.0x', detail: '28.9% to 96.6% ball coverage, including short gaps filled in' },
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
          title: 'Before and after: how well it follows the ball',
          duration: '33s',
          caption: 'Left: my first version. Right: the improved one, with live match stats.',
          videoUrl: '/videos/football-vision-baseline-vs-aws.mp4',
          posterUrl: '/videos/football-vision-poster.jpg',
          placeholderPath: '/videos/football-vision-baseline-vs-aws.mp4',
        },
      ],
    },
    {
      id: 'flarewatch',
      code: 'SYS_01 // DATA & AI',
      metric: '27M+ ROWS // 86% RF ACC',
      title: 'FlareWatch: Finding Which Energy Sites Need Attention First',
      meta: 'Mar 2026 · Calgary Databricks AI Hackathon, a one-day build event',
      hook: 'A tool that shows which Alberta oil and gas companies burn off the most gas for what they produce.',
      story: {
        problem: 'Energy companies in Alberta report how much gas they burn off, but the records run to more than 27 million rows. Who should be looked at first?',
        approach: 'Looking at totals would mostly point to the biggest companies, so I compared the gas burned with how much each one produced. Then I sorted sites into high, medium and low risk. My teammates built the charts and part of the data.',
        result: 'In one day, we ranked more than 600 companies. We also found that gas burning stayed fairly steady even when oil prices moved.',
      },
      bullets: [
        "Regulators couldn't see facility risk across 27M+ rows in 8 datasets; built a Spark/Delta Lake pipeline and risk-scoring engine ranking 600+ operators HIGH/MEDIUM/LOW.",
        'Trained a Random Forest classifier (tracked in MLflow) at 86% accuracy; exposed the data through a Genie AI assistant so non-technical users can query in plain English.',
        'Defined an emissions-per-barrel metric and correlated flaring with WTI oil prices, comparing flaring across 12 months of price changes.',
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
      title: 'HoldemNet: A Poker Game That Survives a Crash',
      meta: 'Jan 2025 to Apr 2025 · University team project',
      hook: 'An online poker game that keeps going even when the computer running it fails.',
      story: {
        problem: "In many simple online games, if the main computer crashes, the game is gone, along with everyone's chips.",
        approach: 'My team kept live copies of each game on backup computers. They check on each other, and if the main one goes quiet, a backup takes over. To prove it, we crashed the main computer on purpose in the middle of live games.',
        result: 'The games carried on, and no progress was lost in our tests.',
      },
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
      title: 'Varkly: Helping AI Explain Things Your Way',
      meta: 'Mar 2026 · ZOOTech Hackathon, a weekend build event',
      hook: 'A 13-question quiz that finds how you learn best, then writes the instructions to give your AI tool.',
      story: {
        problem: 'People learn in different ways, but AI tools explain everything the same way unless you know how to ask.',
        approach: 'In one weekend, my team built a 13-question quiz that finds how you learn best and writes the instructions to give your AI tool. We left out sign-ups so anyone could start right away.',
      },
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
      title: 'Drone Safety Monitor: Catching Problems Early',
      technicalTitle: 'UAV Sensor Monitor & Fault Detection (C++)',
      meta: 'Mar 2026 · Personal project',
      hook: "A simulation that watches a drone's sensors and reacts when something goes wrong.",
      story: {
        problem: 'When a drone overheats or loses its GPS signal, there is little time to react.',
        approach: "I built a simulation that keeps reading the drone's sensors while it checks for four kinds of trouble. Each one has its own safe response, such as slowing down or returning home.",
      },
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
      title: 'SwiftTrek: One Place to Book a Whole Trip',
      meta: 'Jan 2025 to Apr 2025 · University team project',
      hook: 'A travel site for booking hotels, cars and transport together.',
      story: {
        problem: 'Planning a trip often means jumping between separate sites for the hotel, the car and the transport.',
        approach: 'My team built one site where you can book all three, with different views for travellers, businesses and administrators.',
      },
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
      title: 'CineMagic: Movie Booking for an Independent Theatre',
      meta: 'Sep 2023 to Dec 2023 · University design project',
      hook: 'A booking site for people who love indie films.',
      story: {
        problem: 'Buying a movie ticket takes many small steps, and one confusing step can make people give up.',
        approach: 'I led the design and drew every screen before we wrote any code, so we could fix confusing steps early. Then I helped build it, with a seat map you can click and a running total.',
      },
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
