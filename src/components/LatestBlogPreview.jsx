import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { blogData } from '../data/blog';
import BlogCard from './BlogCard';

export default function LatestBlogPreview() {
  const { t } = useLanguage();

  // Show only the 3 most recent articles
  const previewPosts = blogData.slice(0, 3);

  return (
    <section 
      id="latest-blog-preview" 
      className="relative py-24 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto overflow-hidden border-t border-slate-900/60"
    >
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 left-1/4 w-[450px] h-[350px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[300px] bg-sky-500/5 blur-[130px] rounded-full pointer-events-none" />

      {/* Section Heading */}
      <div className="relative text-center max-w-3xl mx-auto mb-16 space-y-3 z-10">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-xs sm:text-sm font-mono font-bold tracking-widest text-indigo-400 uppercase"
        >
          // KNOWLEDGE SHARE PREVIEW
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-indigo-300 pb-1"
        >
          {t('home.blog.title')}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2 }}
          className="text-xs sm:text-sm text-slate-400 font-mono leading-relaxed max-w-2xl mx-auto"
        >
          {t('home.blog.subtitle')}
        </motion.p>
      </div>

      {/* Blog Cards Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
        {previewPosts.map((post, idx) => (
          <BlogCard key={post.id || idx} post={post} index={idx} />
        ))}
      </div>

      {/* View All Articles CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="flex justify-center mt-16 z-20 relative"
      >
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link
            to="/blog"
            className="flex items-center gap-2.5 px-8 py-4 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-900/90 hover:border-indigo-500/45 text-slate-200 hover:text-indigo-400 font-mono text-[11px] sm:text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-lg shadow-indigo-500/5 hover:shadow-indigo-500/15 cursor-pointer focus:outline-none"
            aria-label="View all technical articles"
          >
            <BookOpen size={14} />
            <span>{t('home.blog.viewAll')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
