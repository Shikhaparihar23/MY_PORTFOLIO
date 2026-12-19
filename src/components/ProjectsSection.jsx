import {
  Github,
  ExternalLink,
  ArrowRight,
  Clock,
  CheckCircle2,
  Eye,
  BarChart3,
  Mic,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { projects } from '../data/portfolioData';

const projectIcons = {
  'crime-detection': Eye,
  'crime-prediction': BarChart3,
  'virtual-assistant': Mic,
};

function ProjectActions({ project, onOpenProjectPlaceholder }) {
  return (
    <div className="flex flex-wrap gap-3">
      {project.repoUrl ? (
        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-xs font-semibold text-slate-100 transition-all hover:border-cyan-400/50 hover:text-white"
        >
          <Github className="h-4 w-4 text-cyan-400" aria-hidden="true" />
          <span>GitHub Repo</span>
        </a>
      ) : (
        <button
          type="button"
          onClick={() => onOpenProjectPlaceholder(project, 'repo')}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-4 py-2.5 text-xs font-semibold text-slate-100 transition-all hover:border-cyan-400/50 hover:text-white"
        >
          <Github className="h-4 w-4 text-cyan-400" aria-hidden="true" />
          <span>GitHub Repo</span>
        </button>
      )}

      {project.demoUrl ? (
        <a
          href={project.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-all hover:brightness-110"
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          <span>Live Demo</span>
        </a>
      ) : (
        <button
          type="button"
          onClick={() => onOpenProjectPlaceholder(project, 'demo')}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-4 py-2.5 text-xs font-semibold text-cyan-200 transition-all hover:border-cyan-400/70 hover:bg-cyan-500/20 hover:text-white"
        >
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
          <span>Live Demo</span>
        </button>
      )}
    </div>
  );
}

export default function ProjectsSection({ onOpenProjectPlaceholder }) {
  const [flagship, ...secondaryProjects] = projects;
  const FlagshipIcon = projectIcons[flagship.id] || Eye;

  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Featured Work"
          title="Systems & applications I have built."
          description="Hands-on engineering across real-time computer vision, predictive modeling, and interactive web workflows."
        />

        {/* Flagship Full-Width Project Spotlight */}
        <article className="bento-card mb-5 overflow-hidden rounded-3xl p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-7">
              <div className="mb-4 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/10 px-3 py-1 font-mono text-[11px] font-medium text-cyan-300">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {flagship.status} • Flagship Build
                </span>
                <span className="font-mono text-xs text-indigo-300">
                  {flagship.category}
                </span>
              </div>

              <h3 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {flagship.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {flagship.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {flagship.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-700/80 bg-slate-950/80 px-3 py-1 font-mono text-xs font-medium text-cyan-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 max-w-sm">
                <ProjectActions
                  project={flagship}
                  onOpenProjectPlaceholder={onOpenProjectPlaceholder}
                />
              </div>
            </div>

            {/* Visual Pipeline Architecture Box */}
            <div className="min-w-0 rounded-2xl border border-slate-800/90 bg-slate-950/75 p-5 lg:col-span-5">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
                  <FlagshipIcon className="h-4 w-4" aria-hidden="true" />
                  <span>Detection Pipeline</span>
                </div>
                <span className="font-mono text-[11px] text-slate-500">
                  {flagship.number}
                </span>
              </div>

              <div className="space-y-2.5">
                {flagship.pipeline.map((stage, idx) => (
                  <div
                    key={stage}
                    className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-slate-900/60 px-3.5 py-2.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-cyan-500/15 font-mono text-[11px] font-semibold text-cyan-300">
                        {idx + 1}
                      </span>
                      <span className="text-xs font-medium text-slate-200">
                        {stage}
                      </span>
                    </div>
                    {idx < flagship.pipeline.length - 1 ? (
                      <ArrowRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    ) : (
                      <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* Secondary Projects Two-Column Bento */}
        <div className="grid gap-5 lg:grid-cols-2">
          {secondaryProjects.map((project) => {
            const Icon = projectIcons[project.id] || CheckCircle2;
            return (
              <article
                key={project.id}
                className="bento-card flex flex-col justify-between rounded-3xl p-6 sm:p-7"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/10 text-indigo-300">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs text-slate-400">
                        {project.number} / {project.category}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                      {project.status}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  {/* Compact workflow strip */}
                  <div className="mt-4 flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-800/80 bg-slate-950/65 px-3 py-2.5 font-mono text-[11px] text-slate-300">
                    {project.pipeline.map((step, i) => (
                      <span key={step} className="inline-flex items-center gap-1.5">
                        <span className="text-cyan-300">{step}</span>
                        {i < project.pipeline.length - 1 && (
                          <ArrowRight className="h-3 w-3 text-slate-600" aria-hidden="true" />
                        )}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-700/80 bg-slate-950/80 px-2.5 py-1 font-mono text-[11px] font-medium text-indigo-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-slate-800/80 pt-5">
                  <ProjectActions
                    project={project}
                    onOpenProjectPlaceholder={onOpenProjectPlaceholder}
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
