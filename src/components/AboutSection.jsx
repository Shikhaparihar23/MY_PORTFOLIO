import { BookOpen, Building2, Code, Compass } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { profile } from '../data/portfolioData';

export default function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="CS foundation built for real software."
          description="Grounded in core computer science, applied Python/ML engineering, and analytical problem-solving."
        />

        {/* Asymmetric 12-column Bento Grid */}
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Primary Narrative Bento */}
          <div className="bento-card min-w-0 rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-2 font-mono text-xs text-cyan-300">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Engineering Profile</span>
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {profile.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Right Stacked Bento Tiles */}
          <div className="grid min-w-0 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <div className="bento-card rounded-3xl p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                  <Building2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[11px] tracking-wider text-slate-400 uppercase">
                    University &amp; College
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-white">
                    {profile.college}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    {profile.university}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2">
              <div className="bento-card rounded-3xl p-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/10 text-indigo-300">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                </div>
                <p className="mt-3 font-mono text-[11px] text-slate-400 uppercase">
                  Academic Score
                </p>
                <p className="mt-1 font-display text-lg font-bold text-white">
                  80%
                </p>
                <p className="text-xs text-slate-400">Till 6th semester</p>
              </div>

              <div className="bento-card rounded-3xl p-5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                  <Code className="h-4 w-4" aria-hidden="true" />
                </div>
                <p className="mt-3 font-mono text-[11px] text-slate-400 uppercase">
                  Primary Stack
                </p>
                <p className="mt-1 font-display text-lg font-bold text-white">
                  Python &amp; C++
                </p>
                <p className="text-xs text-slate-400">DSA • SQL • AI/ML</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
