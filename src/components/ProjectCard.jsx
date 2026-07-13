import { Link } from 'react-router-dom';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <div className="group p-6 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-sky-500/30 hover:shadow-xl hover:shadow-sky-500/5 transition-all duration-300 flex flex-col justify-between h-full">
      <div className="space-y-4">
        {/* Screenshot Placeholder with Lazy Loading */}
        <div className="rounded-xl overflow-hidden aspect-video bg-slate-950 border border-slate-850 relative">
          <img 
            src={project.screenshots[0]} 
            alt={project.title} 
            loading="lazy" 
            className="w-full h-full object-cover opacity-75 group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        <div className="space-y-2">
          <span className="text-[10px] font-mono tracking-wider uppercase px-2 py-0.5 rounded bg-slate-800 text-sky-400 border border-slate-700">
            {project.category}
          </span>
          <h3 className="text-base font-bold text-slate-100 group-hover:text-sky-400 transition-colors">
            {project.title}
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1 pt-1">
          {project.technologies.slice(0, 4).map(tech => (
            <span key={tech} className="text-[10px] font-mono bg-slate-950 px-2 py-0.5 rounded text-slate-500">
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-4 mt-6 border-t border-slate-800 flex items-center justify-between">
        <Link to={`/projects/${project.slug}`} className="text-xs font-semibold text-sky-400 inline-flex items-center gap-1 hover:underline">
          View Details <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <div className="flex gap-3">
          <a href={project.githubURL} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-slate-300 transition-colors">
            <Github className="w-4 h-4" />
          </a>
          {project.liveDemoURL && (
            <a href={project.liveDemoURL} target="_blank" rel="noreferrer" className="text-slate-500 hover:text-slate-300 transition-colors">
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
