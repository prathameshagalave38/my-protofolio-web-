import * as Icons from 'lucide-react';

export default function SkillCard({ skill }) {
  // Dynamically resolve icon matching key from lucide
  const IconComponent = Icons[skill.icon] || Icons.Terminal;

  return (
    <div className="p-5 rounded-2xl bg-slate-900/30 border border-slate-800 hover:border-sky-500/20 hover:shadow-lg hover:shadow-sky-500/5 transition-all duration-300 space-y-3 flex flex-col justify-between">
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-850 text-sky-400">
            <IconComponent className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-mono tracking-wider uppercase px-2 py-0.5 rounded bg-slate-950 text-slate-500 border border-slate-850">
            {skill.level}
          </span>
        </div>
        <h3 className="text-sm font-bold text-slate-100">{skill.name}</h3>
        <p className="text-xs text-slate-400 leading-relaxed">{skill.description}</p>
      </div>

      {skill.projectsCount && (
        <div className="text-[10px] font-mono text-slate-500 pt-2 border-t border-slate-850">
          Used in {skill.projectsCount} projects
        </div>
      )}
    </div>
  );
}
