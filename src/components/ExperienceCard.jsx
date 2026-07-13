export default function ExperienceCard({ experience }) {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-4">
      <div className="flex flex-wrap justify-between items-start gap-2">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-400 font-bold flex items-center justify-center text-sm border border-sky-500/20">
            {experience.logoPlaceholder}
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-100">{experience.role}</h3>
            <p className="text-xs text-sky-400 font-medium">{experience.company}</p>
          </div>
        </div>
        <span className="text-[10px] font-mono px-2 py-0.5 bg-slate-950 rounded border border-slate-850 text-slate-500">
          {experience.duration}
        </span>
      </div>

      <p className="text-xs text-slate-400 leading-relaxed">
        {experience.description}
      </p>

      <div className="space-y-1.5">
        <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-500">Responsibilities</h4>
        <ul className="list-disc pl-4 text-xs text-slate-400 space-y-1">
          {experience.responsibilities.slice(0, 3).map((resp, i) => (
            <li key={i}>{resp}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
