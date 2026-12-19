import { useState } from 'react';
import { Code2, Globe, Database, Cpu, Wrench, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { skillCategories } from '../data/portfolioData';

const iconMap = {
  code: Code2,
  globe: Globe,
  database: Database,
  cpu: Cpu,
  wrench: Wrench,
  sparkles: Sparkles,
};

const GROUPS = ['All', 'Core & Languages', 'Data & AI/ML', 'Web & Tools'];

export default function SkillsSection() {
  const [activeGroup, setActiveGroup] = useState('All');

  const visibleCategories =
    activeGroup === 'All'
      ? skillCategories
      : skillCategories.filter((cat) => cat.group === activeGroup);

  return (
    <section id="skills" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="02"
          eyebrow="Technical Matrix"
          title="Skills organized by engineering domain."
          description="Filter by focus area to inspect programming languages, CS fundamentals, databases, and AI/ML tooling."
        />

        {/* Interactive Domain Filter Tabs */}
        <div className="mb-7 flex flex-wrap gap-2">
          {GROUPS.map((group) => {
            const active = activeGroup === group;
            return (
              <button
                key={group}
                type="button"
                onClick={() => setActiveGroup(group)}
                className={`rounded-xl px-4 py-2 font-mono text-xs font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 shadow-md shadow-cyan-500/20'
                    : 'border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                }`}
              >
                {group}
              </button>
            );
          })}
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {visibleCategories.map((category, idx) => {
            const Icon = iconMap[category.iconKey] || Code2;
            const spanClass =
              activeGroup === 'All'
                ? idx < 2
                  ? 'lg:col-span-3'
                  : idx < 4
                  ? 'lg:col-span-3'
                  : 'lg:col-span-3'
                : 'lg:col-span-3';

            return (
              <div
                key={category.id}
                className={`bento-card group rounded-3xl p-6 ${spanClass}`}
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan-400/25 bg-gradient-to-br from-cyan-500/15 to-indigo-500/15 text-cyan-300 transition-colors group-hover:border-cyan-400/60">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] tracking-wider text-indigo-300 uppercase">
                        {category.group}
                      </p>
                      <h3 className="font-display text-base font-bold text-white">
                        {category.title}
                      </h3>
                    </div>
                  </div>
                  <span className="font-mono text-xs text-slate-500">
                    {String(category.items.length).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-xl border border-slate-700/80 bg-slate-950/75 px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors group-hover:border-cyan-400/30 group-hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
