import { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { toast, Toaster } from 'react-hot-toast';
import { 
  Search, SlidersHorizontal, ArrowUpDown, BookOpen, Clock, Calendar, 
  Sparkles, Award, Terminal, User, FolderOpen, X, ChevronRight, Mail, 
  LayoutGrid, ArrowUpRight, BookOpenCheck, Flame, RefreshCw, Star
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { blogData, blogCategories, blogStats, authorProfile } from '../data/blog';
import BlogCard from '../components/BlogCard';
import PageContainer from '../components/PageContainer';
import AnimatedContainer from '../components/AnimatedContainer';
import GradientBackground from '../components/GradientBackground';
import Button from '../components/Button';

export default function Blog() {
  const { t } = useLanguage();
  
  // State variables for robust filtering, searching and sorting
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortOption, setSortOption] = useState('newest');
  const [emailInput, setEmailInput] = useState('');
  const [isSubmittingNewsletter, setIsSubmittingNewsletter] = useState(false);

  // Extract featured post
  const featuredPost = useMemo(() => {
    return blogData.find(post => post.featured) || blogData[0];
  }, []);

  // Filter and Sort Logic Engine
  const filteredAndSortedPosts = useMemo(() => {
    return blogData
      .filter(post => {
        // Match Search Query
        const query = searchQuery.toLowerCase().trim();
        if (query) {
          const matchesSearch = 
            post.title.toLowerCase().includes(query) ||
            post.shortDescription.toLowerCase().includes(query) ||
            post.category.toLowerCase().includes(query) ||
            post.tags.some(t => t.toLowerCase().includes(query)) ||
            (post.subtitle && post.subtitle.toLowerCase().includes(query));
          
          if (!matchesSearch) return false;
        }

        // Match Category Chip
        if (activeCategory !== 'All') {
          if (post.category !== activeCategory) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortOption === 'newest') {
          return new Date(b.date) - new Date(a.date);
        }
        if (sortOption === 'oldest') {
          return new Date(a.date) - new Date(b.date);
        }
        if (sortOption === 'read-time') {
          return b.readingMinutesNum - a.readingMinutesNum;
        }
        if (sortOption === 'az') {
          return a.title.localeCompare(b.title);
        }
        if (sortOption === 'featured-first') {
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          return new Date(b.date) - new Date(a.date);
        }
        return 0;
      });
  }, [searchQuery, activeCategory, sortOption]);

  const totalFilteredCount = filteredAndSortedPosts.length;

  // Newsletter subscription submission mock handler
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!emailInput.trim()) return;

    setIsSubmittingNewsletter(true);
    
    setTimeout(() => {
      toast.success(
        (t) => (
          <span className="font-mono text-xs">
            🎉 Subscribed: <strong className="text-indigo-400">{emailInput}</strong>. Full headless CMS notification loops will be connected later!
          </span>
        ),
        { duration: 4500, style: { background: '#020617', color: '#f8fafc', border: '1px solid #1e1b4b' } }
      );
      setEmailInput('');
      setIsSubmittingNewsletter(false);
    }, 1200);
  };

  return (
    <div className="relative min-h-screen text-slate-800 dark:text-slate-100 overflow-hidden">
      <GradientBackground />
      <Toaster position="bottom-right" reverseOrder={false} />

      {/* SEO Optimization Header metadata */}
      <Helmet>
        <title>{t('nav.blog') || 'Technical Blog'} | Prathamesh Agalave</title>
        <meta name="description" content="Read articles, software development insights, FastAPI backend architectures, React 19 tutorial reviews, and AI Agent guidelines by Prathamesh." />
        <meta name="keywords" content="Technical Blog, React 19, FastAPI Microservices, AI Agents, Python programming, Computer Engineering" />
        <meta property="og:title" content={`${authorProfile.name}'s Technical Publication`} />
        <meta property="og:description" content="Sharing programming journeys, system architectures, and deep developer tutorials." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://prathameshagalave.vercel.app/blog" />
        <link rel="canonical" href="https://prathameshagalave.vercel.app/blog" />
      </Helmet>

      <PageContainer id="blog-page-container" className="space-y-16 py-12">
        
        {/* ==================== 1. PAGE BANNER ==================== */}
        <AnimatedContainer delay={0.1} direction="up">
          <div className="relative rounded-3xl p-8 sm:p-12 md:p-16 overflow-hidden border border-slate-800 bg-slate-950/40 backdrop-blur-md text-center max-w-5xl mx-auto shadow-2xl">
            {/* Soft backdrop glow lights */}
            <div className="absolute -top-16 -right-16 w-60 h-60 rounded-full bg-indigo-500/10 blur-[80px] pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-60 h-60 rounded-full bg-purple-500/10 blur-[80px] pointer-events-none" />
            
            <div className="relative space-y-5 max-w-3xl mx-auto">
              <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-indigo-400 font-extrabold px-3.5 py-1 bg-indigo-950/40 border border-indigo-500/20 rounded-full inline-block select-none">
                Insights & Chronicles
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-sans font-black tracking-tight bg-gradient-to-r from-slate-100 via-indigo-400 to-sky-300 bg-clip-text text-transparent">
                Technical Blog
              </h1>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-sans max-w-2xl mx-auto font-medium">
                Sharing my learning journey, programming knowledge, project experiences, and thoughts on modern software development. Architected to support Markdown & headless API sourcing.
              </p>
            </div>
          </div>
        </AnimatedContainer>

        {/* ==================== 2. FEATURED ARTICLE BANNER ==================== */}
        {featuredPost && (
          <AnimatedContainer delay={0.15} direction="up" className="max-w-5xl mx-auto">
            <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-gradient-to-br from-slate-950 to-slate-900/50 p-6 md:p-8 shadow-xl flex flex-col lg:flex-row gap-6 items-center text-left group hover:border-indigo-500/20 transition-all duration-300">
              
              {/* Backlight visual */}
              <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-indigo-500/5 blur-[80px] pointer-events-none group-hover:bg-indigo-500/10 transition-colors" />

              {/* Cover image placeholder */}
              <div className="w-full lg:w-[45%] aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-slate-900 relative shadow-inner">
                <img 
                  src={featuredPost.thumbnail} 
                  alt={`Cover design for featured article: ${featuredPost.title}`}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-85 group-hover:scale-102 transition-all duration-750"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />
                
                {/* Float tags */}
                <div className="absolute top-3 left-3 flex gap-1.5 z-10">
                  <span className="text-[9px] font-mono font-black uppercase tracking-wider bg-slate-950/95 text-indigo-400 border border-indigo-500/25 px-2.5 py-0.5 rounded backdrop-blur-md">
                    {featuredPost.category}
                  </span>
                  <span className="text-[9px] font-mono font-black uppercase tracking-wider bg-slate-950/95 text-amber-400 border border-amber-500/25 px-2.5 py-0.5 rounded backdrop-blur-md flex items-center gap-1">
                    <Flame size={10} className="text-amber-400 animate-pulse" />
                    Featured Article
                  </span>
                </div>
              </div>

              {/* Details column */}
              <div className="w-full lg:w-[55%] space-y-4 flex flex-col justify-between h-full">
                <div className="space-y-3">
                  
                  {/* Category marker row */}
                  <div className="flex items-center justify-between text-slate-500 font-mono text-[9px] uppercase tracking-widest">
                    <div className="flex items-center gap-1.5 text-indigo-400 font-extrabold">
                      <Sparkles size={11} className="animate-pulse text-indigo-400" />
                      <span>Headline Publication</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={10} className="text-slate-500" />
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-sans font-black tracking-tight text-slate-100 group-hover:text-indigo-400 transition-colors duration-300 leading-tight">
                    <Link to={`/blog/${featuredPost.slug}`}>
                      {featuredPost.title}
                    </Link>
                  </h3>

                  {/* Short description */}
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans font-medium line-clamp-3">
                    {featuredPost.shortDescription}
                  </p>

                  {/* Author profile block */}
                  <div className="flex items-center gap-3 pt-1">
                    <div className="w-7 h-7 rounded-lg border border-slate-800 overflow-hidden bg-slate-900">
                      <img 
                        src={featuredPost.authorAvatar || authorProfile.avatarUrl} 
                        alt={featuredPost.author} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="text-left">
                      <p className="text-xs font-sans font-bold text-slate-200">{featuredPost.author}</p>
                      <p className="text-[10px] font-mono text-slate-500">{featuredPost.date} • Updated</p>
                    </div>
                  </div>

                </div>

                {/* CTA action button */}
                <div className="pt-4 border-t border-slate-900/60 flex flex-wrap gap-2">
                  <Link to={`/blog/${featuredPost.slug}`} className="w-full sm:w-auto">
                    <Button variant="primary" size="sm" icon={BookOpen} className="w-full text-xs font-bold font-mono">
                      Read Article
                    </Button>
                  </Link>
                </div>

              </div>

            </div>
          </AnimatedContainer>
        )}

        {/* ==================== 3. BLOG STATISTICS OVERVIEW ==================== */}
        <AnimatedContainer delay={0.2} direction="up" className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            
            {/* Stat Item 1 */}
            <div className="p-4 rounded-2xl bg-slate-900/30 border border-slate-850/60 backdrop-blur-sm text-left flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500/50 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
              <div className="flex items-center justify-between text-indigo-400">
                <BookOpenCheck size={16} className="opacity-75" />
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Indexed</span>
              </div>
              <div className="mt-3">
                <span className="font-sans font-black text-2xl sm:text-3xl text-slate-100">{blogStats.totalPublished}</span>
                <p className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase mt-1">
                  Articles Published
                </p>
              </div>
            </div>

            {/* Stat Item 2 */}
            <div className="p-4 rounded-2xl bg-slate-900/30 border border-slate-850/60 backdrop-blur-sm text-left flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-sky-500/50 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
              <div className="flex items-center justify-between text-sky-400">
                <Terminal size={16} className="opacity-75" />
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Diverse</span>
              </div>
              <div className="mt-3">
                <span className="font-sans font-black text-2xl sm:text-3xl text-slate-100">{blogStats.totalCategories}</span>
                <p className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase mt-1">
                  Topic Categories
                </p>
              </div>
            </div>

            {/* Stat Item 3 */}
            <div className="p-4 rounded-2xl bg-slate-900/30 border border-slate-850/60 backdrop-blur-sm text-left flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500/50 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
              <div className="flex items-center justify-between text-emerald-400">
                <Clock size={16} className="opacity-75" />
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Read Time</span>
              </div>
              <div className="mt-3">
                <span className="font-sans font-black text-2xl sm:text-3xl text-slate-100">{blogStats.estimatedReadingMinutes}m</span>
                <p className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase mt-1">
                  Total Read Time
                </p>
              </div>
            </div>

            {/* Stat Item 4 */}
            <div className="p-4 rounded-2xl bg-slate-900/30 border border-slate-850/60 backdrop-blur-sm text-left flex flex-col justify-between relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-amber-500/50 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
              <div className="flex items-center justify-between text-amber-400">
                <Star size={16} className="opacity-75" />
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Curated</span>
              </div>
              <div className="mt-3">
                <span className="font-sans font-black text-2xl sm:text-3xl text-slate-100">{blogStats.featuredCount}</span>
                <p className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase mt-1">
                  Featured Article
                </p>
              </div>
            </div>

          </div>
        </AnimatedContainer>

        {/* ==================== 4. SEARCH & FILTER TOOLBAR ==================== */}
        <AnimatedContainer delay={0.25} direction="up" className="max-w-5xl mx-auto space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-center justify-between p-3.5 rounded-2xl bg-slate-950/40 border border-slate-850 backdrop-blur-md shadow-lg">
            
            {/* Instant Search Input */}
            <div className="relative w-full md:flex-1">
              <span className="absolute inset-y-0 left-4 flex items-center text-slate-500">
                <Search size={16} />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles by title, keywords, tags, category..."
                className="w-full pl-11 pr-10 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-indigo-500/50 focus:outline-none text-xs sm:text-sm transition-all text-slate-100 placeholder-slate-500 font-mono shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-white transition-colors"
                  aria-label="Clear article search query"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Sorting Select Option Dropdown */}
            <div className="flex items-center gap-2.5 w-full md:w-auto">
              <div className="relative w-full md:w-48">
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="w-full pl-3 pr-10 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs font-mono focus:border-indigo-500/50 focus:outline-none transition-all appearance-none cursor-pointer text-left"
                >
                  <option value="newest">Newest First</option>
                  <option value="oldest">Oldest First</option>
                  <option value="read-time">Reading Time</option>
                  <option value="az">Title (A – Z)</option>
                  <option value="featured-first">Featured First</option>
                </select>
                <span className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-500">
                  <ArrowUpDown size={12} />
                </span>
              </div>
            </div>

          </div>

          {/* Horizontal category chips wrapper */}
          <div className="flex flex-wrap gap-2 justify-start max-h-24 overflow-y-auto pr-1 py-0.5 scroll-thin">
            {blogCategories.map(cat => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all border cursor-pointer select-none ${
                    isActive 
                      ? 'bg-indigo-500 border-indigo-400 text-slate-950 font-extrabold shadow-sm' 
                      : 'bg-slate-950/60 border-slate-850 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </AnimatedContainer>

        {/* ==================== 5. ARTICLES GRID DISPLAY ==================== */}
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="popLayout">
            {totalFilteredCount > 0 ? (
              <motion.div 
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
              >
                {filteredAndSortedPosts.map((post, index) => (
                  <motion.div
                    key={post.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.35 }}
                  >
                    <BlogCard post={post} index={index} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              /* Premium Accessible Empty State */
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="py-16 px-6 text-center space-y-6 max-w-lg mx-auto rounded-3xl border border-dashed border-slate-800 bg-slate-950/20 backdrop-blur-sm shadow-xl"
              >
                <div className="inline-flex p-5 rounded-full bg-slate-900 text-indigo-500 border border-slate-850 animate-pulse">
                  <FolderOpen size={36} />
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-xl font-sans font-black text-slate-200 tracking-tight">
                    No articles found
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 font-mono max-w-md mx-auto leading-relaxed">
                    We crawled all published manuscripts and couldn't match any articles satisfying your active category chip and search parameters.
                  </p>
                </div>

                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('All');
                    setSortOption('newest');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-indigo-500/30 text-indigo-400 hover:text-white text-xs font-mono font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-1.5 mx-auto"
                  aria-label="Reset blog page filters"
                >
                  <RefreshCw size={11} />
                  <span>Reset Listing</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ==================== 6. FUTURE READY NEWSLETTER ==================== */}
        <AnimatedContainer delay={0.3} direction="up" className="max-w-5xl mx-auto">
          <div className="relative rounded-3xl p-6 sm:p-8 md:p-12 overflow-hidden border border-slate-850 bg-slate-950/30 backdrop-blur-sm text-left shadow-xl max-w-4xl mx-auto flex flex-col md:flex-row gap-6 md:items-center justify-between">
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/5 blur-[40px] pointer-events-none" />
            
            <div className="space-y-2 max-w-md">
              <h3 className="text-lg sm:text-xl font-sans font-black text-slate-100 tracking-tight flex items-center gap-2">
                <Mail size={18} className="text-indigo-400" />
                Subscribe to Technical Updates
              </h3>
              <p className="text-xs sm:text-[13px] text-slate-400 font-mono leading-relaxed">
                Receive modular system breakdowns, FastAPI code snippets, and React micro-architecture reviews directly in your inbox. No spam. Unsubscribe anytime.
              </p>
            </div>

            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2 w-full md:w-auto md:min-w-[320px]">
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Enter developer email address..."
                className="flex-grow px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm font-mono text-slate-100 placeholder-slate-500 focus:border-indigo-500/50 focus:outline-none transition-all shadow-inner"
              />
              <button
                type="submit"
                disabled={isSubmittingNewsletter}
                className="px-5 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-slate-950 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shadow-md hover:shadow-indigo-500/10"
              >
                {isSubmittingNewsletter ? (
                  <>
                    <RefreshCw size={14} className="animate-spin" />
                    <span>Adding...</span>
                  </>
                ) : (
                  <>
                    <span>Subscribe</span>
                    <ChevronRight size={14} />
                  </>
                )}
              </button>
            </form>

          </div>
        </AnimatedContainer>

        {/* ==================== 7. GENERAL PORTFOLIO CTA ==================== */}
        <AnimatedContainer delay={0.35} direction="up" className="max-w-5xl mx-auto">
          <div className="relative rounded-3xl p-8 sm:p-12 md:p-16 overflow-hidden border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900/60 text-center shadow-2xl">
            {/* Background lighting */}
            <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-indigo-500/10 blur-[80px] pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-purple-500/10 blur-[80px] pointer-events-none" />
            
            <div className="relative space-y-6 max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-sans font-black tracking-tight text-slate-100">
                Want to see what I build?
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-mono max-w-lg mx-auto">
                Explore real, deployed web systems, machine learning utilities, and extensive backend boils compiled in my complete dynamic project directory.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
                <Link to="/projects" className="w-full sm:w-auto">
                  <Button variant="primary" size="lg" icon={LayoutGrid} className="w-full text-xs font-bold font-mono">
                    View Projects
                  </Button>
                </Link>
                <Link to="/contact" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" icon={Mail} className="w-full text-xs font-bold font-mono text-slate-300 hover:text-white">
                    Contact Me
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </AnimatedContainer>

      </PageContainer>
    </div>
  );
}
