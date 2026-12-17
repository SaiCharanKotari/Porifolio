import { useEffect } from 'react';
import ProjectVisual from './ProjectVisual.jsx';

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 animate-fadeIn"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-white/15 bg-slate-950/95 p-6 shadow-2xl shadow-cyan-950/40"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="rounded-full bg-cyan-500/15 border border-cyan-400/30 px-2.5 py-0.5 font-mono text-[11px] text-cyan-300">
                {project.category}
              </span>
              <span className="font-mono text-xs text-slate-400">{project.subtitle}</span>
            </div>
            <h2 id="project-modal-title" className="text-xl sm:text-2xl font-bold text-white">
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close architecture inspector"
            className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:bg-white/10 hover:text-white transition"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
              <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        <ProjectVisual visualType={project.visualType} expanded />

        <div className="mt-4 flex flex-wrap gap-2">
          {project.metrics.map((metric) => (
            <span
              key={metric}
              className="rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs text-emerald-300"
            >
              {metric}
            </span>
          ))}
        </div>

        <div className="mt-5 space-y-4 text-sm text-slate-300">
          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-amber-300 mb-1.5">
              The Challenge
            </h3>
            <p className="leading-relaxed text-slate-200">{project.challenge}</p>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-cyan-300 mb-2">
              Engineering Breakdown
            </h3>
            <ul className="space-y-2">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-2">
              Tech Stack
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/10 bg-slate-900 px-2.5 py-1 font-mono text-xs text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition"
            >
              Open Live App ↗
            </a>
          )}
          {project.repoUrl && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white hover:border-cyan-400/50 hover:bg-white/10 transition"
            >
              View Source on GitHub ↗
            </a>
          )}
          {project.extraRepos?.map((extra) => (
            <a
              key={extra.url}
              href={extra.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 hover:border-cyan-400/50 hover:bg-white/10 transition"
            >
              {extra.label} ↗
            </a>
          ))}
          {!project.liveUrl && !project.repoUrl && (
            <span className="font-mono text-xs text-slate-400">
              Private research / coordinated disclosure artifact
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectModal;
