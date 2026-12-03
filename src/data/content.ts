export interface SocialLink {
  id: 'github' | 'linkedin' | 'leetcode' | 'email' | 'twitter' | 'codeforces' | 'codechef' | 'instagram' | 'medium';
  label: string;
  href: string;
  handle?: string;
}

export interface FactCard {
  label: string;
  value: string;
  detail?: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  items: string[];
}

export interface ProjectDecision {
  title: string;
  detail: string;
}

export interface FeaturedProject {
  slug: string;
  title: string;
  subtitle: string;
  pitch: string;
  role: string;
  stack: string[];
  highlights: string[];
  image: string;
  videoUrl?: string;
  liveUrl?: string;
  liveStatusLabel?: string;
  githubUrl: string;
  accentColor: 'teal' | 'indigo';
  caseStudy: {
    problem: string;
    approach: string;
    decisions: ProjectDecision[];
    outcome: string;
  };
}

export interface CompactProject {
  slug: string;
  title: string;
  context: string;
  pitch: string;
  stack: string[];
  liveUrl?: string;
  liveStatusLabel?: string;
  githubUrl: string;
  caseStudy: {
    problem: string;
    approach: string;
    decisions: ProjectDecision[];
    outcome: string;
  };
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  iconName: 'search' | 'database' | 'shield' | 'check' | 'sparkles';
}

export interface EngineeringPrinciple {
  title: string;
  example: string;
  project: string;
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  score: string;
  type: 'education' | 'certification' | 'activity';
  details?: string;
}

export interface CodingProfile {
  platform: 'GitHub' | 'LeetCode' | 'LinkedIn';
  username: string;
  url: string;
  primaryMetricLabel?: string;
  primaryMetricValue?: string;
  secondaryMetricLabel?: string;
  secondaryMetricValue?: string;
  description: string;
  githubGraphImage?: string;
}

export const SHOW_MORE_PROJECTS = true;

export const HERO_CONFIG = {
  bodyImage: '/assets/me-body.png',
  headImage: '/assets/me-head.png',
  irisLeftImage: '/assets/iris-left.png',
  irisRightImage: '/assets/iris-right.png',
};

export const PERSONAL_INFO = {
  firstName: 'CHIRAG',
  lastName: 'PANDEY',
  fullName: 'Chirag Pandey',
  availability: 'Open to Software Engineer internships',
  role: 'Software engineer, AI and backend',
  tagline: 'I build LLM-powered apps with guardrails, and the backends that keep them reliable.',
  shortLine:
    'Third-year B.Tech CSE at KIET (2024-2028). REST APIs, webhooks, RBAC, audit logs, and schema-validated AI pipelines.',
  email: 'pandeychirag651@gmail.com',
  phone: '+91-9310599403',
  resumeUrl: '/assets/Chirag_Pandey_Resume.pdf',
  location: '[CITY], India', // Replace [CITY] with your city
  year: new Date().getFullYear(),
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/Chirag240105',
    handle: '@Chirag240105',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/chirag-pandey-b54499328/',
    handle: 'chirag-pandey',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    href: 'https://leetcode.com/u/ChiragPandey/',
    handle: 'ChiragPandey',
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:pandeychirag651@gmail.com',
    handle: 'pandeychirag651@gmail.com',
  },
  // Optional profiles: fill href (non-empty) to render automatically
  { id: 'twitter', label: 'X / Twitter', href: '' },
  { id: 'codeforces', label: 'Codeforces', href: '' },
  { id: 'codechef', label: 'CodeChef', href: '' },
  { id: 'instagram', label: 'Instagram', href: '' },
  { id: 'medium', label: 'Medium', href: '' },
];

export const MARQUEE_TECH = [
  'Python',
  'FastAPI',
  'TypeScript',
  'Express.js',
  'PostgreSQL',
  'Prisma',
  'Gemini API',
  'Next.js',
  'React',
  'Docker Compose',
  'GitHub Actions',
  'pytest',
  'Vitest',
  'Zod & Pydantic',
  'RBAC & Webhooks',
];

