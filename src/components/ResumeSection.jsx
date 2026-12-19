import { Download, Eye, FileText, Check } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { profile } from '../data/portfolioData';

export default function ResumeSection({ onOpenResumePreview }) {
  const resumeHighlights = [
    'BTech CSE (2023–2027) — 80% aggregate through 6th semester',
    'Python, C++, SQL, MySQL, Data Structures & Algorithms, OOP, DBMS, OS',
    '3 hands-on projects across Computer Vision (YOLO/OpenCV), ML, and Web',
    '5 verified certifications including Wipro TalentNext Data Science with Python, AWS Cloud & Udemy Python',
  ];

  return (
    <section id="resume" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Curriculum Vitae"
          title="Download or inspect my resume."
          description="One-click ATS-friendly PDF download or instant in-browser preview."
        />

        <div className="bento-card relative overflow-hidden rounded-3xl p-6 sm:p-9">
          <div
            className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-indigo-500/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-lg border border-cyan-400/25 bg-cyan-500/10 px-3 py-1.5 font-mono text-xs text-cyan-300">
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>{profile.resumeFileName}</span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                {profile.name} — Software &amp; Analyst CV
              </h3>

              <ul className="mt-5 space-y-2.5">
                {resumeHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-300"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex min-w-0 flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-stretch">
              <a
                href={profile.resumePdfPath}
                download={profile.resumeFileName}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500 px-6 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:brightness-110 hover:-translate-y-0.5"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download PDF Resume</span>
              </a>

              <button
                type="button"
                onClick={onOpenResumePreview}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-slate-700 bg-slate-900/85 px-6 py-3.5 text-sm font-semibold text-slate-100 transition-all hover:border-cyan-400/50 hover:text-white"
              >
                <Eye className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>Preview in Browser</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
