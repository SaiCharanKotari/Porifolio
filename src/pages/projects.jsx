import Nav from '../components/nav.jsx';
import Star from '../components/bg.jsx';

const PROJECTS = [
  {
    name: 'ClipFlow (YouTube & Twitch Clipping Pipeline)',
    desc: 'Runs FFmpeg (WASM) in the browser to download only the 10-second clip instead of the full video, backed by 24/7 ~zero-cost Cloudflare Workers, yt-dlp signed CDN URLs, Twitch m3u8, and an IP-fix extension.',
    links: [{ label: 'Live', url: 'https://clipflow.cliy.me' }],
  },
  {
    name: 'GPT-Go (CLI & Custom API)',
    desc: 'Turns browser AI chat into a terminal CLI and custom API using Playwright over Chrome DevTools Protocol with Burp Suite token-flow mapping (X-Conduit, Sentinel tokens).',
    links: [],
  },
  {
    name: 'TWIN Health (Chronic Disease Prediction)',
    desc: 'Evaluates predictive health metrics to generate personalized habit plans with separate doctor and patient portals, doctor-verified plans, and adherence tracking.',
    links: [{ label: 'GitHub', url: 'https://github.com/SaiCharanKotari/TWIN-Health' }],
  },
  {
    name: 'DeepFake Video Detection',
    desc: 'Extracts faces from video frames, classifies each with a fine-tuned Xception CNN (.pkl), and combines frame results into one video verdict.',
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/SaiCharanKotari/Deep-Fake-Video-Detection-using-xception-detector-model',
      },
    ],
  },
  {
    name: 'Windows DLL Injection & API Hooking (MinHook)',
    desc: 'C++ DLL-injection framework using MinHook to intercept and redirect application-level WinAPI calls for runtime-integrity and anti-tamper research.',
    links: [{ label: 'GitHub', url: 'https://github.com/SaiCharanKotari/Wineventhook-unhook' }],
  },
  {
    name: 'Lovable IDOR / Privilege Escalation (HackerOne)',
    desc: 'Discovered an IDOR / role-bypass flaw via Burp Suite by altering client-side JSON ("user" → "prime"); documented and reported to Lovable through HackerOne.',
    links: [],
  },
  {
    name: 'OWASP Pentesting & Resilient Web Crawler',
    desc: 'End-to-end OWASP testing from reconnaissance to cleanup with a decoupled token-pool, serverless-worker, rotating-proxy crawler framework.',
    links: [],
  },
  {
    name: 'Job Application Mailer',
    desc: 'Upload application materials once and send to any recruiter in one click — built with React, Node/Express, JWT auth, Nodemailer, and MongoDB.',
    links: [{ label: 'GitHub', url: 'https://github.com/SaiCharanKotari/Job-Applyer-via-mail' }],
  },
  {
    name: 'Nexus (Discord Bot)',
    desc: 'Automates community management and role-gated game-mod file downloads using real-time event triggers, custom commands, and external API integrations.',
    links: [{ label: 'GitHub', url: 'https://github.com/SaiCharanKotari/Nexus-dc-bot' }],
  },
  {
    name: 'Roblox Games (Blox-Scapes & Bid-to-Survive)',
    desc: 'Built in Luau with the Rojo framework (scripting and 3D modeling) and promoted via ad campaigns in Roblox Creator Hub.',
    links: [
      { label: 'Blox-Scapes', url: 'https://github.com/SaiCharanKotari/Blox-Scapes' },
      { label: 'Bid-to-Survive', url: 'https://github.com/SaiCharanKotari/Bid-to-survive' },
    ],
  },
  {
    name: 'SteamHub (Steam Clone)',
    desc: 'Full-stack digital game storefront where users can browse, purchase, and manage video games.',
    links: [
      { label: 'Live', url: 'https://steamhub.me' },
      { label: 'GitHub', url: 'https://github.com/SaiCharanKotari/Steam' },
    ],
  },
  {
    name: 'Kanban Board with Redis Rate Limiter',
    desc: 'Full-stack Kanban list supporting edit and post operations protected by rate limiting with Upstash Redis.',
    links: [{ label: 'GitHub', url: 'https://github.com/SaiCharanKotari/List-Using-rateLimiter-Redis' }],
  },
  {
    name: 'Real-Time Chat & Full-Stack Auth',
    desc: 'Socket.io real-time chat paired with JWT + bcrypt authentication and Nodemailer email OTP verification.',
    links: [
      {
        label: 'GitHub',
        url: 'https://github.com/SaiCharanKotari/Real-Time-Chat-Application-Un-Deployed-chating-',
      },
    ],
  },
];

function LinkIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-4">
      <path
        fillRule="evenodd"
        d="M19.902 4.098a3.75 3.75 0 0 0-5.304 0l-4.5 4.5a3.75 3.75 0 0 0 1.035 6.037.75.75 0 0 1-.646 1.353 5.25 5.25 0 0 1-1.449-8.45l4.5-4.5a5.25 5.25 0 1 1 7.424 7.424l-1.757 1.757a.75.75 0 1 1-1.06-1.06l1.757-1.757a3.75 3.75 0 0 0 0-5.304Zm-7.389 4.267a.75.75 0 0 1 1-.353 5.25 5.25 0 0 1 1.449 8.45l-4.5 4.5a5.25 5.25 0 1 1-7.424-7.424l1.757-1.757a.75.75 0 1 1 1.06 1.06l-1.757 1.757a3.75 3.75 0 1 0 5.304 5.304l4.5-4.5a3.75 3.75 0 0 0-1.035-6.037.75.75 0 0 1-.354-1Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function Projects() {
  return (
    <div className="w-full min-h-screen pb-12 text-white">
      <Star />
      <div className="relative z-10 grid grid-rows-[minmax(88px,15vh),1fr] min-h-screen w-full">
        <Nav />
        <div className="mt-6 px-4 sm:px-8">
          <ul className="flex flex-col justify-start gap-4 w-full max-w-4xl mx-auto text-sm md:text-base">
            {PROJECTS.map((project) => (
              <li
                key={project.name}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/15 pb-3"
              >
                <div>
                  <span className="font-semibold text-white">{project.name}</span>
                  <p className="text-zinc-300 text-xs md:text-sm mt-0.5">{project.desc}</p>
                </div>
                {project.links.length > 0 && (
                  <div className="flex flex-row items-center gap-1 shrink-0">
                    {project.links.map((item) => (
                      <a
                        key={item.url}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-ghost btn-xs gap-1"
                        title={item.label}
                      >
                        <LinkIcon />
                        <span className="text-xs">{item.label}</span>
                      </a>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Projects;