export const ABOUT_CONTENT = {
  leadPhrase:
    "output is schema-validated, answers cite their evidence, and risky actions wait for a human to approve them",
  paragraphs: [
    "I'm a third-year Computer Science student at KIET Group of Institutions and an AWS Certified AI Practitioner. I build LLM-powered applications that don't just generate text: output is schema-validated, answers cite their evidence, and risky actions wait for a human to approve them.",
    "I back that with production-style backend work: REST APIs, PayPal webhooks, role-based access, audit logs, async job queues, and tests that run in CI. I'm strong in Data Structures and Algorithms, and I'm looking for a Software Engineering internship where I can ship real features.",
  ],
  bentoFacts: [
    {
      label: 'Education',
      value: 'B.Tech CSE, KIET Group of Institutions',
      detail: '2024-2028 (expected) · CGPA 7.46/10',
    },
    {
      label: 'Certification',
      value: 'AWS Certified AI Practitioner (2026)',
      detail: 'Amazon Web Services',
    },
    {
      label: 'Hackathons',
      value: 'NVIDIA x Nebius & PayPal AI 2026',
      detail: 'NVIDIA x Nebius Personal AI track · PayPal AI Hackathon 2026',
    },
    {
      label: 'Mentorship',
      value: 'KRIVA Club',
      detail: 'Mentored junior students in web development',
    },
    {
      label: 'Community',
      value: 'KML Technical Club',
      detail: 'Member · workshops, competitions & team projects',
    },
    {
      label: 'Location',
      value: PERSONAL_INFO.location,
      detail: 'Open to Software Engineering internships',
    },
  ] as FactCard[],
};

