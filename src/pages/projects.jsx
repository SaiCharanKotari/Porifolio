import { useState } from 'react';
import ProjectVisual from '../components/ProjectVisual.jsx';
import ProjectModal from '../components/ProjectModal.jsx';
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  ARCHIVE_PROJECTS,
} from '../data/portfolioData.js';

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const getCount = (cat) =>
    cat === 'All'
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.category === cat).length;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10 sm:py-14 space-y-14">
      <section className="space-y-6">
        <div className="space-y-2">
          <p className="font-mono text-xs uppercase tracking-widest text-cyan-300">
            Interactive Engineering Showcase
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            Projects &amp; Security Research
          </h1>
          <p className="max-w-2xl text-sm sm:text-base text-slate-300">
            Every card previews the live system architecture or exploit flow. Click any build to inspect the challenge, technical breakdown, and source links.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by domain">
          {PROJECT_CATEGORIES.map((category) => {
            const active = category === activeCategory;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition ${
                  active
                    ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25'
                    : 'border border-white/10 bg-slate-950/65 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                    active ? 'bg-slate-950/20 text-slate-950' : 'bg-white/10 text-slate-400'
                  }`}
                >
                  {getCount(category)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fadeIn">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="glass-card-hover cursor-pointer p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-3.5">
                <ProjectVisual visualType={project.visualType} />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-cyan-500/15 border border-cyan-400/30 px-2.5 py-0.5 font-mono text-[11px] text-cyan-300">
                    {project.category}
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    {project.subtitle}
                  </span>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-white leading-snug">
                    {project.title}
                  </h2>
                  <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                    {project.hook}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300"
                    >
                      {metric}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3.5">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(project);
                  }}
                  className="font-mono text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition"
                >
                  Inspect Architecture →
                </button>

                <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg bg-cyan-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-cyan-400 transition"
                    >
                      Live ↗
                    </a>
                  )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:border-cyan-400/50 transition"
                    >
                      Code ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Earlier Notable Builds */}
      <section className="space-y-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-slate-400">
            Selected Earlier Builds
          </p>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
            Foundation Full-Stack Repositories
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {ARCHIVE_PROJECTS.map((item) => (
            <div key={item.title} className="glass-card p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 border-t border-white/10 pt-3">
                {item.liveUrl && (
                  <a
                    href={item.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-cyan-500/20 border border-cyan-400/40 px-3 py-1 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/30 transition"
                  >
                    Live ↗
                  </a>
                )}
                <a
                  href={item.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200 hover:border-cyan-400/50 transition"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}

export default Projects;
