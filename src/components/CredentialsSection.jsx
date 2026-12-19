import {
  GraduationCap,
  Award,
  BadgeCheck,
  BarChart3,
  Cloud,
  Code2,
  Cpu,
  Palette,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { educationList, certifications } from '../data/portfolioData';

const certIcons = {
  'wipro-talentnext-ds': BarChart3,
  'python-udemy': Code2,
  'aws-cloud': Cloud,
  'ieee-aiml': Cpu,
  'figma-ai': Palette,
};

export default function CredentialsSection() {
  return (
    <section id="education" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="04"
          eyebrow="Academic & Credentials"
          title="Education & verified training."
          description="Academic track alongside technical certifications in Python, AWS Cloud, AI/ML, and Figma UI/UX."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Column: Education */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="flex items-center gap-2 font-mono text-xs font-medium text-cyan-300 uppercase">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <span>Education</span>
            </div>

            {educationList.map((edu) => (
              <div
                key={edu.id}
                className={`bento-card rounded-3xl p-5 sm:p-6 ${
                  edu.current ? 'border-cyan-400/30' : ''
                }`}
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                      <span className="text-cyan-300">{edu.period}</span>
                      {edu.current && (
                        <span className="rounded-full border border-cyan-400/35 bg-cyan-500/10 px-2.5 py-0.5 text-cyan-200">
                          Current
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-bold text-white sm:text-lg">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm text-slate-200">{edu.institution}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{edu.affiliation}</p>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-indigo-400/25 bg-indigo-500/10 px-3 py-1.5 font-mono text-xs font-semibold text-indigo-200">
                    <Award className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                    {edu.score}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column: Certifications */}
          <div id="certifications" className="min-w-0 space-y-4 lg:col-span-5">
            <div className="flex items-center gap-2 font-mono text-xs font-medium text-indigo-300 uppercase">
              <BadgeCheck className="h-4 w-4" aria-hidden="true" />
              <span>Certifications &amp; Training</span>
            </div>

            <div className="grid gap-3.5">
              {certifications.map((cert) => {
                const Icon = certIcons[cert.id] || BadgeCheck;
                return (
                  <div
                    key={cert.id}
                    className="bento-card flex items-start gap-3.5 rounded-2xl p-4 sm:p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-gradient-to-br from-cyan-500/15 to-indigo-500/15 text-cyan-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono text-[10px] tracking-wider text-indigo-300 uppercase">
                          {cert.domain}
                        </span>
                        {cert.period && (
                          <span className="font-mono text-[10px] text-cyan-300">
                            {cert.period}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-0.5 font-display text-sm font-bold text-white sm:text-base">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">{cert.issuer}</p>
                      {cert.credentialId && (
                        <p className="mt-1.5 font-mono text-[10px] text-slate-400">
                          Cert ID: <span className="text-slate-300">{cert.credentialId}</span>
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