export const CORE_STRENGTHS = [
  'Python / FastAPI',
  'TypeScript / Express',
  'PostgreSQL / Prisma',
  'LLM Guardrails & Zod',
  'Auth, RBAC & Webhooks',
  'pytest / Vitest / CI',
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    name: 'Languages',
    items: ['Python', 'TypeScript', 'JavaScript', 'C++'],
  },
  {
    id: 'ai-llm',
    name: 'AI & LLM',
    items: [
      'Gemini API',
      'LLM structured output',
      'Semantic embeddings and retrieval',
      'Prompt engineering',
      'Skill and tool routing',
      'AI guardrails and fallbacks',
    ],
  },
  {
    id: 'backend-apis',
    name: 'Backend & APIs',
    items: [
      'FastAPI',
      'Pydantic',
      'Flask',
      'Node.js',
      'Express.js',
      'REST APIs',
      'Webhooks',
      'JWT',
      'OAuth 2.0',
      'RBAC',
      'Zod',
      'Rate limiting',
      'Async job queues',
    ],
  },
  {
    id: 'databases-web',
    name: 'Databases & Web',
    items: ['PostgreSQL', 'MongoDB', 'SQLite', 'Prisma', 'React', 'Next.js', 'Tailwind CSS'],
  },
  {
    id: 'cloud-devops-testing',
    name: 'Cloud, DevOps & Testing',
    items: [
      'AWS',
      'Docker',
      'Docker Compose',
      'GitHub Actions (CI)',
      'Git',
      'pytest',
      'Jest',
      'Vitest',
      'Supertest',
      'Ruff',
    ],
  },
  {
    id: 'data-ml',
    name: 'Data & ML',
    items: ['Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'TensorFlow'],
  },
  {
    id: 'core-cs',
    name: 'Core CS',
    items: [
      'Data Structures & Algorithms',
      'Operating Systems',
      'DBMS',
      'Object-Oriented Programming',
    ],
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    slug: 'orbit',
    title: 'ORBIT - Personal AI Operating Layer',
    subtitle: '2026 · NVIDIA x Nebius Personal AI hackathon track (2 members)',
    pitch:
      'Built the backend and agent layer for a local-first AI assistant that remembers only what the user approves and never changes a file without explicit approval.',
    role: 'Agent & Backend Developer',
    stack: ['Python', 'FastAPI', 'Pydantic', 'SQLite', 'React', 'pytest'],
    highlights: [
      'Skill registry routing natural-language requests to reusable skills with schema-validated structured output; provider-agnostic LLM interface (Nebius Nemotron adapter plus a deterministic demo mode).',
      'User-approved memory, folder-scoped read-only workspace inspection, approval flow for proposed file changes, secret redaction with consent before external sends; threat model documented.',
      'Automated backend tests with pytest and Ruff linting.',
    ],
    image: '/assets/projects/orbit.png',
    liveUrl: 'https://orbitaiworkspace.vercel.app/',
    githubUrl: 'https://github.com/Chirag240105/orbit',
    accentColor: 'teal',
    caseStudy: {
      problem:
        'Local-first AI assistants often blur read/write boundaries or send sensitive snippets to external LLM providers without user visibility.',
      approach:
        'Built the Python (FastAPI, Pydantic) backend and agent layer around user-approved memory, folder-scoped read-only inspection, and explicit approval gates for every proposed file change.',
      decisions: [
        {
          title: 'Skill Registry & Provider-Agnostic LLM Interface',
          detail:
            'Routed natural-language requests to 4 reusable skills with schema-validated structured output, backed by a Nebius Nemotron adapter plus a deterministic demo mode.',
        },
        {
          title: 'Secret Redaction & Explicit Consent Gate',
          detail:
            'Redacted secrets and required explicit user consent before external sends, alongside a documented threat model.',
        },
        {
          title: 'Automated Verification',
          detail:
            'Verified backend behavior with automated pytest suites and enforced code quality with Ruff linting.',
        },
      ],
      outcome:
        'Shipped for the NVIDIA x Nebius Personal AI hackathon track with strict local workspace guardrails and deterministic testing.',
    },
  },
  {
    slug: 'resolveai',
    title: 'ResolveAI - Dispute Investigation Platform',
    subtitle: 'Nov 2026 · PayPal AI Hackathon 2026',
    pitch:
      'Merchant dispute investigation console integrating PayPal Sandbox APIs behind an authenticated REST API, idempotent webhooks, and citation-required Gemini analysis.',
    role: 'Full Stack & Backend Developer',
    stack: [
      'TypeScript',
      'Express',
      'Next.js',
      'PostgreSQL',
      'Prisma',
      'Gemini',
      'Zod',
      'Docker',
      'Vitest',
    ],
    highlights: [
      'PayPal Sandbox APIs (OAuth 2.0, Orders v2, Disputes v1) behind a REST API with JWT auth, RBAC, rate limiting and Helmet security headers.',
      'Webhook ingestion with signature verification and idempotent deduplication via a unique event-ID constraint, plus an audit log of every action.',
      'Gemini analysis with Zod-validated, citation-required output, a deterministic 0-100 evidence completeness score with rule-based fallback, and a backend-enforced human approval gate.',
    ],
    image: '/assets/projects/resolveai.png',
    liveUrl: 'https://resolveai-dun.vercel.app',
    githubUrl: 'https://github.com/Chirag240105/resolveai',
    accentColor: 'indigo',
    caseStudy: {
      problem:
        'Merchant dispute workflows require reliable evidence gathering, duplicate-safe webhook ingestion, and strict human sign-off before financial responses are sent.',
      approach:
        'Built a TypeScript/Express and PostgreSQL/Prisma REST API integrating PayPal Sandbox OAuth 2.0, Orders v2, and Disputes v1 with JWT authentication, RBAC, rate limiting, and Helmet headers.',
      decisions: [
        {
          title: 'Idempotent Webhook Ingestion & Audit Log',
          detail:
            'Verified webhook signatures, enforced deduplication via a unique event-ID constraint in PostgreSQL, and wrote an audit log entry for every action.',
        },
        {
          title: 'Citation-Required Gemini Pipeline & Approval Gate',
          detail:
            'Enforced Zod-validated, citation-required Gemini output paired with a deterministic 0-100 evidence completeness score, rule-based fallback, and backend-enforced human approval gate.',
        },
        {
          title: 'CI & Test Coverage',
          detail:
            'Wrote Vitest unit, integration, and end-to-end tests alongside Docker Compose and a GitHub Actions pipeline with a PostgreSQL service.',
        },
      ],
      outcome:
        'Delivered a live, CI-tested dispute investigation platform for PayPal AI Hackathon 2026.',
    },
  },
  {
    slug: 'impactlens',
    title: 'ImpactLens AI',
    subtitle: 'Sep 2026 - Present · Team project (2 members)',
    pitch:
      'REST API and AI evidence verification pipeline turning field photos and videos into searchable, integrity-checked impact reports.',
    role: 'Backend & AI Developer',
    stack: ['Node.js', 'Express', 'MongoDB', 'Gemini', 'Jest', 'Supertest', 'GitHub Actions'],
    highlights: [
      'REST API for projects, media evidence and reports with JWT in HTTP-only cookies, a CSRF header check and three-role access control.',
      'Gemini image and video analysis plus semantic embedding search; SHA-256 and perceptual hashing to verify media integrity.',
      'Async analysis through a bounded job queue with status tracking and recovery of unfinished jobs at startup.',
    ],
    image: '/assets/projects/impactlens.png',
    liveUrl: 'https://impact-lens-ai-one.vercel.app/',
    githubUrl: 'https://github.com/Chirag240105/ImpactLens-AI',
    accentColor: 'teal',
    caseStudy: {
      problem:
        'Field teams need a reliable way to ingest photos and videos, prevent duplicate or tampered uploads, and search verified impact evidence without blocking API requests.',
      approach:
        'Engineered the Node.js, Express, and MongoDB backend with HTTP-only cookie JWT auth, CSRF header checks, three-role RBAC, and a bounded asynchronous job queue.',
      decisions: [
        {
          title: 'Bounded Async Queue with Startup Recovery',
          detail:
            'Processed Gemini image/video analysis asynchronously via a bounded job queue with status tracking and automatic recovery of unfinished jobs on server restart.',
        },
        {
          title: 'Media Integrity & Semantic Retrieval',
          detail:
            'Combined SHA-256 and perceptual hashing to verify media integrity alongside Gemini semantic embedding search.',
        },
        {
          title: 'Hardening & CI',
          detail:
            'Added input validation, tiered rate limiting, NoSQL-injection sanitization, Jest + Supertest integration tests, and a GitHub Actions lint-and-test workflow.',
        },
      ],
      outcome:
        'Shipped a resilient, role-protected evidence verification API with automated integration testing in CI.',
    },
  },
];

