import { BadgeCheck, Cloud, Code2, Cpu, Palette } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { certifications } from '../data/portfolioData';

const certIcons = {
  'python-udemy': Code2,
  'aws-cloud': Cloud,
  'ieee-aiml': Cpu,
  'figma-ai': Palette,
};

export default function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="05"
          eyebrow="Certifications & Training"
          title="Verified courses and technical workshops."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {certifications.map((cert) => {
            const Icon = certIcons[cert.id] || BadgeCheck;
            return (
              <div
                key={cert.id}
                className="glass-card group flex items-start gap-4 rounded-2xl p-6 hover:-translate-y-0.5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/25 bg-gradient-to-br from-cyan-500/15 to-blue-600/15 text-cyan-400 transition-colors group-hover:border-cyan-400/55">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="font-mono text-[11px] font-medium tracking-wider text-cyan-400/90 uppercase">
                    {cert.domain}
                  </span>
                  <h3 className="mt-1 text-base font-bold text-white sm:text-lg">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-300">
                    <BadgeCheck className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                    <span>{cert.issuer}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
