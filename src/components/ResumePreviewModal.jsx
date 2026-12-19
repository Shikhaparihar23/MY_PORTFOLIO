import { useEffect } from 'react';
import { X, Download, Printer } from 'lucide-react';
import {
  profile,
  skillCategories,
  projects,
  educationList,
  certifications,
} from '../data/portfolioData';

export default function ResumePreviewModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-sm sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-950/80 px-5 py-3.5">
          <div>
            <h3 id="resume-modal-title" className="text-sm font-bold text-white">
              {profile.name} — Resume Preview
            </h3>
            <p className="font-mono text-[11px] text-slate-400">
              {profile.resumeFileName}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print</span>
            </button>
            <a
              href={profile.resumePdfPath}
              download={profile.resumeFileName}
              className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white transition-all hover:from-cyan-400 hover:to-blue-500"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="rounded-lg border border-slate-800 bg-slate-900 p-1.5 text-slate-400 transition-colors hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* ATS-style Resume Document Body */}
        <div className="overflow-y-auto bg-white p-6 text-slate-900 sm:p-10">
          <header className="border-b-2 border-slate-900 pb-4">
            <h1 className="text-2xl font-bold tracking-tight text-slate-950">
              {profile.name}
            </h1>
            <p className="mt-1 text-sm font-medium text-slate-700">
              {profile.headline}
            </p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
              <span>{profile.email}</span>
              <span>GitHub: github.com/Shikhaparihar23</span>
              <span>LinkedIn: linkedin.com/in/shikha-parihar-23psit</span>
            </div>
          </header>

          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-bold tracking-wider text-slate-800 uppercase">
              Career Objective
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-700">
              Final-year BTech Computer Science and Engineering student (Class of 2027) at{' '}
              {profile.college} ({profile.university}) seeking entry-level roles as a{' '}
              {profile.careerGoals.join(', ')}.
            </p>
          </section>

          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-bold tracking-wider text-slate-800 uppercase">
              Education
            </h2>
            <div className="mt-2 space-y-2.5">
              {educationList.map((edu) => (
                <div key={edu.id} className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                  <div>
                    <p className="font-semibold text-slate-900">
                      {edu.degree} — {edu.institution} ({edu.affiliation})
                    </p>
                  </div>
                  <div className="text-slate-600">
                    {edu.period} | <span className="font-semibold text-slate-900">{edu.score}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-bold tracking-wider text-slate-800 uppercase">
              Technical Skills
            </h2>
            <div className="mt-2 space-y-1.5 text-xs text-slate-700">
              {skillCategories.map((cat) => (
                <p key={cat.id}>
                  <span className="font-semibold text-slate-900">{cat.title}: </span>
                  {cat.items.join(', ')}
                </p>
              ))}
            </div>
          </section>

          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-bold tracking-wider text-slate-800 uppercase">
              Projects
            </h2>
            <div className="mt-2 space-y-3">
              {projects.map((proj) => (
                <div key={proj.id} className="text-xs">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-slate-900">
                      {proj.title}{' '}
                      <span className="font-normal text-slate-600">
                        ({proj.technologies.join(', ')})
                      </span>
                    </p>
                    <span className="font-medium text-slate-700">{proj.status}</span>
                  </div>
                  <p className="mt-1 leading-relaxed text-slate-700">{proj.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-bold tracking-wider text-slate-800 uppercase">
              Certifications &amp; Training
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-700">
              {certifications.map((cert) => (
                <li key={cert.id}>
                  <span className="font-semibold text-slate-900">{cert.title}</span> —{' '}
                  {cert.issuer}
                  {cert.period ? ` (${cert.period})` : ''}
                  {cert.credentialId ? ` | Cert ID: ${cert.credentialId}` : ''}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