export const MORE_PROJECTS: CompactProject[] = [
  {
    slug: 'agrismart',
    title: 'AgriSmart',
    context: 'Smart Crop Intelligence',
    pitch:
      'Farmer and buyer platform combining plant disease detection, crop price forecasting, weather advisories, and an AI farming assistant with role-based access.',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'Flask', 'TensorFlow', 'XGBoost'],
    liveUrl: 'https://agri-smart-six-eta.vercel.app/',
    githubUrl: 'https://github.com/Chirag240105/AgriSmart',
    caseStudy: {
      problem:
        'Farmers and buyers needed unified disease screening, weather context, and price guidance in a single web platform.',
      approach:
        'Connected an Express/MongoDB auth and marketplace backend with Python/Flask ML services and external weather data.',
      decisions: [
        {
          title: 'Decoupled Inference Service',
          detail: 'Served TensorFlow image classification and XGBoost price models via Flask behind the main web tier.',
        },
      ],
      outcome: 'Live dual-role agricultural web application.',
    },
  },
  {
    slug: 'marketingos',
    title: 'MarketingOS AI',
    context: 'AI Campaign Workspace',
    pitch:
      'Workspace for planning, generating, publishing, and analyzing marketing campaigns backed by Aurora PostgreSQL and async media pipelines.',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'NextAuth', 'Tailwind'],
    liveUrl: 'https://marketing-os-ai.vercel.app/',
    githubUrl: 'https://github.com/Chirag240105/MarketingOS_AI',
    caseStudy: {
      problem:
        'Campaign planning, multi-modal asset generation, and relational tracking were fragmented across separate tools.',
      approach:
        'Built a unified Next.js and Prisma workspace connected to AWS Aurora PostgreSQL with fallback media generation polling.',
      decisions: [
        {
          title: 'Fallback Media Pipeline',
          detail: 'Polled asynchronous generation tasks with provider fallback when primary endpoints throttled.',
        },
      ],
      outcome: 'Deployed full-stack marketing campaign workspace.',
    },
  },
  {
    slug: 'modelops360',
    title: 'ModelOps360',
    context: 'ML Lifecycle & Drift Monitoring',
    pitch:
      'Governed demand forecasting lifecycle covering data quality validation, chronological training, model registry, pointer-based serving, and drift monitoring.',
    stack: ['React', 'TypeScript', 'Express', 'FastAPI', 'Python', 'MLflow', 'PostgreSQL', 'Docker'],
    liveStatusLabel: 'Docker Compose ready',
    githubUrl: 'https://github.com/Chirag240105/MlOps360',
    caseStudy: {
      problem:
        'Demand forecasting models degrade silently without pre-training data checks, temporal split discipline, and drift detection.',
      approach:
        'Orchestrated validation gates, chronological splits, safe JSON model serialization, and drift monitoring across Express, FastAPI, and PostgreSQL.',
      decisions: [
        {
          title: 'Safe JSON Model Serialization',
          detail: 'Replaced pickle serialization with validated JSON artifacts to eliminate arbitrary code execution risks.',
        },
      ],
      outcome: 'Containerized MLOps lifecycle ready via Docker Compose.',
    },
  },
  {
    slug: 'spendguard',
    title: 'SpendGuard',
    context: 'Payment Policy & Ledger Guardrails',
    pitch:
      'Deterministic ALLOW/HOLD/BLOCK policy layer for agent-initiated payments with signature-verified webhooks and an append-only ledger.',
    stack: ['Next.js', 'PostgreSQL', 'Prisma', 'Redis', 'Razorpay'],
    liveUrl: 'https://spend-guard-beta.vercel.app',
    githubUrl: 'https://github.com/Chirag240105/Spend-Guard',
    caseStudy: {
      problem:
        'Agent-initiated payment flows need deterministic spend rules and deduplicated webhook handling before funds settle.',
      approach:
        'Evaluated deterministic policies in front of Razorpay Test Mode transactions and stored state transitions in an append-only ledger.',
      decisions: [
        {
          title: 'Append-Only Ledger',
          detail: 'Avoided mutable balance updates in favor of immutable ledger entries and Redis webhook deduplication.',
        },
      ],
      outcome: 'Live payment guardrail and recovery prototype.',
    },
  },
  {
    slug: 'marketplace-backend',
    title: 'Secondary Computer Marketplace Backend',
    context: 'Auth, Quotas & Async Queue',
    pitch:
      'Marketplace backend with passwordless OTP login, Redis rate limiting, revocable RS256 JWT sessions, admin moderation audit logs, and BullMQ queues.',
    stack: ['Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ', 'Vitest'],
    githubUrl: 'https://github.com/Chirag240105/Admin-panel',
    caseStudy: {
      problem:
        'Peer-to-peer marketplaces need brute-force protection, revocable sessions, moderation audit trails, and non-blocking bulk notifications.',
      approach:
        'Built a Prisma/PostgreSQL data model paired with bcrypt-hashed OTPs, Redis IP lockouts, RS256 refresh rotation, and BullMQ broadcast workers.',
      decisions: [
        {
          title: 'RS256 Tokens + Revocation',
          detail: 'Enabled asymmetric JWT verification with revocable refresh token tracking.',
        },
      ],
      outcome: 'Dockerized backend verified with Vitest and Supertest.',
    },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Start with the failure modes',
    description: 'What can go wrong, and who must approve it.',
    iconName: 'search',
  },
  {
    step: '02',
    title: 'Model the data and the API contract first',
    description: 'Prisma/SQL schemas, Zod and Pydantic validation.',
    iconName: 'database',
  },
  {
    step: '03',
    title: 'Secure by default',
    description: 'Auth, RBAC, rate limiting, idempotent webhooks, audit logs.',
    iconName: 'shield',
  },
  {
    step: '04',
    title: 'Test and automate',
    description: 'pytest, Vitest, Jest, Supertest, Docker Compose, GitHub Actions.',
    iconName: 'check',
  },
  {
    step: '05',
    title: 'Add AI with guardrails',
    description: 'Schema-validated output, citations, a deterministic fallback, and a human approval gate.',
    iconName: 'sparkles',
  },
];

