import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ExternalLink, Github, Calendar, Info } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

// Highly optimized highlight search matching helper
function Highlight({ text, search }) {
  if (!search) return <span>{text}</span>;
  const trimmed = search.trim();
  if (!trimmed) return <span>{text}</span>;
  
  const regex = new RegExp(`(${trimmed.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);
  
  return (
    <span>
      {parts.map((part, i) => 
        regex.test(part) ? (
          <mark key={i} className="bg-sky-500/30 text-sky-300 font-bold px-0.5 rounded">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </span>
  );
}

export default function ProjectCard({ project, searchQuery = '' }) {
  // Define visual style helper for project statuses
  const getStatusStyles = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return {
          bg: 'bg-emerald-950/90 text-emerald-400 border-emerald-500/20',
          dot: 'bg-emerald-400'
        };
      case 'in progress':
        return {
          bg: 'bg-amber-950/90 text-amber-400 border-amber-500/20',
          dot: 'bg-amber-400 animate-pulse'
        };
      case 'coming soon':
        return {
          bg: 'bg-sky-950/90 text-sky-400 border-sky-500/20',
          dot: 'bg-sky-400 animate-pulse'
        };
      case 'archived':
        return {
          bg: 'bg-slate-900/90 text-slate-400 border-slate-700/20',
          dot: 'bg-slate-400'
        };
      default:
        return {
          bg: 'bg-blue-950/90 text-blue-400 border-blue-500/20',
          dot: 'bg-blue-400'
        };
    }
  };

  const statusStyles = getStatusStyles(project.projectStatus || 'Completed');

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="p-5 rounded-2xl bg-slate-900/40 border border-slate-850 hover:border-sky-500/30 transition-all flex flex-col justify-between h-full group relative overflow-hidden shadow-lg hover:shadow-xl hover:shadow-sky-500/5 focus-within:ring-2 focus-within:ring-sky-500/40 outline-none"
    >
      {/* Background radial glow */}
      <div className="absolute top-0 right-0 w-36 h-36 bg-sky-500/5 blur-[50px] pointer-events-none group-hover:bg-sky-500/10 transition-colors" />

      <div className="space-y-4">
        
        {/* Project Thumbnail Image Frame (Optimized with skeleton and graceful error rendering) */}
        <div className="rounded-xl overflow-hidden aspect-video bg-slate-950 border border-slate-850 relative group-hover:border-sky-500/20 transition-all">
          <OptimizedImage 
            src={project.screenshots?.[0]} 
            alt={`Cover image of project ${project.title}`}
            aspectRatio="aspect-video"
            placeholderText="Loading Preview..."
            className="group-hover:scale-105 transition-transform duration-700"
          />
          
          {/* Category Badge on Thumbnail (Top-Left) */}
          <div className="absolute top-2.5 left-2.5 z-10">
            <span className="text-[9px] font-mono font-bold uppercase tracking-wider bg-slate-950/90 backdrop-blur-md text-sky-400 border border-sky-500/20 px-2.5 py-0.5 rounded-full shadow-sm">
              <Highlight text={project.category} search={searchQuery} />
            </span>
          </div>

          {/* Status Badge on Thumbnail (Top-Right) */}
          <div className="absolute top-2.5 right-2.5 z-10">
            <span className={`text-[9px] font-mono font-bold uppercase tracking-wider backdrop-blur-md border px-2.5 py-0.5 rounded-full flex items-center gap-1.5 shadow-sm ${statusStyles.bg}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${statusStyles.dot}`} />
              <Highlight text={project.projectStatus || 'Completed'} search={searchQuery} />
            </span>
          </div>
        </div>

        {/* Content Block */}
        <div className="space-y-2.5 text-left">
          
          {/* Last Updated Date & Stats Metadata */}
          <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500">
            <Calendar size={10} className="text-sky-500/70" />
            <span>Updated: <strong className="text-slate-400 font-semibold">{project.completionDate || '2026-07'}</strong></span>
          </div>

          {/* Project Title (Search Highlights integrated) */}
          <h3 className="text-sm sm:text-base font-sans font-black text-slate-100 group-hover:text-sky-400 transition-colors leading-snug tracking-tight">
            <Link 
              to={`/projects/${project.slug}`} 
              className="outline-none hover:underline focus:underline focus:text-sky-400"
              aria-label={`View detailed case study of project ${project.title}`}
            >
              <Highlight text={project.title} search={searchQuery} />
            </Link>
          </h3>

          {/* Project Short Description */}
          <p className="text-[11px] sm:text-xs font-mono text-slate-400 line-clamp-3 leading-relaxed min-h-[3.75rem]">
            <Highlight text={project.description} search={searchQuery} />
          </p>

          {/* Technology Badges with wrapping safety */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.technologies?.map(tech => (
              <span 
                key={tech} 
                className="text-[9px] font-mono bg-slate-950 border border-slate-900 px-2.5 py-0.5 rounded text-slate-400 font-semibold hover:text-sky-400 hover:border-sky-500/10 transition-all select-none"
              >
                <Highlight text={tech} search={searchQuery} />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Three Action Buttons with symmetric alignments and accessibility keys */}
      <div className="pt-4 border-t border-slate-850/60 mt-5 flex flex-col sm:flex-row items-center gap-2">
        <Link
          to={`/projects/${project.slug}`}
          className="w-full sm:flex-[1.2] px-3 py-2.5 text-center text-[10px] font-mono font-bold tracking-widest uppercase bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-sky-500/30 text-slate-300 hover:text-sky-400 rounded-lg transition-all flex items-center justify-center gap-1.5 outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:border-sky-500 active:scale-95"
          aria-label={`Inspect ${project.title} project details`}
        >
          <Info size={11} className="text-sky-500" />
          <span>Case Study</span>
        </Link>
        
        <div className="flex w-full sm:flex-1.3 gap-2">
          <a 
            href={project.githubURL || '#'}
            target="_blank"
            rel="noreferrer"
            className="flex-1 px-3 py-2.5 text-center text-[10px] font-mono font-bold tracking-widest uppercase bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-sky-500/30 text-slate-300 hover:text-white rounded-lg transition-all flex items-center justify-center gap-1.5 outline-none focus-visible:ring-2 focus-visible:ring-sky-500 active:scale-95"
            aria-label={`View ${project.title} codebase on GitHub`}
          >
            <Github size={11} />
            <span>GitHub</span>
          </a>

          {project.liveDemoURL ? (
            <a 
              href={project.liveDemoURL}
              target="_blank"
              rel="noreferrer"
              className="flex-1 px-3 py-2.5 text-center text-[10px] font-mono font-extrabold tracking-widest uppercase bg-sky-500 hover:bg-sky-400 text-slate-950 rounded-lg transition-all flex items-center justify-center gap-1.5 shadow-sm hover:shadow-[0_0_12px_rgba(56,189,248,0.3)] outline-none focus-visible:ring-2 focus-visible:ring-sky-400 active:scale-95"
              aria-label={`Launch ${project.title} live production application`}
            >
              <span>Demo</span>
              <ExternalLink size={10} />
            </a>
          ) : (
            <span 
              className="flex-1 px-3 py-2.5 text-center text-[10px] font-mono font-bold tracking-widest uppercase bg-slate-900/40 text-slate-600 border border-slate-850/40 rounded-lg select-none cursor-not-allowed flex items-center justify-center gap-1.5"
              title="Live Demo is not available for this project"
              aria-hidden="true"
            >
              <span>Demo</span>
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
