import { motion } from 'motion/react';
import { ExternalLink, Github, Calendar, Info, Star, GitFork, Sparkles } from 'lucide-react';
import OptimizedImage from './OptimizedImage';

export default function FeaturedRepositoryCard({ repo }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="relative rounded-3xl overflow-hidden border border-slate-800 bg-gradient-to-br from-slate-950 to-slate-900/50 p-6 md:p-8 shadow-xl flex flex-col lg:flex-row gap-6 items-center text-left group hover:border-sky-500/20"
    >
      {/* Visual background lights */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-sky-500/5 blur-[80px] pointer-events-none group-hover:bg-sky-500/10 transition-colors" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-indigo-500/5 blur-[80px] pointer-events-none" />

      {/* Repository Cover Frame */}
      <div className="w-full lg:w-[45%] aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-slate-900 relative shadow-inner">
        <OptimizedImage 
          src={repo.thumbnail} 
          alt={`Visual showcase of featured repository ${repo.name}`}
          aspectRatio="aspect-video"
          className="group-hover:scale-103 transition-transform duration-750"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/20 to-transparent pointer-events-none" />
        
        {/* Float tags */}
        <div className="absolute top-3 left-3 flex gap-1.5">
          <span className="text-[9px] font-mono font-black uppercase tracking-wider bg-slate-950/95 text-sky-400 border border-sky-500/20 px-2.5 py-0.5 rounded-full backdrop-blur-md">
            {repo.category || 'Featured'}
          </span>
          <span className="text-[9px] font-mono font-black uppercase tracking-wider bg-slate-950/95 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded-full backdrop-blur-md flex items-center gap-1">
            <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
            {repo.status || 'Active'}
          </span>
        </div>
      </div>

      {/* Repo Details */}
      <div className="w-full lg:w-[55%] space-y-4 flex flex-col justify-between h-full">
        <div className="space-y-3">
          
          {/* Top category marker */}
          <div className="flex items-center justify-between text-slate-500 font-mono text-[9px] uppercase tracking-widest">
            <div className="flex items-center gap-1 text-amber-400 font-extrabold">
              <Sparkles size={11} className="animate-pulse text-amber-400" />
              <span>Featured Repository</span>
            </div>
            
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-0.5 text-slate-400">
                <Star size={10} className="text-amber-400 fill-amber-400/20" />
                <strong>{repo.stars}</strong>
              </span>
              <span className="flex items-center gap-0.5 text-slate-400">
                <GitFork size={10} className="text-indigo-400" />
                <strong>{repo.forks}</strong>
              </span>
            </div>
          </div>

          {/* Repo Name */}
          <h3 className="text-xl sm:text-2xl font-sans font-black tracking-tight text-slate-100 group-hover:text-sky-400 transition-colors">
            {repo.name}
          </h3>

          {/* Repo description */}
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans font-medium">
            {repo.description}
          </p>

          {/* Primary Language & Tech list */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[9px] font-mono font-bold bg-slate-900 text-sky-400 border border-sky-500/20 px-2.5 py-0.5 rounded-full flex items-center gap-1 mr-1">
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: repo.languageColor }} />
              {repo.primaryLanguage}
            </span>

            {repo.technologies?.slice(0, 5).map(tech => (
              <span 
                key={tech} 
                className="text-[9px] font-mono bg-slate-950 border border-slate-900 px-2 py-0.5 rounded text-slate-400 font-semibold"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-500">
            <Calendar size={10} className="text-sky-500" />
            <span>Updated: <strong className="text-slate-400 font-semibold">{repo.lastUpdated}</strong></span>
          </div>

        </div>

        {/* Action Controls */}
        <div className="pt-4 border-t border-slate-900/60 grid grid-cols-1 sm:grid-cols-3 gap-2">
          
          <a 
            href={repo.githubURL || '#'} 
            target="_blank" 
            rel="noreferrer"
            className="px-4 py-2 text-center text-[10px] font-mono font-bold tracking-widest uppercase bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-sky-500/30 text-slate-300 hover:text-white rounded-xl transition-all flex items-center justify-center gap-1.5"
            aria-label={`View ${repo.name} repository on GitHub`}
          >
            <Github size={11} />
            <span>GitHub</span>
          </a>

          {repo.liveDemoURL ? (
            <a 
              href={repo.liveDemoURL} 
              target="_blank" 
              rel="noreferrer"
              className="px-4 py-2 text-center text-[10px] font-mono font-extrabold tracking-widest uppercase bg-sky-500 hover:bg-sky-400 text-slate-950 rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md hover:shadow-[0_0_12px_rgba(56,189,248,0.3)]"
              aria-label={`Launch ${repo.name} live production application`}
            >
              <span>Demo</span>
              <ExternalLink size={10} />
            </a>
          ) : (
            <span 
              className="px-4 py-2 rounded-xl text-center text-[10px] font-mono font-bold bg-slate-900/30 text-slate-600 border border-slate-850/40 select-none cursor-not-allowed inline-flex items-center justify-center gap-1.5"
              title="Live Demo not configured"
              aria-hidden="true"
            >
              <span>Demo</span>
            </span>
          )}

          <span 
            className="px-4 py-2 rounded-xl text-center text-[10px] font-mono font-bold bg-slate-950/40 border border-slate-850 text-slate-500 hover:text-sky-400 hover:border-sky-500/20 transition-all select-none cursor-not-allowed inline-flex items-center justify-center gap-1.5"
            title="Details view locked"
            aria-hidden="true"
          >
            <Info size={11} />
            <span>Details</span>
          </span>

        </div>

      </div>

    </motion.div>
  );
}
