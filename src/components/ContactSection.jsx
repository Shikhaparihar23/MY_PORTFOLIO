import { useState } from 'react';
import {
  Mail,
  Github,
  Linkedin,
  Copy,
  Check,
  Send,
  ArrowUpRight,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { profile } from '../data/portfolioData';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [formNotice, setFormNotice] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name || 'Recruiter'}`
    );
    const body = encodeURIComponent(
      `Hi Shikha,\n\n${formData.message.trim()}\n\nBest regards,\n${formData.name.trim()}${
        formData.email.trim() ? `\n(${formData.email.trim()})` : ''
      }`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setFormNotice('Opening your email client with the pre-filled message.');
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="06"
          eyebrow="Get In Touch"
          title="Let's build or analyze together."
          description="Available for entry-level Software Developer, Software Analyst, and Python Developer interviews."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="bento-card rounded-3xl p-6">
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[11px] text-slate-400 uppercase">Email</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-0.5 block text-sm font-semibold text-white break-all transition-colors hover:text-cyan-300"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2.5">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400/20 to-indigo-500/20 border border-cyan-400/30 px-3.5 py-2 text-xs font-semibold text-cyan-200 transition-colors hover:border-cyan-400/60 hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Send Email</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/80 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-300">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bento-card group flex items-center justify-between rounded-3xl p-5"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-cyan-300">
                  <Github className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[11px] text-slate-400 uppercase">GitHub</p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    github.com/Shikhaparihar23
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300"
                aria-hidden="true"
              />
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bento-card group flex items-center justify-between rounded-3xl p-5"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-indigo-300">
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[11px] text-slate-400 uppercase">LinkedIn</p>
                  <p className="mt-0.5 text-sm font-semibold text-white">
                    in/shikha-parihar-23psit
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300"
                aria-hidden="true"
              />
            </a>
          </div>

          <form
            onSubmit={handleSubmit}
            className="bento-card min-w-0 rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-display text-lg font-bold text-white">
              Send a Quick Message
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Composes a pre-filled email directly to{' '}
              <span className="text-slate-200">{profile.email}</span>.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Recruiter / Hiring Manager"
                  className="w-full rounded-xl border border-slate-700/90 bg-slate-950/75 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Your Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@company.com"
                  className="w-full rounded-xl border border-slate-700/90 bg-slate-950/75 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="Software Developer / Software Analyst Opportunity"
                className="w-full rounded-xl border border-slate-700/90 bg-slate-950/75 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Share role details, interview schedule, or collaboration notes..."
                className="w-full resize-y rounded-xl border border-slate-700/90 bg-slate-950/75 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition-all hover:brightness-110"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Compose Email</span>
              </button>

              {formNotice && (
                <p className="text-xs font-medium text-cyan-300" role="status">
                  {formNotice}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
