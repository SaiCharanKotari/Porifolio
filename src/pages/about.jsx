import { useState } from 'react';
import Nav from '../components/nav.jsx';
import Star from '../components/bg.jsx';
import WindowWidth from '../hooks/width.jsx';
import profile from '../assets/professional.jpg';
import resume from '../pdfs/Resume8_compressed.pdf';

const BIO_CONTENT = {
  sd: {
    title: '💻 Software Development',
    paragraphs: [
      'I’m Sai Charan Kotari, a B.Tech CSE (AI & Robotics) student at VIT Chennai (2023–2027) focused on building fast, practical full-stack systems across Java, JavaScript, TypeScript, C, C++, Python, SQL (MySQL), and Luau.',
      'On the web and serverless side, I ship with React, Node.js, Express.js, Tailwind CSS, MongoDB, Supabase, AWS, and Cloudflare Workers. Standout builds include ClipFlow — running FFmpeg (WASM) directly in the browser with 24/7 ~zero-cost Cloudflare Workers, yt-dlp signed CDN URLs, Twitch m3u8 streams, and an IP-fix extension — and GPT-Go, which turns browser AI chat into a terminal CLI and custom API via Playwright over Chrome DevTools Protocol and Burp Suite token-flow mapping.',
      'I’ve also shipped Job Application Mailer (JWT, Nodemailer, MongoDB), Nexus Discord Bot (role-gated mod delivery & real-time events), and core CS foundations across DSA (LeetCode), OOP, OS, Computer Networks, and DBMS.',
    ],
  },
  eh: {
    title: '🕵️ Ethical Hacking & Reverse Engineering',
    paragraphs: [
      'I approach security with a builder-and-breaker mindset — conducting end-to-end OWASP Top 10 web application penetration testing from reconnaissance to cleanup using Burp Suite, Nmap, and x64dbg.',
      'To test hardened web targets, I engineered a resilient web-crawler framework powered by decoupled token pools, serverless workers, and rotating proxies to evade anti-bot tracking. During bug bounty research, I uncovered an IDOR / privilege-escalation flaw by altering a client-side JSON role parameter ("user" → "prime") in Burp Suite to bypass backend role validation, documenting and reporting it to Lovable through HackerOne.',
      'On Windows internals, I built a C++ DLL-injection framework using MinHook API hooking to intercept and redirect application-level calls, researching runtime-integrity and anti-tamper weaknesses in locked-down desktop apps.',
    ],
  },
  ai: {
    title: '🧠🎮 AI, ML & 3D Game Dev',
    paragraphs: [
      'In AI and ML, I build end-to-end applied pipelines: a DeepFake Video Detection system that extracts faces across video frames, classifies each with a fine-tuned Xception CNN (.pkl), and aggregates frame verdicts into one clear video decision — alongside TWIN Health, a Chronic Disease Prediction platform with separate doctor and patient portals, doctor-verified habit plans, and adherence tracking.',
      'On the creative engineering side, I build Roblox games in Luau using the Rojo framework (scripting, modeling, and Blender 3D workflows) and launch their growth campaigns in Roblox Creator Hub with custom thumbnails and audience targeting.',
    ],
  },
};

function About() {
  const width = WindowWidth();
  const [tab, setTab] = useState('sd');
  const activeBio = BIO_CONTENT[tab];

  function HandleResume() {
    const link = document.createElement('a');
    link.href = resume;
    link.download = 'Resume8_compressed.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  const tabBtnClass = (key, mobile = false) =>
    `btn btn-active rounded-xl hover:text-white ${
      mobile ? 'px-2.5 text-xs' : ''
    } ${tab === key ? 'ring-2 ring-white/70' : 'opacity-80'}`;

  return (
    <div className="w-full min-h-screen pb-10">
      <Star />
      <div className="relative z-[1] grid grid-rows-[minmax(88px,15vh),1fr] min-h-screen w-full">
        <Nav />
        {width > 767 ? (
          <div id="tablap" className="grid grid-cols-[40%,60%] text-white">
            <div className="flex flex-col justify-center gap-4 items-center mb-16 px-4">
              <img
                src={profile}
                alt="Sai Charan Kotari"
                className="w-[70%] max-w-[360px] aspect-square object-cover object-top rounded-full ring-2 ring-primary shadow-xl"
              />
              <button onClick={HandleResume} className="btn btn-active w-[45%] max-w-[160px]">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6">
                  <path d="M12 1.5a.75.75 0 0 1 .75.75V7.5h-1.5V2.25A.75.75 0 0 1 12 1.5ZM11.25 7.5v5.69l-1.72-1.72a.75.75 0 0 0-1.06 1.06l3 3a.75.75 0 0 0 1.06 0l3-3a.75.75 0 1 0-1.06-1.06l-1.72 1.72V7.5h3.75a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3h3.75Z" />
                </svg>
                Resume
              </button>
            </div>
            <div className="grid grid-rows-[25%,75%] pr-6 lg:pr-14">
              <div id="3 options" className="flex flex-row flex-wrap justify-between items-center gap-3 md:mx-6">
                <button onClick={() => setTab('sd')} className={tabBtnClass('sd')}>
                  Software Development
                </button>
                <button onClick={() => setTab('eh')} className={tabBtnClass('eh')}>
                  Ethical Hacking
                </button>
                <button onClick={() => setTab('ai')} className={tabBtnClass('ai')}>
                  AI &amp; 3D
                </button>
              </div>
              <div id="matter" className="md:mx-6 md:text-base lg:text-lg 2xl:text-xl leading-relaxed tracking-wide">
                <div id="bio" key={tab} className="animate-fadeIn space-y-4">
                  <p className="font-bold text-lg lg:text-xl">{activeBio.title}</p>
                  {activeBio.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div id="mobile" className="w-full text-white px-5 mt-6 space-y-6">
            <div className="flex flex-col items-center gap-3">
              <img
                src={profile}
                alt="Sai Charan Kotari"
                className="w-36 h-36 aspect-square object-cover object-top rounded-full ring-2 ring-primary shadow-xl"
              />
            </div>
            <div id="3 options" className="flex flex-row flex-wrap justify-center items-center gap-2">
              <button onClick={() => setTab('sd')} className={tabBtnClass('sd', true)}>
                Software Dev
              </button>
              <button onClick={() => setTab('eh')} className={tabBtnClass('eh', true)}>
                Ethical Hacking
              </button>
              <button onClick={() => setTab('ai')} className={tabBtnClass('ai', true)}>
                AI &amp; 3D
              </button>
            </div>
            <div id="matter" className="text-sm leading-relaxed">
              <div id="bio" key={tab} className="animate-fadeIn space-y-3">
                <p className="font-bold text-base">{activeBio.title}</p>
                {activeBio.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <div className="flex justify-center pt-2">
              <button onClick={HandleResume} className="btn btn-active w-40">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-5">
                  <path d="M12 1.5a.75.75 0 0 1 .75.75V7.5h-1.5V2.25A.75.75 0 0 1 12 1.5ZM11.25 7.5v5.69l-1.72-1.72a.75.75 0 0 0-1.06 1.06l3 3a.75.75 0 0 0 1.06 0l3-3a.75.75 0 1 0-1.06-1.06l-1.72 1.72V7.5h3.75a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3h3.75Z" />
                </svg>
                Resume
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default About;
