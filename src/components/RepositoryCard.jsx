import { motion } from 'motion/react';
import { ExternalLink, Github, Calendar, Info, Star, GitFork, Tag } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

// Reusable search highlighting helper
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

export default function RepositoryCard({ repo, searchQuery = '' }) {
  // Styles for repository statuses
  const getStatusStyles = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return {
          bg: 'bg-emerald-950/80 text-emerald-400 border-emerald-500/20',
          dot: 'bg-emerald-400 animate-pulse'
        };
      case 'maintained':
        return {
          bg: 'bg-indigo-950/80 text-indigo-400 border-indigo-500/20',
          dot: 'bg-indigo-400'
        };
      case 'completed':
        return {
          bg: 'bg-sky-950/80 text-sky-400 border-sky-500/20',
          dot: 'bg-sky-400'
        };
      case 'open source':
        return {
          bg: 'bg-purple-950/80 text-purple-400 border-purple-500/20',
          dot: 'bg-purple-400 animate-pulse'
        };
      case 'archived':
        return {
          bg: 'bg-slate-900/80 text-slate-400 border-slate-700/20',
          dot: 'bg-slate-400'
        };
      default:
        return {
          bg: 'bg-blue-950/80 text-blue-400 border-blue-500/20',
          dot: 'bg-blue-400'
        };
    }
  };

  const statusStyles = getStatusStyles(repo.status || 'Active');

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="p-5 rounded-2xl bg-slate-950/30 border border-slate-850 hover:border-sky-500/30 transition-all flex flex-col justify-between h-full group relative overflow-hidden shadow-md hover:shadow-lg focus-within:ring-2 focus-within:ring-sky-500/40 outline-none"
    >
      {/* Background soft lighting overlay */}
      <div className="absolute top-0 right-0 w-28 h-28 bg-sky-500/5 blur-[40px] pointer-events-none group-hover:bg-sky-500/10 transition-colors" />

      <div className="space-y-4">
        {/* Repo Thumbnail Image */}
        <div className="rounded-xl overflow-hidden aspect-video bg-slate-950 border border-slate-850 relative group-hover:border-sky-500/20 transition-all">
          <OptimizedImage 
            src={repo.thumbnail} 
            alt={`Cover preview for GitHub repository ${repo.name}`}
            aspectRatio="aspect-video"
            placeholderText="Repo Preview"
            className="group-hover:scale-105 transition-transform duration-500"
          />
          
          {/* Programming Language tag in top-left */}
          <div className="absolute top-2.5 left-2.5 z-10">
            <span className="text-[9px] font-mono font-bold uppercase tracking-wider bg-slate-950/90 backdrop-blur-md text-sky-400 border border-sky-500/25 px-2.5 py-0.5 rounded-full flex items-center gap-1.5 shadow-sm">
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: repo.languageColor || '#fff' }} />
              <Highlight text={repo.primaryLanguage} search={searchQuery} />
            </span>
          </div>

          {/* Status Badge in top-right */}
          <div className="absolute top-2.5 right-2.5 z-10">
            <span className={`text-[9px] font-mono font-bold uppercase tracking-wider backdrop-blur-md border px-2.5 py-0.5 rounded-full flex items-center gap-1.5 shadow-sm ${statusStyles.bg}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${statusStyles.dot}`} />
              <Highlight text={repo.status || 'Active'} search={searchQuery} />
            </span>
          </div>
        </div>

        {/* Content Area */}
        <div className="space-y-2 text-left">
          
          {/* Metadata: Updated and Stars */}
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
            <span className="flex items-center gap-1">
              <Calendar size={10} className="text-sky-500/70" />
              <span>Updated: <strong className="text-slate-400 font-semibold">{repo.lastUpdated}</strong></span>
            </span>
            
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-0.5 hover:text-amber-400 transition-colors">
                <Star size={10} className="text-amber-500/80 fill-amber-500/20" />
                <span>{repo.stars}</span>
              </span>
              <span className="flex items-center gap-0.5 hover:text-indigo-400 transition-colors">
                <GitFork size={10} className="text-indigo-400" />
                <span>{repo.forks}</span>
              </span>
            </div>
          </div>

          {/* Repo Name */}
          <h4 className="text-sm sm:text-base font-sans font-black text-slate-100 group-hover:text-sky-400 transition-colors leading-snug tracking-tight">
            <a 
              href={repo.githubURL || '#'} 
              target="_blank"
              rel="noreferrer"
              className="outline-none hover:underline focus:underline focus:text-sky-400"
              aria-label={`Open ${repo.name} on GitHub`}
            >
              <Highlight text={repo.name} search={searchQuery} />
            </a>
          </h4>

          {/* Repo Description */}
          <p className="text-[11px] sm:text-xs font-mono text-slate-400 line-clamp-3 leading-relaxed min-h-[3.75rem]">
            <Highlight text={repo.description} search={searchQuery} />
          </p>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-1 pt-1">
            {repo.technologies?.map(tech => (
              <span 
                key={tech} 
                className="text-[9px] font-mono bg-slate-950 border border-slate-900 px-2 py-0.5 rounded text-slate-400 font-medium hover:text-sky-400 hover:border-sky-500/10 transition-all select-none"
              >
                <Highlight text={tech} search={searchQuery} />
              </span>
            ))}
          </div>

        </div>
      </div>

      {/* Card Actions Bottom */}
      <div className="pt-4 border-t border-slate-850/60 mt-4 flex items-center gap-2">
        <a
          href={repo.githubURL || '#'}
          target="_blank"
          rel="noreferrer"
          className="flex-1 px-3 py-2 text-center text-[10px] font-mono font-bold tracking-widest uppercase bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-sky-500/30 text-slate-300 hover:text-sky-400 rounded-lg transition-all flex items-center justify-center gap-1.5 outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
          aria-label={`View ${repo.name} codebase on GitHub`}
        >
          <Github size={11} />
          <span>GitHub</span>
        </a>

        {repo.liveDemoURL ? (
          <a
            href={repo.liveDemoURL}
            target="_blank"
            rel="noreferrer"
            className="flex-1 px-3 py-2 text-center text-[10px] font-mono font-extrabold tracking-widest uppercase bg-sky-500 hover:bg-sky-400 text-slate-950 rounded-lg transition-all flex items-center justify-center gap-1.5 shadow-sm hover:shadow-[0_0_10px_rgba(56,189,248,0.2)] outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            aria-label={`Launch live production demo of ${repo.name}`}
          >
            <span>Demo</span>
            <ExternalLink size={10} />
          </a>
        ) : (
          <span
            className="flex-1 px-3 py-2 text-center text-[10px] font-mono font-bold tracking-widest uppercase bg-slate-900/30 text-slate-600 border border-slate-850/30 rounded-lg select-none cursor-not-allowed flex items-center justify-center gap-1.5"
            title="Live Demo is not configured for this repository"
            aria-hidden="true"
          >
            <span>Demo</span>
          </span>
        )}

        <span
          className="px-2 py-2 bg-slate-950/50 hover:bg-slate-900 border border-slate-800 hover:border-sky-500/20 text-slate-500 hover:text-sky-400 rounded-lg transition-all flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-sky-500 cursor-not-allowed"
          title="Details view locked"
          aria-hidden="true"
        >
          <Info size={11} />
        </span>
      </div>

    </motion.div>
  );
}
