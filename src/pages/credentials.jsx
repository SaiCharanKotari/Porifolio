import cPdf from '../pdfs/c.pdf';
import quizPdf from '../pdfs/codeQuiz.pdf';
import cppPdf from '../pdfs/cpp.pdf';
import ibmPdf from '../pdfs/IBMCE CEWXAI1IN Certificate _ VIT.pdf';
import pyPdf from '../pdfs/py.pdf';
import {
  PROFILE,
  CERTIFICATES,
  EDUCATION,
  INTERESTS,
} from '../data/portfolioData.js';

const PDF_MAP = {
  ibm: ibmPdf,
  py: pyPdf,
  cpp: cppPdf,
  c: cPdf,
  quiz: quizPdf,
};

const LIVE_PROFILES = [
  {
    name: 'GitHub',
    handle: '@SaiCharanKotari',
    description: 'Full-stack systems, security tooling, AI/ML models, and Luau game repositories.',
    url: PROFILE.links.github,
    badge: 'Codebase',
  },
  {
    name: 'LinkedIn',
    handle: 'Sai Charan Kotari',
    description: 'Academic background, engineering milestones, and professional network.',
    url: PROFILE.links.linkedin,
    badge: 'Profile',
  },
  {
    name: 'ClipFlow Live',
    handle: 'clipflow.cliy.me',
    description: 'Browser-first FFmpeg WASM video clipper powered by Cloudflare Workers.',
    url: PROFILE.links.clipflow,
    badge: 'Production App',
  },
  {
    name: 'SteamHub Live',
    handle: 'steamhub.me',
    description: 'Deployed full-stack digital storefront clone with game catalog and library flows.',
    url: PROFILE.links.steamhub,
    badge: 'Production App',
  },
];

function Credentials() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14 space-y-14">
      {/* Live Products & Profiles */}
      <section className="space-y-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
            Online Presence &amp; Live Shipments
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white mt-1">
            Profiles, Certificates &amp; Education
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {LIVE_PROFILES.map((item) => (
            <a
              key={item.name}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card-hover p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <span className="inline-block rounded-full border border-cyan-400/30 bg-cyan-500/15 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300">
                  {item.badge}
                </span>
                <h2 className="text-lg font-bold text-white">{item.name}</h2>
                <p className="font-mono text-xs text-emerald-300">{item.handle}</p>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <span className="font-mono text-xs text-cyan-300">Open Link ↗</span>
            </a>
          ))}
        </div>
      </section>

      {/* Verified Certificates */}
      <section className="space-y-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
            Verified Credentials
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Cloud, AI &amp; Core Programming Certificates
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CERTIFICATES.map((cert) => {
            const localPdf = cert.pdfKey ? PDF_MAP[cert.pdfKey] : null;
            return (
              <div key={cert.id} className="glass-card p-5 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <span className="inline-block rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-amber-300">
                    {cert.category}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-white">{cert.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-400">{cert.issuer}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
                  {localPdf && (
                    <a
                      href={localPdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg bg-cyan-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-cyan-400 transition"
                    >
                      View PDF ↗
                    </a>
                  )}
                  {cert.driveUrl && (
                    <a
                      href={cert.driveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:border-cyan-400/50 transition"
                    >
                      Verify on Drive ↗
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Education Timeline & Beyond Code */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 glass-card p-6 space-y-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
              Academic Track
            </p>
            <h2 className="text-2xl font-bold text-white mt-1">Education</h2>
          </div>

          <div className="space-y-4 border-l-2 border-cyan-500/30 pl-5">
            {EDUCATION.map((edu) => (
              <div key={edu.degree} className="relative space-y-1">
                <span className="absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-cyan-400 bg-slate-950" />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-cyan-300">{edu.period}</span>
                  <span className="rounded-md bg-white/5 border border-white/10 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                    {edu.status}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white">{edu.degree}</h3>
                <p className="text-sm text-slate-300">{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-4 glass-card p-6 space-y-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
              Hobbies &amp; Focus
            </p>
            <h2 className="text-2xl font-bold text-white mt-1">Beyond Code</h2>
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Competitive problem solving, capture-the-flag security challenges, 3D animation workflows, and staying sharp on the court.
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {INTERESTS.map((interest) => (
              <span
                key={interest}
                className="rounded-xl border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-medium text-slate-200"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Credentials;