export const ENGINEERING_PRINCIPLES: EngineeringPrinciple[] = [
  {
    title: 'Idempotency keys on webhooks',
    example: 'Signature verification + unique event-ID deduplication prevent double-processing retries.',
    project: 'ResolveAI & SpendGuard',
  },
  {
    title: 'Approval gates before risky actions',
    example: 'Explicit human approval required prior to workspace file changes or dispute submissions.',
    project: 'ORBIT & ResolveAI',
  },
  {
    title: 'Bounded job queues with recovery',
    example: 'Async media analysis tracks job status and recovers unfinished jobs on server startup.',
    project: 'ImpactLens AI',
  },
  {
    title: 'Observed vs inferred AI output',
    example: 'Citation-required Zod/Pydantic schemas paired with deterministic rule-based fallbacks.',
    project: 'ResolveAI & ORBIT',
  },
];

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    period: '2024 - 2028 (Expected)',
    degree: 'B.Tech in Computer Science Engineering',
    institution: 'KIET Group of Institutions',
    score: 'CGPA 7.46 / 10',
    type: 'education',
    details: 'Coursework: Data Structures & Algorithms, Operating Systems, DBMS, Object-Oriented Programming.',
  },
  {
    period: '2026',
    degree: 'AWS Certified AI Practitioner',
    institution: 'Amazon Web Services',
    score: 'Certified',
    type: 'certification',
    details: 'Foundational AI/ML concepts, responsible AI practices, and AWS generative AI workloads.',
  },
  {
    period: '2026',
    degree: 'FinOps for GenAI & Cloud Computing',
    institution: 'Udemy',
    score: 'Completed',
    type: 'certification',
    details: 'Token cost optimization, inference routing economics, and cloud unit-cost governance.',
  },
  {
    period: 'Activity',
    degree: 'KRIVA Club',
    institution: 'KIET Group of Institutions',
    score: 'Mentor & Organizer',
    type: 'activity',
    details: 'Mentored junior students in web development and helped organize hackathons.',
  },
  {
    period: 'Activity',
    degree: 'KML Technical Club',
    institution: 'KIET Group of Institutions',
    score: 'Member',
    type: 'activity',
    details: 'Technical workshops, coding competitions, and team projects.',
  },
];

