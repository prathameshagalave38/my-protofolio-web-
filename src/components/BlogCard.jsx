import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, ArrowUpRight, BookOpen } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/**
 * Premium Reusable Blog Card.
 * Adheres to standard UI guidelines: Glassmorphism, Rounded corners,
 * soft shadows, hover elevation, image zooms, and customizable transitions.
 */
export default function BlogCard({ post, index = 0 }) {
  const { t } = useLanguage();

  const fallbackImage = 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&auto=format&fit=crop&q=60';
  const displayImage = post.thumbnail || fallbackImage;

  return (
    <motion.article
      id={`blog-card-${post.id || index}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ 
        y: -6,
        transition: { duration: 0.3, ease: 'easeOut' }
      }}
      className="group relative flex flex-col justify-between h-full rounded-2xl border border-slate-800/80 bg-slate-900/35 dark:bg-slate-950/35 backdrop-blur-md overflow-hidden hover:border-indigo-500/40 hover:shadow-[0_20px_40px_-15px_rgba(99,102,241,0.25)] transition-all duration-500 select-none"
    >
      {/* Decorative ambient subtle glow */}
      <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-indigo-500/5 blur-xl pointer-events-none group-hover:bg-indigo-500/10 transition-colors" />

      <div>
        {/* Blog Thumbnail Image Container */}
        <div className="relative aspect-video w-full overflow-hidden bg-slate-950 border-b border-slate-800/60">
          <img
            src={displayImage}
            alt={post.title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-65 group-hover:opacity-85 group-hover:scale-[1.05] transition-all duration-750 ease-out"
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent opacity-50" />
          
          {/* Category overlay */}
          <div className="absolute top-3 left-3 pointer-events-none z-10">
            <span className="text-[10px] font-mono tracking-widest uppercase px-2.5 py-1 rounded bg-slate-950/80 text-indigo-400 border border-slate-800/80 shadow-md">
              {post.category || 'Tutorial'}
            </span>
          </div>
        </div>

        {/* Content Box */}
        <div className="p-6 space-y-4">
          {/* Metadata Row: Date & Reading Time */}
          <div className="flex items-center gap-4 text-[10px] sm:text-xs font-mono text-slate-500">
            <span className="flex items-center gap-1.5">
              <Calendar size={12} className="text-slate-600" />
              {post.date}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
            <span className="flex items-center gap-1.5">
              <Clock size={12} className="text-slate-600" />
              {post.readTime}
            </span>
          </div>

          {/* Post Title */}
          <h3 className="text-lg font-sans font-extrabold tracking-tight text-slate-100 group-hover:text-white transition-colors duration-300 line-clamp-2 leading-tight">
            <Link to={`/blog/${post.slug}`} className="hover:underline">
              {post.title}
            </Link>
          </h3>

          {/* Post Description */}
          <p className="text-xs sm:text-[13px] font-mono text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors duration-300 line-clamp-3">
            {post.shortDescription}
          </p>

          {/* Post Tags */}
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {post.tags.map(tag => (
                <span 
                  key={tag}
                  className="text-[9px] font-mono bg-slate-950/60 border border-slate-900 px-2 py-0.5 rounded text-slate-400 hover:text-indigo-400 hover:border-indigo-500/20 transition-all select-none"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Read More Footer Button */}
      <div className="p-6 pt-0 mt-auto border-t border-slate-800/40 flex items-center justify-between">
        <Link
          to={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-slate-400 hover:text-indigo-400 group-hover:translate-x-1 transition-all duration-300 mt-4"
          aria-label={`Read article: ${post.title}`}
        >
          <BookOpen size={12} />
          <span>{t('global.readMore') || 'Read More'}</span>
          <ArrowUpRight size={13} className="opacity-65" />
        </Link>
      </div>

    </motion.article>
  );
}
