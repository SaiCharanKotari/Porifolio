export const PROFILE = {
  name: 'Sai Charan Kotari',
  monogram: 'SC',
  roleHeadline: 'Full-Stack Systems · AppSec & Reverse Eng · AI / ML',
  locationStatus: "VIT Chennai · B.Tech CSE (AI & Robotics) '27",
  personalEmail: 'saicharankotari@gmail.com',
  collegeEmail: 'kotarisai.charan2023@vitstudent.ac.in',
  phoneDisplay: '+91 88852 14225',
  phoneHref: 'tel:+918885214225',
  links: {
    linkedin: 'https://www.linkedin.com/in/sai-charan-kotari-08159b293/',
    github: 'https://github.com/SaiCharanKotari',
    portfolio: 'https://charanpostfolio.web.app/',
    clipflow: 'https://clipflow.cliy.me',
    steamhub: 'https://steamhub.me',
  },
};

export const ROLE_LENSES = [
  {
    id: 'fullstack',
    label: 'Full-Stack & Systems',
    badge: 'SYSTEMS & EDGE',
    tagline: 'Edge-first web apps, zero-waste media pipelines, and automated APIs.',
    summary:
      'I build production web systems that push heavy work to the client or serverless edge — from browser WASM video clipping on Cloudflare Workers to CDP-driven CLI automation.',
    metrics: [
      { value: '~0 Cost', label: 'Cloudflare Workers + WASM' },
      { value: 'CDP + Burp', label: 'GPT-Go Token Pipeline' },
      { value: '2 Live Apps', label: 'ClipFlow & SteamHub' },
    ],
    highlights: ['React', 'Node.js', 'TypeScript', 'Cloudflare Workers', 'MongoDB', 'Playwright / CDP'],
  },
  {
    id: 'security',
    label: 'Security & Reverse Eng',
    badge: 'OFFENSIVE & INTERNALS',
    tagline: 'Breaking authorization logic, runtime integrity, and anti-bot barriers.',
    summary:
      'From discovering IDOR privilege escalation in Burp Suite (reported on HackerOne) to engineering C++ MinHook DLL-injection trampolines, I test how software fails under real adversaries.',
    metrics: [
      { value: 'HackerOne', label: 'Lovable IDOR Reported' },
      { value: 'MinHook C++', label: 'WinAPI Detour Hooks' },
      { value: 'OWASP Top 10', label: 'End-to-End Pentesting' },
    ],
    highlights: ['Burp Suite', 'Nmap', 'x64dbg', 'MinHook (WinAPI)', 'OWASP Top 10', 'C++'],
  },
  {
    id: 'ai3d',
    label: 'AI / ML & Game Dev',
    badge: 'INTELLIGENCE & 3D',
    tagline: 'Frame-level deepfake forensics, clinical ML portals, and Luau worlds.',
    summary:
      'I pair practical ML inference pipelines (Xception CNN face forensics and dual-portal chronic health prediction) with Luau + Rojo game systems and Blender 3D assets.',
    metrics: [
      { value: 'Xception CNN', label: 'Video DeepFake Verdict' },
      { value: '2 Portals', label: 'Doctor + Patient TWIN' },
      { value: 'Luau + Rojo', label: 'Roblox Game Pipelines' },
    ],
    highlights: ['Python', 'Luau', 'Rojo', 'Blender', 'SQL (MySQL)', 'Supabase'],
  },
];

