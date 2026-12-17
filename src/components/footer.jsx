import { PROFILE } from '../data/portfolioData.js';

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/75 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-3 px-4 sm:px-6 py-5 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <span className="font-mono text-cyan-300 font-semibold">{PROFILE.monogram}</span>
          <span>·</span>
          <span>{PROFILE.name}</span>
          <span className="hidden sm:inline">· Built with React &amp; Tailwind</span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-300 transition"
          >
            GitHub
          </a>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-300 transition"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.links.clipflow}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-300 transition"
          >
            ClipFlow
          </a>
          <a
            href={`mailto:${PROFILE.personalEmail}`}
            className="hover:text-cyan-300 transition"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
