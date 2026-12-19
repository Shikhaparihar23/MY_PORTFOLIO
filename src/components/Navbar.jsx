import { useState, useEffect } from 'react';
import { Menu, X, Download, Sparkles } from 'lucide-react';
import { navLinks, profile } from '../data/portfolioData';

export default function Navbar({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => setMobileOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      {/* Subtle top scroll progress bar */}
      <div
        className="fixed inset-x-0 top-0 z-50 h-[2px] bg-slate-900/60"
        aria-hidden="true"
      >
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-400 transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-14 max-w-5xl items-center justify-between rounded-2xl border border-slate-800/90 bg-[#080c18]/85 px-3.5 backdrop-blur-xl shadow-2xl shadow-black/60 sm:px-5"
      >
        <a
          href="#home"
          onClick={handleNavClick}
          className="group inline-flex items-center gap-2.5 rounded-xl px-1.5 py-1 text-sm font-semibold tracking-tight text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-indigo-500 font-mono text-xs font-bold text-slate-950 shadow-sm shadow-cyan-500/30">
            SP
          </span>
          <span className="font-display text-sm tracking-tight">
            Shikha<span className="text-cyan-400">.</span>
          </span>
        </a>

        {/* Floating center pill links */}
        <div className="hidden items-center gap-1 rounded-xl border border-slate-800/70 bg-slate-950/60 p-1 md:flex">
          {navLinks.map((link) => {
            const isActive =
              activeSection === link.id ||
              (link.id === 'education' && activeSection === 'certifications');
            return (
              <a
                key={link.id}
                href={link.href}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-indigo-500/20 text-cyan-200 border border-cyan-400/25'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={profile.resumePdfPath}
            download={profile.resumeFileName}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 px-3.5 py-1.5 text-xs font-semibold text-slate-950 shadow-md shadow-cyan-500/20 transition-all hover:brightness-110"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume PDF</span>
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 p-2 text-slate-300 transition-colors hover:border-slate-700 hover:text-white md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile floating drawer */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-5xl rounded-2xl border border-slate-800/90 bg-[#080c18]/95 p-3 backdrop-blur-xl shadow-2xl md:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={handleNavClick}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-200'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && <Sparkles className="h-3.5 w-3.5 text-cyan-400" />}
                </a>
              );
            })}
            <a
              href={profile.resumePdfPath}
              download={profile.resumeFileName}
              onClick={handleNavClick}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-600 px-4 py-2.5 text-sm font-semibold text-slate-950"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
