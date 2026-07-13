import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Github, ExternalLink, ArrowRight, Eye, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/**
 * Reusable premium FeaturedProjectCard.
 * Combines high-fidelity glassmorphic cards, image hover zoom, status badges,
 * wrap-around tech badges, and three actions (GitHub, Live Demo, and Details).
 */
export default function FeaturedProjectCard({ project, index = 0 }) {
  const { t } = useLanguage();

  // Color mappings for the status badge
  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
      case 'in progress':
      case 'inprogress':
        return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
      case 'coming soon':
      case 'planned':
      default:
        return 'bg-sky-500/10 text-sky-400 border-sky-500/30';
    }
  };

  const getStatusLabelKey = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return 'home.projects.statusCompleted';
      case 'in progress':
      case 'inprogress':
        return 'home.projects.statusInProgress';
      case 'coming soon':
      case 'planned':
      default:
        return 'home.projects.statusPlanned';
    }
  };

  const fallbackImage = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=60';
  const displayImage = project.screenshots && project.screenshots[0] ? project.screenshots[0] : fallbackImage;

  return (
    <motion.div
      id={`featured-project-card-${project.id || index}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ 
        y: -8,
        transition: { duration: 0.3, ease: 'easeOut' }
      }}
      className="group relative flex flex-col justify-between h-full rounded-2xl border border-slate-800/80 bg-slate-900/35 dark:bg-slate-950/35 backdrop-blur-md overflow-hidden hover:border-sky-500/40 hover:shadow-[0_20px_40px_-15px_rgba(56,189,248,0.25)] transition-all duration-500"
    >
      {/* Upper Segment: Visual Thumbnail + Info */}
      <div className="relative">
        {/* Project Thumbnail Image Container */}
        <div className="relative aspect-video w-full overflow-hidden bg-slate-950 border-b border-slate-800/60">
          <img
            src={displayImage}
            alt={project.title || 'Project preview'}
            loading="lazy"
            className="w-full h-full object-cover opacity-70 group-hover:opacity-85 group-hover:scale-[1.05] transition-all duration-700 ease-out"
            referrerPolicy="no-referrer"
          />
          {/* Ambient gradient layer over thumbnail */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-60" />

          {/* Top Status & Category Row on Image */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none z-10">
            {/* Category badge */}
            <span className="text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md text-slate-300 border border-slate-800">
              {project.category || 'Development'}
            </span>

            {/* Status badge */}
            <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border backdrop-blur-md ${getStatusColor(project.projectStatus)}`}>
              {t(getStatusLabelKey(project.projectStatus)) || project.projectStatus}
            </span>
          </div>
        </div>

        {/* Info Block */}
        <div className="p-6 space-y-4">
          <h3 className="text-xl font-sans font-extrabold tracking-tight text-slate-100 group-hover:text-white transition-colors duration-300">
            {project.title}
          </h3>

          <p className="text-xs sm:text-[13px] font-mono text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors duration-300 h-12 overflow-hidden line-clamp-2">
            {project.description}
          </p>

          {/* Technology Badges Wrapper */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.technologies?.map((tech) => (
              <span
                key={tech}
                className="text-[10px] font-mono font-medium px-2.5 py-0.5 rounded bg-slate-950/60 text-slate-400 border border-slate-800 group-hover:border-sky-500/10 group-hover:text-sky-300/90 transition-colors duration-500"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons Row */}
      <div className="p-6 pt-0 mt-auto border-t border-slate-800/60 flex flex-col gap-3">
        <div className="grid grid-cols-3 gap-2 pt-4">
          {/* GitHub action */}
          <a
            href={project.githubURL || '#'}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-800 bg-slate-950/30 hover:bg-slate-900/60 hover:border-slate-700 text-slate-400 hover:text-white font-mono text-[10px] sm:text-xs tracking-wider uppercase transition-all duration-300"
            aria-label={`View ${project.title} on GitHub`}
          >
            <Github size={14} />
            <span>{t('home.projects.btnGithub')}</span>
          </a>

          {/* Live Demo action */}
          <a
            href={project.liveDemoURL || '#'}
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-800 bg-slate-950/30 hover:bg-slate-900/60 hover:border-slate-700 text-slate-400 hover:text-sky-400 font-mono text-[10px] sm:text-xs tracking-wider uppercase transition-all duration-300"
            aria-label={`View ${project.title} Live Demo`}
          >
            <ExternalLink size={14} />
            <span>{t('home.projects.btnLive')}</span>
          </a>

          {/* Details Page Link action */}
          <Link
            to={`/projects/${project.slug}`}
            className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-sky-500/20 bg-sky-500/5 hover:bg-sky-500/15 hover:border-sky-500/40 text-sky-400 hover:text-sky-300 font-mono text-[10px] sm:text-xs font-bold tracking-wider uppercase transition-all duration-300"
            aria-label={`View details page for ${project.title}`}
          >
            <Info size={14} />
            <span>{t('home.projects.btnDetails')}</span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
