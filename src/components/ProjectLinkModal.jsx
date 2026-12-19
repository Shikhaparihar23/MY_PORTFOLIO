import { useEffect } from 'react';
import { X, Github, ExternalLink, Info } from 'lucide-react';
import { profile } from '../data/portfolioData';

export default function ProjectLinkModal({ modalState, onClose }) {
  useEffect(() => {
    if (!modalState) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalState, onClose]);

  if (!modalState) return null;

  const { project, linkType } = modalState;
  const isRepo = linkType === 'repo';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="glass-card relative w-full max-w-lg rounded-2xl border border-slate-700/80 p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 rounded-lg border border-slate-800 bg-slate-900/80 p-1.5 text-slate-400 transition-colors hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
            {isRepo ? (
              <Github className="h-5 w-5" aria-hidden="true" />
            ) : (
              <ExternalLink className="h-5 w-5" aria-hidden="true" />
            )}
          </div>
          <div>
            <p className="font-mono text-xs text-cyan-400 uppercase">
              {isRepo ? 'Repository Placeholder' : 'Live Demo Placeholder'}
            </p>
            <h3 id="project-modal-title" className="text-lg font-bold text-white">
              {project.title}
            </h3>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-300">
          {project.description}
        </p>

        <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
          <p className="font-mono text-xs font-medium text-slate-400 uppercase">
            Key Implementation Highlights
          </p>
          <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-300">
            {project.highlights.map((point) => (
              <li key={point} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-3.5 text-xs leading-relaxed text-slate-300">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
          <p>
            Direct {isRepo ? 'repository' : 'live deployment'} URL is not attached yet.
            Add <code className="font-mono text-cyan-300">{isRepo ? 'repoUrl' : 'demoUrl'}</code> in{' '}
            <code className="font-mono text-cyan-300">src/data/portfolioData.js</code> to link directly.
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:text-white"
          >
            Close
          </button>
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-4 py-2 text-xs font-semibold text-white transition-all hover:from-cyan-400 hover:to-blue-500"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Visit GitHub Profile</span>
          </a>
        </div>
      </div>
    </div>
  );
}
