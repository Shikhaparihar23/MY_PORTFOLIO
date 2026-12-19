export default function SectionHeading({ index, eyebrow, title, description }) {
  return (
    <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] font-medium tracking-wider text-cyan-300 uppercase">
          <span className="text-indigo-300">{index}</span>
          <span className="text-slate-500">/</span>
          <span>{eyebrow}</span>
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
      </div>
      {description && (
        <p className="max-w-md text-sm leading-relaxed text-slate-400 md:text-right">
          {description}
        </p>
      )}
    </div>
  );
}