export const SKILLS_MATRIX = [
  {
    title: 'Languages',
    accent: 'cyan',
    items: ['Java', 'JavaScript', 'TypeScript', 'C', 'C++', 'Python', 'SQL (MySQL)', 'Luau'],
  },
  {
    title: 'Web & Serverless',
    accent: 'emerald',
    items: ['React', 'Node.js', 'Express.js', 'Tailwind CSS', 'HTML5 / CSS3', 'MongoDB', 'Cloudflare Workers'],
  },
  {
    title: 'Security & Systems',
    accent: 'rose',
    items: ['Burp Suite', 'Nmap', 'x64dbg', 'MinHook (WinAPI)', 'Playwright / CDP', 'OWASP Top 10'],
  },
  {
    title: 'Cloud, AI & Fundamentals',
    accent: 'violet',
    items: ['AWS', 'Supabase', 'Git / GitHub', 'Postman', 'Blender', 'Rojo', 'DSA / OOP / OS / CN / DBMS'],
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'Full-Stack',
  'Security',
  'AI / ML',
  'Game Dev & Bots',
];

export const PROJECTS = [
  {
    id: 'clipflow',
    title: 'ClipFlow — Browser-First Video Clipping Pipeline',
    subtitle: 'Serverless + FFmpeg WASM Media Slicer',
    category: 'Full-Stack',
    featured: true,
    visualType: 'clipflow',
    hook: 'Slices 10-second clips directly in the browser so users never download a 5-hour stream.',
    metrics: ['FFmpeg WASM', '24/7 CF Workers', '~Zero Server Cost'],
    challenge:
      'Traditional clippers download full multi-gigabyte videos onto a server running ffmpeg.exe, burning bandwidth and compute while hitting YouTube CDN IP blocks.',
    highlights: [
      'Executes FFmpeg (WASM) client-side in the browser to fetch and mux only the targeted 10-second byte range.',
      'Orchestrates 24/7 ~zero-cost routing on Cloudflare Workers with yt-dlp signed CDN URLs, Twitch m3u8 live streams, and video/analytics APIs.',
      'Includes a companion browser extension that resolves YouTube CDN IP-binding constraints directly from the user session.',
    ],
    stack: ['Cloudflare Workers', 'FFmpeg WASM', 'yt-dlp', 'HLS / m3u8', 'Browser Extension', 'React'],
    liveUrl: 'https://clipflow.cliy.me',
    repoUrl: null,
  },
  {
    id: 'gpt-go',
    title: 'GPT-Go — Browser AI to Terminal CLI & API',
    subtitle: 'CDP Automation & Token-Flow Engineering',
    category: 'Full-Stack',
    featured: true,
    visualType: 'gptgo',
    hook: 'Turns a browser-only AI web interface into a scriptable terminal CLI and local API.',
    metrics: ['Playwright + CDP', 'Burp Token Mapping', 'CLI + API'],
    challenge:
      'Browser-gated AI chats rely on ephemeral anti-automation headers and session tokens that prevent straightforward terminal or backend integration.',
    highlights: [
      'Automated the live browser UI using Playwright attached over the Chrome DevTools Protocol (CDP).',
      'Mapped full HTTP request/response lifecycles in Burp Suite to reverse-engineer token handling such as X-Conduit and Sentinel tokens.',
      'Exposed a clean scripted request/response handler enabling terminal CLI queries and custom local API calls.',
    ],
    stack: ['Node.js', 'Playwright', 'Chrome DevTools Protocol', 'Burp Suite', 'CLI'],
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: 'lovable-idor',
    title: 'Lovable IDOR / Privilege Escalation',
    subtitle: 'Responsible Vulnerability Disclosure · HackerOne',
    category: 'Security',
    featured: true,
    visualType: 'idor',
    hook: 'Bypassed backend role checks by mutating a client-side JSON role field from user to prime.',
    metrics: ['Burp Suite', 'HackerOne Report', 'Broken Access Control'],
    challenge:
      'Server endpoints trusted client-supplied role metadata without enforcing server-side authorization boundaries against the authenticated user record.',
    highlights: [
      'Intercepted and analyzed API payloads in Burp Suite during authorized bug bounty testing.',
      'Identified an IDOR / privilege-escalation flaw where altering JSON role from "user" to "prime" bypassed backend role validation.',
      'Compiled clean reproduction steps, impact assessment, and remediation notes, then reported responsibly to Lovable via HackerOne.',
    ],
    stack: ['Burp Suite', 'OWASP API Security', 'HTTP / JSON', 'HackerOne'],
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: 'minhook-dll',
    title: 'Windows DLL Injection & API Hooking',
    subtitle: 'Runtime Integrity & Anti-Tamper Research',
    category: 'Security',
    featured: false,
    visualType: 'minhook',
    hook: 'C++ MinHook trampoline framework intercepting application-level WinAPI calls in locked desktop targets.',
    metrics: ['C++ / MinHook', 'WinAPI Detours', 'x64dbg'],
    challenge:
      'Evaluating whether locked-down desktop applications genuinely enforce runtime integrity against user-mode API redirection.',
    highlights: [
      'Engineered a custom DLL-injection framework utilizing MinHook inline trampolines to intercept and redirect WinAPI calls.',
      'Analyzed call stacks and binary boundaries with x64dbg to validate hook stability and runtime-integrity checks.',
      'Documented anti-tamper blind spots across real desktop targets in controlled security research.',
    ],
    stack: ['C++', 'MinHook', 'Windows API', 'x64dbg', 'DLL Injection'],
    liveUrl: null,
    repoUrl: 'https://github.com/SaiCharanKotari/Wineventhook-unhook',
  },
  {
    id: 'deepfake-detector',
    title: 'DeepFake Video Detection Pipeline',
    subtitle: 'Frame-Level Face Forensics with Xception CNN',
    category: 'AI / ML',
    featured: false,
    visualType: 'deepfake',
    hook: 'Extracts faces frame-by-frame, scores each with a fine-tuned Xception CNN, and aggregates one video verdict.',
    metrics: ['Xception CNN (.pkl)', 'Face Extraction', 'Video Aggregation'],
    challenge:
      'Single-frame classifiers produce noisy false positives across compressed video streams with changing lighting and head angles.',
    highlights: [
      'Automated face detection and cropping across sampled video frames before inference.',
      'Classified each cropped face with a fine-tuned Xception Convolutional Neural Network serialized model (.pkl).',
      'Aggregated frame-level confidence distributions into a single deterministic real/fake verdict per video.',
    ],
    stack: ['Python', 'Xception CNN', 'Computer Vision', 'FastAPI'],
    liveUrl: null,
    repoUrl: 'https://github.com/SaiCharanKotari/Deep-Fake-Video-Detection-using-xception-detector-model',
  },
  {
    id: 'twin-health',
    title: 'TWIN Health — Chronic Disease Prediction',
    subtitle: 'Dual-Portal Clinical & Habit Adherence Platform',
    category: 'AI / ML',
    featured: false,
    visualType: 'twinhealth',
    hook: 'Evaluates predictive health metrics into doctor-verified daily habit plans with patient adherence tracking.',
    metrics: ['Doctor + Patient Portals', 'Predictive Risk', 'Habit Adherence'],
    challenge:
      'Raw ML risk scores rarely translate into daily patient follow-through without physician oversight and structured feedback.',
    highlights: [
      'Built predictive health metric evaluation to generate personalized, actionable lifestyle and habit recommendations.',
      'Designed separate Doctor and Patient portals so clinicians verify and tailor AI-suggested habit plans.',
      'Tracked ongoing patient adherence metrics to close the loop between clinical guidance and daily routines.',
    ],
    stack: ['React', 'Node.js', 'Python', 'Predictive ML', 'Database'],
    liveUrl: null,
    repoUrl: 'https://github.com/SaiCharanKotari/TWIN-Health',
  },
  {
    id: 'owasp-crawler',
    title: 'OWASP Pentest & Anti-Bot Crawler Framework',
    subtitle: 'Resilient Recon with Decoupled Token Pools',
    category: 'Security',
    featured: false,
    visualType: 'crawler',
    hook: 'End-to-end OWASP testing workflow paired with serverless workers, token pools, and rotating proxies.',
    metrics: ['OWASP Recon -> Cleanup', 'Decoupled Token Pools', 'Rotating Proxies'],
    challenge:
      'Modern WAFs and bot defenses throttle sequential scanners, breaking deep endpoint discovery during authorized pentests.',
    highlights: [
      'Conducted end-to-end OWASP Top 10 web application assessments from reconnaissance and mapping to clean report handoff.',
      'Built a resilient crawler architecture decoupling token acquisition pools from serverless worker execution.',
      'Integrated rotating proxy routing to distribute traffic patterns and evade naive anti-bot fingerprinting.',
    ],
    stack: ['Burp Suite', 'Nmap', 'Serverless Workers', 'Proxies', 'OWASP Top 10'],
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: 'job-mailer',
    title: 'Job Application Mailer',
    subtitle: 'One-Click Authenticated Recruiter Outreach',
    category: 'Full-Stack',
    featured: false,
    visualType: 'jobmailer',
    hook: 'Upload resume and templated pitch once, then dispatch tailored applications to any recruiter in one click.',
    metrics: ['JWT Auth', 'Nodemailer', 'MongoDB'],
    challenge:
      'Sending repetitive cold applications with attachments manually across tabs wastes time and causes formatting mistakes.',
    highlights: [
      'Persists resume files and reusable message templates per authenticated user profile in MongoDB.',
      'Secures sessions with JWT authentication and dispatches formatted HTML emails + attachments via Nodemailer.',
      'Clean React frontend streamlines target recruiter entry and instant 1-click delivery feedback.',
    ],
    stack: ['React', 'Node.js', 'Express.js', 'JWT', 'Nodemailer', 'MongoDB'],
    liveUrl: null,
    repoUrl: 'https://github.com/SaiCharanKotari/Job-Applyer-via-mail',
  },
  {
    id: 'nexus-bot',
    title: 'Nexus — Role-Gated Discord Bot',
    subtitle: 'Event-Driven Community & Mod Distribution',
    category: 'Game Dev & Bots',
    featured: false,
    visualType: 'nexus',
    hook: 'Automates community moderation and role-restricted game-mod downloads via real-time Discord triggers.',
    metrics: ['Role-Based Access', 'Real-Time Events', 'External APIs'],
    challenge:
      'Communities distributing private game mods need automated role verification so unauthorized members cannot pull protected files.',
    highlights: [
      'Handles real-time Discord gateway events and custom slash/prefix commands.',
      'Integrates external APIs to fetch metadata and verify user guild roles before serving mod file links.',
      'Enforces strict role-gated access control for community file distribution.',
    ],
    stack: ['Node.js', 'Discord.js', 'REST APIs', 'RBAC'],
    liveUrl: null,
    repoUrl: 'https://github.com/SaiCharanKotari/Nexus-dc-bot',
  },
  {
    id: 'roblox-games',
    title: 'Roblox Games — Blox-Scapes & Bid-to-Survive',
    subtitle: 'Luau + Rojo Systems & Creator Hub Campaigns',
    category: 'Game Dev & Bots',
    featured: false,
    visualType: 'roblox',
    hook: 'Engineered modular Luau games synced via Rojo and marketed them with Creator Hub ad campaigns.',
    metrics: ['Luau + Rojo', '3D Modeling', 'Creator Hub Ads'],
    challenge:
      'Managing multi-script Roblox worlds inside Studio alone limits Git versioning, code reuse, and structured growth.',
    highlights: [
      'Built gameplay mechanics, state systems, and environments in Luau using Rojo for file-system/Git workflow sync.',
      'Created custom 3D assets and thumbnails tailored for discoverability.',
      'Planned and ran user-acquisition ad campaigns in Roblox Creator Hub with targeted audience segments.',
    ],
    stack: ['Luau', 'Rojo', 'Roblox Studio', 'Blender', 'Creator Hub Ads'],
    liveUrl: null,
    repoUrl: 'https://github.com/SaiCharanKotari/Blox-Scapes',
    extraRepos: [
      { label: 'Bid-to-Survive Repo', url: 'https://github.com/SaiCharanKotari/Bid-to-survive' },
    ],
  },
];

export const ARCHIVE_PROJECTS = [
  {
    title: 'SteamHub (Steam Clone)',
    description: 'Full-stack digital game storefront with catalog browsing, purchasing flows, and library management.',
    stack: ['React', 'Node.js', 'MongoDB'],
    liveUrl: 'https://steamhub.me',
    repoUrl: 'https://github.com/SaiCharanKotari/Steam',
  },
  {
    title: 'Rate-Limited Kanban Board',
    description: 'Kanban CRUD board protected by distributed sliding-window rate limiting backed by Upstash Redis.',
    stack: ['React', 'Express', 'Upstash Redis'],
    liveUrl: null,
    repoUrl: 'https://github.com/SaiCharanKotari/List-Using-rateLimiter-Redis',
  },
  {
    title: 'Real-Time Chat & JWT Auth Suite',
    description: 'Socket.io live messaging paired with bcrypt password hashing, JWT cookies, and Nodemailer OTP verification.',
    stack: ['Socket.io', 'JWT', 'bcrypt', 'Nodemailer'],
    liveUrl: null,
    repoUrl: 'https://github.com/SaiCharanKotari/Real-Time-Chat-Application-Un-Deployed-chating-',
  },
];

export const EDUCATION = [
  {
    period: '2023 – 2027',
    degree: 'B.Tech in Computer Science & Engineering (AI & Robotics)',
    institution: 'Vellore Institute of Technology — Chennai',
    status: 'Undergraduate',
  },
  {
    period: '2021 – 2023',
    degree: 'Intermediate (Class XII)',
    institution: 'Bhashyam Junior College — Andhra Pradesh',
    status: 'Completed',
  },
  {
    period: '2020 – 2021',
    degree: 'High School (Class X)',
    institution: 'Bhashyam High School — Andhra Pradesh',
    status: 'Completed',
  },
];

export const CERTIFICATES = [
  {
    id: 'aws',
    title: 'AWS Cloud Practitioner (Trained)',
    issuer: 'Amazon Web Services',
    category: 'Cloud',
    driveUrl: 'https://drive.google.com/file/d/1QbtUL2SLdiXLcM77x9K0h-EkqIKL_vJ0/view?usp=sharing',
    pdfKey: null,
  },
  {
    id: 'ibm',
    title: 'IBM Generative AI (CEWXAI1IN)',
    issuer: 'IBM · VIT Chennai',
    category: 'AI / GenAI',
    driveUrl: 'https://drive.google.com/file/d/1lsVOdC-YwuefRCOvgyPolNC3vM1E_N2B/view?usp=sharing',
    pdfKey: 'ibm',
  },
  {
    id: 'py',
    title: 'Python Programming Course',
    issuer: 'Spoken Tutorial · IIT Bombay',
    category: 'Programming',
    driveUrl: null,
    pdfKey: 'py',
  },
  {
    id: 'cpp',
    title: 'C++ Programming Course',
    issuer: 'Spoken Tutorial · IIT Bombay',
    category: 'Programming',
    driveUrl: null,
    pdfKey: 'cpp',
  },
  {
    id: 'c',
    title: 'C Programming Course',
    issuer: 'Spoken Tutorial · IIT Bombay',
    category: 'Programming',
    driveUrl: null,
    pdfKey: 'c',
  },
  {
    id: 'quiz',
    title: 'Coding Quiz Certificate',
    issuer: 'Competitive Coding',
    category: 'Competition',
    driveUrl: null,
    pdfKey: 'quiz',
  },
];

export const INTERESTS = [
  'DSA (LeetCode)',
  'Reverse Engineering',
  'CTF',
  'Full-Stack Development',
  '3D Animation',
  'Volleyball',
  'Elden Ring',
];
