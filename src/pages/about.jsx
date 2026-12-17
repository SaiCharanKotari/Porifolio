import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import profilePhoto from '../assets/professional.jpg';
import resumePdf from '../pdfs/Resume8_compressed.pdf';
import ProjectVisual from '../components/ProjectVisual.jsx';
import ProjectModal from '../components/ProjectModal.jsx';
import {
  PROFILE,
  ROLE_LENSES,
  PROJECTS,
  SKILLS_MATRIX,
} from '../data/portfolioData.js';

const ACCENT_MAP = {
  cyan: 'border-cyan-400/25 text-cyan-300',
  emerald: 'border-emerald-400/25 text-emerald-300',
  rose: 'border-rose-400/25 text-rose-300',
  violet: 'border-violet-400/25 text-violet-300',
};

function About() {
  const [activeLensId, setActiveLensId] = useState('fullstack');
  const [selectedProject, setSelectedProject] = useState(null);

  const activeLens = ROLE_LENSES.find((l) => l.id === activeLensId) || ROLE_LENSES[0];
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 3);

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = resumePdf;
    link.download = 'Sai_Charan_Kotari_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Downloading resume PDF');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14 space-y-16">
      {/* Hero Showcase */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        <div className="lg:col-span-5 flex flex-col items-center text-center">
          <div className="relative group">
            <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-cyan-500/40 via-indigo-500/30 to-emerald-400/40 blur-lg opacity-75 group-hover:opacity-100 transition duration-500" />
            <img
              src={profilePhoto}
              alt={PROFILE.name}
              className="relative h-56 w-56 sm:h-72 sm:w-72 rounded-full object-cover border-2 border-cyan-400/40 shadow-2xl"
            />
          </div>

          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            {PROFILE.locationStatus}
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleDownloadResume}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:border-cyan-400/50 hover:bg-white/10 transition"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-cyan-300">
                <path d="M12 1.5a.75.75 0 0 1 .75.75V7.5h-1.5V2.25A.75.75 0 0 1 12 1.5ZM11.25 7.5v5.69l-1.72-1.72a.75.75 0 0 0-1.06 1.06l3 3a.75.75 0 0 0 1.06 0l3-3a.75.75 0 1 0-1.06-1.06l-1.72 1.72V7.5h3.75a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-9a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3h3.75Z" />
              </svg>
              Download Resume
            </button>
            <a
              href={PROFILE.links.clipflow}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition"
            >
              Live ClipFlow ↗
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 glass-card p-6 sm:p-8 space-y-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-300 mb-2">
              {PROFILE.roleHeadline}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
              Building &amp; Breaking Real Systems
            </h1>
          </div>

          {/* Interactive Role Lens Switcher */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Engineering focus lenses">
            {ROLE_LENSES.map((lens) => {
              const isSelected = lens.id === activeLensId;
              return (
                <button
                  key={lens.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveLensId(lens.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    isSelected
                      ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25'
                      : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {lens.label}
                </button>
              );
            })}
          </div>

          <div key={activeLens.id} className="space-y-5 animate-fadeIn">
            <div className="space-y-2">
              <span className="inline-block font-mono text-[11px] tracking-wider text-amber-300">
                [{activeLens.badge}]
              </span>
              <h2 className="text-lg sm:text-xl font-semibold text-white">
                {activeLens.tagline}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                {activeLens.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {activeLens.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5"
                >
                  <div className="font-mono text-sm sm:text-base font-bold text-cyan-300">
                    {m.value}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-400">{m.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-xl bg-white text-slate-950 px-4 py-2.5 text-sm font-semibold hover:bg-cyan-300 transition"
              >
                Explore All 10+ Projects →
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200 transition"
              >
                Get in touch →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Visual Builds */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
              Proof Over Prose
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Featured Architecture Showcase
            </h2>
          </div>
          <Link
            to="/projects"
            className="font-mono text-xs sm:text-sm text-cyan-300 hover:text-cyan-200 transition"
          >
            View full project gallery ({PROJECTS.length}) →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featuredProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="glass-card-hover cursor-pointer p-4 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <ProjectVisual visualType={project.visualType} />
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-cyan-500/15 border border-cyan-400/30 px-2.5 py-0.5 font-mono text-[11px] text-cyan-300">
                    {project.category}
                  </span>
                  {project.liveUrl && (
                    <span className="font-mono text-[11px] text-emerald-300">● Live</span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-white leading-snug">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">{project.hook}</p>
              </div>

              <div className="flex items-center justify-between border-t border-white/10 pt-3">
                <span className="font-mono text-xs text-cyan-300">
                  Inspect Architecture →
                </span>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-white hover:border-cyan-400/50 transition"
                  >
                    Live ↗
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Interactive Tech Stack Matrix */}
      <section className="space-y-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
            Capabilities Matrix
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Stack &amp; Core Fundamentals
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {SKILLS_MATRIX.map((group) => (
            <div key={group.title} className="glass-card p-5 space-y-3">
              <h3 className={`font-mono text-xs uppercase tracking-wider font-semibold ${ACCENT_MAP[group.accent]}`}>
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => {
                  const isHighlighted = activeLens.highlights.includes(skill);
                  return (
                    <span
                      key={skill}
                      className={`rounded-lg border px-2.5 py-1 text-xs transition-all duration-300 ${
                        isHighlighted
                          ? 'border-cyan-400/60 bg-cyan-500/20 text-cyan-200 font-semibold shadow-sm shadow-cyan-950/50'
                          : 'border-white/10 bg-white/[0.04] text-slate-300'
                      }`}
                    >
                      {skill}
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

export default About;
