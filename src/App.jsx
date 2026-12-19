import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import CredentialsSection from './components/CredentialsSection';
import ResumeSection from './components/ResumeSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import ProjectLinkModal from './components/ProjectLinkModal';
import ResumePreviewModal from './components/ResumePreviewModal';

const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'education',
  'certifications',
  'resume',
  'contact',
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [projectModal, setProjectModal] = useState(null);
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#05070e] text-slate-100">
      {/* Dot matrix texture & restrained top obsidian-cobalt aurora */}
      <div
        className="pointer-events-none fixed inset-0 bg-dot-matrix opacity-70"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_70%_50%_at_50%_-10%,rgba(56,189,248,0.14),rgba(99,102,241,0.08)_50%,transparent)]"
        aria-hidden="true"
      />

      <Navbar activeSection={activeSection} />

      <main className="relative z-10">
        <HeroSection onOpenResumePreview={() => setResumePreviewOpen(true)} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection
          onOpenProjectPlaceholder={(project, linkType) =>
            setProjectModal({ project, linkType })
          }
        />
        <CredentialsSection />
        <ResumeSection onOpenResumePreview={() => setResumePreviewOpen(true)} />
        <ContactSection />
      </main>

      <Footer />

      <ProjectLinkModal
        modalState={projectModal}
        onClose={() => setProjectModal(null)}
      />

      <ResumePreviewModal
        isOpen={resumePreviewOpen}
        onClose={() => setResumePreviewOpen(false)}
      />
    </div>
  );
}
