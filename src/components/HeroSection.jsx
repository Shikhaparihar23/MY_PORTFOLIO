import { useState } from 'react';
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  GraduationCap,
  Layers,
  Eye,
} from 'lucide-react';
import { profile } from '../data/portfolioData';

const profileImageModules = import.meta.glob(
  '../assets/profile.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);
const uploadedPhotoSrc = Object.values(profileImageModules)[0] || null;

export default function HeroSection({ onOpenResumePreview }) {
  const [selectedRole, setSelectedRole] = useState(profile.careerGoals[0]);

  return (
    <section
      id="home"
      className="relative flex min-h-[680px] items-center pt-28 pb-16 sm:pt-32 sm:pb-20 lg:min-h-[760px]"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Showcase */}
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-cyan-400/25 bg-gradient-to-r from-cyan-500/10 to-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-200">
              <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
              <span>BTech CSE &apos;27</span>
              <span className="text-slate-500">•</span>
              <span className="text-indigo-200">PSIT Kanpur (AKTU)</span>
            </div>

            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Hi, I&apos;m{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                {profile.name}
              </span>
              <span className="text-cyan-400">.</span>
            </h1>

            <p className="mt-4 max-w-2xl text-base font-medium leading-relaxed text-slate-200 sm:text-lg">
              {profile.headline}
            </p>

            {/* Interactive Role Perspective Switcher */}
            <div className="bento-card mt-6 rounded-2xl p-4 sm:p-5">
              <div className="mb-2.5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium tracking-wider text-cyan-300 uppercase">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Target Role Focus</span>
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  Click to switch
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {profile.careerGoals.map((role) => {
                  const active = selectedRole === role;
                  return (
                    <button
                      key={role}
                      type="button"
                      onClick={() => setSelectedRole(role)}
                      className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium transition-all ${
                        active
                          ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-sm shadow-cyan-500/30'
                          : 'border border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                      }`}
                    >
                      {role}
                    </button>
                  );
                })}
              </div>

              <p className="mt-3 border-t border-slate-800/80 pt-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
                <span className="font-semibold text-cyan-300">{selectedRole}: </span>
                {profile.roleHighlights[selectedRole]}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:brightness-110 hover:-translate-y-0.5"
              >
                <span>Explore Projects</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={profile.resumePdfPath}
                download={profile.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/90 bg-slate-900/80 px-4 py-3 text-sm font-semibold text-white transition-all hover:border-cyan-400/50 hover:bg-slate-800/80"
              >
                <Download className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={onOpenResumePreview}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-transparent px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:border-indigo-400/40 hover:text-white"
              >
                <Eye className="h-4 w-4 text-indigo-300" aria-hidden="true" />
                <span>Preview CV</span>
              </button>
            </div>

            {/* Social Strip */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800/90 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <Github className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800/90 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <Linkedin className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800/90 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-200 break-all transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
              >
                <Mail className="h-4 w-4 shrink-0 text-indigo-400" aria-hidden="true" />
                <span>{profile.email}</span>
              </a>
            </div>
          </div>

          {/* Right Bento Portrait Showcase */}
          <div className="min-w-0 lg:col-span-5">
            <div className="mx-auto max-w-sm space-y-3">
              <div className="bento-card relative overflow-hidden rounded-3xl p-3">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-slate-800/90 bg-[#070b16]">
                  {uploadedPhotoSrc ? (
                    <img
                      src={uploadedPhotoSrc}
                      alt={`${profile.name} — Professional Portrait`}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <span className="font-display text-4xl font-bold text-cyan-300">
                        {profile.initials}
                      </span>
                    </div>
                  )}
                </div>

                {/* Subtle status strip */}
                <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-slate-800/80 bg-slate-950/70 px-3.5 py-2.5 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-slate-300">
                    <MapPin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
                    {profile.location}
                  </span>
                  <span className="font-mono text-[11px] text-indigo-300">
                    CSE &apos;{profile.graduationYear.slice(2)}
                  </span>
                </div>
              </div>

              {/* Mini Bento Stat Row */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bento-card rounded-2xl p-3.5">
                  <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                    Aggregate
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 font-display text-sm font-bold text-white">
                    <GraduationCap className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                    <span>80% (6th Sem)</span>
                  </p>
                </div>
                <a
                  href="#contact"
                  className="bento-card group rounded-2xl p-3.5"
                >
                  <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                    Availability
                  </p>
                  <p className="mt-1 flex items-center justify-between font-display text-sm font-bold text-cyan-300">
                    <span>Hire / Connect</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