export const CODING_PROFILES: CodingProfile[] = [
  {
    platform: 'GitHub',
    username: 'Chirag240105',
    url: 'https://github.com/Chirag240105',
    primaryMetricLabel: 'Focus',
    primaryMetricValue: 'AI & Backend',
    secondaryMetricLabel: 'Primary Stack',
    secondaryMetricValue: 'Python · TS',
    description:
      'Backend architectures, hackathon submissions, agent guardrails, and full-stack TypeScript/Python repositories.',
    githubGraphImage: '',
  },
  {
    platform: 'LeetCode',
    username: 'ChiragPandey',
    url: 'https://leetcode.com/u/ChiragPandey/',
    description:
      'Data Structures & Algorithms practice across graphs, dynamic programming, trees, and sliding windows.',
  },
  {
    platform: 'LinkedIn',
    username: 'chirag-pandey',
    url: 'https://www.linkedin.com/in/chirag-pandey-b54499328/',
    primaryMetricLabel: 'Availability',
    primaryMetricValue: 'SWE Internships',
    secondaryMetricLabel: 'Graduation',
    secondaryMetricValue: 'Class of 2028',
    description:
      'Open to Software Engineering internship roles focused on backend APIs, distributed reliability, and practical AI.',
  },
];

export const CONTACT_CONFIG = {
  headline: "Let's build something reliable.",
  subcopy:
    'Looking for a Software Engineering intern who cares about schema validation, auth, clean APIs, and tests? Drop a note directly or send an email.',
  formEndpoint: '', // Optional: add Formspree / Web3Forms endpoint — falls back to mailto: if empty
};

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
];
