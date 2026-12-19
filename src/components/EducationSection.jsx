import { GraduationCap, Calendar, Award } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { educationList } from '../data/portfolioData';

export default function EducationSection() {
  return (
    <section id="education" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Education"
          title="Academic background."
        />

        <div className="relative space-y-6 before:absolute before:top-4 before:bottom-4 before:left-5 before:w-px before:bg-gradient-to-b before:from-cyan-500/50 before:via-blue-500/30 before:to-transparent sm:before:left-6">
          {educationList.map((edu) => (
            <div key={edu.id} className="relative pl-14 sm:pl-16">
              {/* Timeline marker */}
              <div
                className={`absolute top-6 left-2.5 flex h-5 w-5 items-center justify-center rounded-full border sm:left-3.5 ${
                  edu.current
                    ? 'border-cyan-400 bg-cyan-500/20 shadow-[0_0_12px_rgba(34,211,238,0.45)]'
                    : 'border-slate-600 bg-slate-900'
                }`}
                aria-hidden="true"
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    edu.current ? 'bg-cyan-400' : 'bg-slate-400'
                  }`}
                />
              </div>

              <div className="glass-card rounded-2xl p-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-400">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {edu.period}
                      </span>
                      {edu.current && (
                        <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-cyan-300">
                          Final Year
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 text-lg font-bold text-white sm:text-xl">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 flex items-center gap-2 text-sm font-medium text-slate-200">
                      <GraduationCap className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                      <span>{edu.institution}</span>
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {edu.affiliation}
                    </p>
                  </div>

                  <div className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-slate-700/80 bg-slate-900/80 px-3.5 py-2 text-xs font-semibold text-cyan-200">
                    <Award className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                    <span>{edu.score}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
