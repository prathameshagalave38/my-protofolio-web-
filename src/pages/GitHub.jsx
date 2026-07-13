import { useState, useMemo, useRef, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Search, SlidersHorizontal, ArrowUpDown, FolderOpen, X, Sparkles, Cpu, Terminal, 
  Layers, Clock, Mail, FileText, ChevronDown, Check, Eye, Github, ExternalLink, 
  AlertTriangle, Filter, Trash2, ArrowRight, LayoutGrid, CheckCircle, MapPin, 
  Link as LinkIcon, Calendar, Users, FolderPlus, GitPullRequest, Package, BookOpen, 
  Star, GitFork, Award, RefreshCw, Zap
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { 
  githubProfile, 
  githubRepositories, 
  openSourceGoals, 
  languagesAndTechsList 
} from '../data/github';
import RepositoryCard from '../components/RepositoryCard';
import FeaturedRepositoryCard from '../components/FeaturedRepositoryCard';
import Button from '../components/Button';
import PageContainer from '../components/PageContainer';
import AnimatedContainer from '../components/AnimatedContainer';
import GradientBackground from '../components/GradientBackground';

// Map icon names to components for dynamic roadmap rendering
const roadmapIconMap = {
  FolderPlus,
  GitPullRequest,
  Package,
  Sparkles,
  BookOpen,
  Users
};

// Elegant scroll-triggered counter that triggers exactly once when in view
function ScrollCounter({ value, duration = 1200 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  useEffect(() => {
    if (!isInView) return;
    
    let startTimestamp = null;
    const end = parseInt(value, 10);
    if (isNaN(end) || end <= 0) {
      setCount(value);
      return;
    }

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    window.requestAnimationFrame(step);
  }, [value, duration, isInView]);

  return <span ref={ref} className="font-sans font-black text-2xl sm:text-3xl text-slate-100">{count}</span>;
}

export default function GitHub() {
  const { t } = useLanguage();
  
  // State for search and filters
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [sortOption, setSortOption] = useState('featured');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Available filter options derived from data
  const filterCategories = useMemo(() => {
    const categories = new Set(githubRepositories.map(r => r.category).filter(Boolean));
    return ['All', ...Array.from(categories).sort()];
  }, []);

  // Filter and Sort Engine
  const filteredAndSortedRepos = useMemo(() => {
    return githubRepositories
      .filter(repo => {
        // Search filter matching against name, technologies, primaryLanguage, description, category
        const query = searchQuery.toLowerCase().trim();
        if (query) {
          const matchesSearch = 
            repo.name.toLowerCase().includes(query) ||
            repo.description.toLowerCase().includes(query) ||
            repo.primaryLanguage.toLowerCase().includes(query) ||
            repo.technologies.some(tech => tech.toLowerCase().includes(query)) ||
            (repo.category && repo.category.toLowerCase().includes(query));
          
          if (!matchesSearch) return false;
        }

        // Category tab filter
        if (activeFilter !== 'All') {
          if (repo.category !== activeFilter) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (sortOption === 'featured') {
          if (a.isFeatured && !b.isFeatured) return -1;
          if (!a.isFeatured && b.isFeatured) return 1;
          return b.lastUpdated.localeCompare(a.lastUpdated);
        }
        if (sortOption === 'newest') {
          return b.lastUpdated.localeCompare(a.lastUpdated);
        }
        if (sortOption === 'oldest') {
          return a.lastUpdated.localeCompare(b.lastUpdated);
        }
        if (sortOption === 'az') {
          return a.name.localeCompare(b.name);
        }
        if (sortOption === 'recently-updated') {
          return b.lastUpdated.localeCompare(a.lastUpdated);
        }
        return 0;
      });
  }, [searchQuery, activeFilter, sortOption]);

  // Extract Featured Repos
  const featuredRepos = useMemo(() => {
    return githubRepositories.filter(r => r.isFeatured);
  }, []);

  // Structural Schema.org SEO Structured Data
  const seoStructuredData = useMemo(() => {
    return {
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      "name": `${githubProfile.name} - GitHub Portfolio`,
      "description": "Developer statistics, contribution graph simulations, and advanced repositories index.",
      "url": "https://prathameshagalave.vercel.app/github",
      "mainEntity": {
        "@type": "Person",
        "name": githubProfile.name,
        "alternateName": githubProfile.username,
        "description": githubProfile.bio,
        "knowsAbout": languagesAndTechsList.map(item => item.name)
      }
    };
  }, []);

  const totalFilteredCount = filteredAndSortedRepos.length;

  return (
    <div className="relative min-h-screen text-slate-800 dark:text-slate-100 overflow-hidden">
      <GradientBackground />

      {/* SEO Helmet metadata */}
      <Helmet>
        <title>{t('nav.github') || 'GitHub Portfolio'} | Prathamesh Agalave</title>
        <meta name="description" content="Explore my open source repositories, developer stats, coding activity calendars, and system Boilers built in Python and JavaScript." />
        <meta name="keywords" content="GitHub, Portfolios, React, Python, Codebase Showcase, Open Source Development" />
        <meta property="og:title" content={`${githubProfile.name} (@${githubProfile.username}) - Developer Overview`} />
        <meta property="og:description" content="A premium repository indexer and developer activity display." />
        <meta property="og:type" content="profile" />
        <meta property="og:url" content="https://prathameshagalave.vercel.app/github" />
        <meta property="og:image" content={githubProfile.avatarUrl} />
        <link rel="canonical" href="https://prathameshagalave.vercel.app/github" />
        <script type="application/ld+json">
          {JSON.stringify(seoStructuredData)}
        </script>
      </Helmet>

      <PageContainer id="github-portfolio-container" className="space-y-16 py-12">
        
        {/* ==================== 1. PAGE BANNER ==================== */}
        <AnimatedContainer delay={0.1} direction="up">
          <div className="relative rounded-3xl p-8 sm:p-12 md:p-16 overflow-hidden border border-slate-800 bg-slate-950/40 backdrop-blur-md text-center max-w-5xl mx-auto shadow-2xl">
            {/* Soft lights */}
            <div className="absolute -top-16 -right-16 w-60 h-60 rounded-full bg-sky-500/10 blur-[80px] pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-60 h-60 rounded-full bg-indigo-500/10 blur-[80px] pointer-events-none" />
            
            <div className="relative space-y-5 max-w-3xl mx-auto">
              <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-sky-400 font-extrabold px-3.5 py-1 bg-sky-950/40 border border-sky-500/20 rounded-full inline-block select-none">
                Development Core
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-sans font-black tracking-tight bg-gradient-to-r from-slate-100 via-sky-400 to-indigo-300 bg-clip-text text-transparent">
                GitHub Portfolio
              </h1>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-sans max-w-2xl mx-auto font-medium">
                Explore my repositories, coding journey, technologies, and open-source development work. Seamlessly architected for dynamic REST synchronization.
              </p>
            </div>
          </div>
        </AnimatedContainer>

        {/* ==================== 2. PROFILE OVERVIEW AND STATISTICS ==================== */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Profile Card Left-Side Column */}
          <AnimatedContainer delay={0.15} direction="up" className="lg:col-span-1">
            <div className="relative p-6 rounded-3xl border border-slate-850 bg-slate-950/40 backdrop-blur-md h-full flex flex-col justify-between overflow-hidden shadow-xl text-left group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 blur-[40px] pointer-events-none" />
              
              <div className="space-y-6">
                {/* Profile Image & Handle */}
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-inner group-hover:border-sky-500/30 transition-colors">
                    <img 
                      src={githubProfile.avatarUrl} 
                      alt={`${githubProfile.name} GitHub avatar placeholder`} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    />
                  </div>
                  <div>
                    <h2 className="text-base sm:text-lg font-sans font-black text-slate-100 tracking-tight leading-snug">
                      {githubProfile.name}
                    </h2>
                    <a 
                      href={`https://github.com/${githubProfile.username}`} 
                      target="_blank" 
                      rel="noreferrer"
                      className="text-xs font-mono text-sky-400 hover:underline flex items-center gap-1 mt-0.5 outline-none focus-visible:ring-1 focus-visible:ring-sky-500 rounded"
                    >
                      @{githubProfile.username}
                      <ExternalLink size={10} />
                    </a>
                  </div>
                </div>

                {/* Professional Bio */}
                <p className="text-xs text-slate-400 font-mono leading-relaxed">
                  {githubProfile.bio}
                </p>

                {/* Locations / Metas */}
                <div className="space-y-2.5 pt-4 border-t border-slate-900 text-xs text-slate-400 font-mono">
                  <div className="flex items-center gap-2.5">
                    <MapPin size={12} className="text-sky-500" />
                    <span>{githubProfile.location}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <LinkIcon size={12} className="text-sky-500" />
                    <a 
                      href={githubProfile.website} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="hover:text-sky-400 hover:underline outline-none"
                    >
                      {githubProfile.websiteLabel}
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Calendar size={12} className="text-sky-500" />
                    <span>Joined: <strong>{githubProfile.joinedDate}</strong></span>
                  </div>
                </div>
              </div>

              {/* Followers following block summary */}
              <div className="pt-6 mt-6 border-t border-slate-900 grid grid-cols-3 gap-2 text-center">
                <div className="p-2 rounded-xl bg-slate-900/20 border border-slate-900/60">
                  <p className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">Followers</p>
                  <p className="text-base font-sans font-black text-slate-200 mt-1">{githubProfile.followersCount}</p>
                </div>
                <div className="p-2 rounded-xl bg-slate-900/20 border border-slate-900/60">
                  <p className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">Following</p>
                  <p className="text-base font-sans font-black text-slate-200 mt-1">{githubProfile.followingCount}</p>
                </div>
                <div className="p-2 rounded-xl bg-slate-900/20 border border-slate-900/60">
                  <p className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">Repos</p>
                  <p className="text-base font-sans font-black text-slate-200 mt-1">{githubProfile.repositoriesCount}</p>
                </div>
              </div>

            </div>
          </AnimatedContainer>

          {/* Animated Statistics Right-Side Columns */}
          <AnimatedContainer delay={0.2} direction="up" className="lg:col-span-2">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 h-full">
              
              {/* Stat 1: Public Repositories */}
              <div className="p-5 rounded-2xl bg-slate-900/30 border border-slate-850/60 backdrop-blur-sm text-left flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-sky-500/50 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
                <div className="flex items-center justify-between text-sky-400">
                  <Terminal size={18} className="opacity-75" />
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Stable</span>
                </div>
                <div className="mt-4">
                  <ScrollCounter value={githubProfile.repositoriesCount} />
                  <p className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase mt-1">
                    Public Repos
                  </p>
                </div>
              </div>

              {/* Stat 2: Commits Count */}
              <div className="p-5 rounded-2xl bg-slate-900/30 border border-slate-850/60 backdrop-blur-sm text-left flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500/50 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
                <div className="flex items-center justify-between text-emerald-400">
                  <CheckCircle size={18} className="opacity-75" />
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Tested</span>
                </div>
                <div className="mt-4">
                  <ScrollCounter value={githubProfile.commitsCount} />
                  <p className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase mt-1">
                    Total Commits
                  </p>
                </div>
              </div>

              {/* Stat 3: Star Counter */}
              <div className="p-5 rounded-2xl bg-slate-900/30 border border-slate-850/60 backdrop-blur-sm text-left flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-amber-500/50 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
                <div className="flex items-center justify-between text-amber-400">
                  <Star size={18} className="opacity-75" />
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Favorites</span>
                </div>
                <div className="mt-4">
                  <ScrollCounter value={githubProfile.starsCount} />
                  <p className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase mt-1">
                    Stars Earned
                  </p>
                </div>
              </div>

              {/* Stat 4: Contributions Volume */}
              <div className="p-5 rounded-2xl bg-slate-900/30 border border-slate-850/60 backdrop-blur-sm text-left flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500/50 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
                <div className="flex items-center justify-between text-indigo-400">
                  <Cpu size={18} className="opacity-75" />
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Activity</span>
                </div>
                <div className="mt-4">
                  <ScrollCounter value={githubProfile.contributionsCount} />
                  <p className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase mt-1">
                    Contributions
                  </p>
                </div>
              </div>

              {/* Stat 5: Pull Requests */}
              <div className="p-5 rounded-2xl bg-slate-900/30 border border-slate-850/60 backdrop-blur-sm text-left flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500/50 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
                <div className="flex items-center justify-between text-indigo-400">
                  <GitPullRequest size={18} className="opacity-75" />
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Placeholder</span>
                </div>
                <div className="mt-4">
                  <ScrollCounter value={githubProfile.pullRequestsCount} />
                  <p className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase mt-1">
                    Pull Requests
                  </p>
                </div>
              </div>

              {/* Stat 6: Issues Solved */}
              <div className="p-5 rounded-2xl bg-slate-900/30 border border-slate-850/60 backdrop-blur-sm text-left flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-red-500/50 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
                <div className="flex items-center justify-between text-red-400">
                  <AlertTriangle size={18} className="opacity-75" />
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Placeholder</span>
                </div>
                <div className="mt-4">
                  <ScrollCounter value={githubProfile.issuesCount} />
                  <p className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase mt-1">
                    Issues Opened
                  </p>
                </div>
              </div>

              {/* Stat 7: Active Streak */}
              <div className="p-5 rounded-2xl bg-slate-900/30 border border-slate-850/60 backdrop-blur-sm text-left flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-amber-500/50 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
                <div className="flex items-center justify-between text-amber-400">
                  <Zap size={18} className="opacity-75" />
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Placeholder</span>
                </div>
                <div className="mt-4">
                  <ScrollCounter value={githubProfile.contributionStreak} />
                  <p className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase mt-1">
                    Streak (Days)
                  </p>
                </div>
              </div>

              {/* Stat 8: Joined Profile Date */}
              <div className="p-5 rounded-2xl bg-slate-900/30 border border-slate-850/60 backdrop-blur-sm text-left flex flex-col justify-between relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-purple-500/50 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
                <div className="flex items-center justify-between text-purple-400">
                  <Award size={18} className="opacity-75" />
                  <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Security</span>
                </div>
                <div className="mt-4">
                  <span className="font-sans font-black text-sm text-slate-100 break-words block leading-snug">
                    {githubProfile.joinedDate}
                  </span>
                  <p className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase mt-2">
                    Joined Date
                  </p>
                </div>
              </div>

            </div>
          </AnimatedContainer>

        </div>

        {/* ==================== 3. CONTRIBUTION GRAPH CALENDAR HEATMAP ==================== */}
        <AnimatedContainer delay={0.25} direction="up" className="max-w-5xl mx-auto">
          <div className="p-6 rounded-3xl border border-slate-850 bg-slate-950/40 backdrop-blur-md space-y-4 text-left relative overflow-hidden shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-sans font-black text-slate-100 tracking-tight flex items-center gap-2">
                  <Clock size={16} className="text-sky-400" />
                  Contribution Heatmap Simulation
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  Simulated preview of daily commit volume. Fully prepared for instant REST API mapping.
                </p>
              </div>
              <div className="flex items-center gap-3 text-[10px] font-mono text-slate-500">
                <RefreshCw size={11} className="text-sky-500 animate-spin" />
                <span>API Grounding Active</span>
              </div>
            </div>

            {/* Scrolling grid calendar box */}
            <div className="w-full overflow-x-auto pb-2 pt-1 scroll-thin custom-scrollbar">
              <div className="flex gap-1.5 min-w-[720px] select-none">
                {githubProfile.activityWeeks.map((week, weekIdx) => (
                  <div key={weekIdx} className="flex flex-col gap-1">
                    {week.map((day, dayIdx) => {
                      // Define visual classes for heat grid boxes based on count value level
                      let gridBg = 'bg-slate-900 hover:bg-slate-850';
                      if (day.level === 1) gridBg = 'bg-emerald-950/60 hover:bg-emerald-900 text-emerald-400';
                      else if (day.level === 2) gridBg = 'bg-emerald-800/60 hover:bg-emerald-700 text-emerald-300';
                      else if (day.level === 3) gridBg = 'bg-emerald-600/70 hover:bg-emerald-500 text-emerald-200';
                      else if (day.level === 4) gridBg = 'bg-emerald-400 hover:bg-emerald-300 text-slate-950';

                      return (
                        <div
                          key={dayIdx}
                          className={`w-[11px] h-[11px] sm:w-[12px] sm:h-[12px] rounded-sm cursor-pointer transition-all ${gridBg}`}
                          title={`${day.count} contributions on day ${dayIdx + 1}, week ${weekIdx + 1}`}
                          aria-label={`${day.count} contributions`}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            {/* Heatmap Legend indicator footer */}
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 pt-3 border-t border-slate-900">
              <span>Learn, Build, Iterate constantly</span>
              <div className="flex items-center gap-1.5">
                <span>Less</span>
                <div className="w-3 h-3 rounded-sm bg-slate-900" />
                <div className="w-3 h-3 rounded-sm bg-emerald-950/60" />
                <div className="w-3 h-3 rounded-sm bg-emerald-800/60" />
                <div className="w-3 h-3 rounded-sm bg-emerald-600/70" />
                <div className="w-3 h-3 rounded-sm bg-emerald-400" />
                <span>More</span>
              </div>
            </div>

          </div>
        </AnimatedContainer>

        {/* ==================== 4. PREMIUM FEATURED REPOSITORIES SHOWCASE ==================== */}
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="text-left space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.2em] text-sky-400 font-extrabold">
              <Sparkles size={12} className="text-sky-400" />
              <span>Premium Repositories</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-sans font-black tracking-tight text-slate-100">
              Featured Codebases
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl font-mono">
              Curated architectural solutions built for optimal scalability and developer utility.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 pt-2">
            {featuredRepos.map(repo => (
              <FeaturedRepositoryCard key={repo.id} repo={repo} />
            ))}
          </div>
        </div>

        {/* ==================== 5. SEARCH & ADVANCED FILTERS SYSTEM ==================== */}
        <AnimatedContainer delay={0.3} direction="up" className="max-w-5xl mx-auto space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-center justify-between p-3.5 rounded-2xl bg-slate-950/40 border border-slate-850 backdrop-blur-md shadow-lg">
            
            {/* Realtime Search Input block */}
            <div className="relative w-full md:flex-1">
              <span className="absolute inset-y-0 left-4 flex items-center text-slate-500">
                <Search size={16} />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Repository Name, Language, Category, Keywords, Tech..."
                className="w-full pl-11 pr-10 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500/50 focus:outline-none text-xs sm:text-sm transition-all text-slate-100 placeholder-slate-500 font-mono shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-white transition-colors"
                  aria-label="Clear repository search query"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Controls Toolbar (Sorting select, panel expand togglers) */}
            <div className="flex items-center gap-2.5 w-full md:w-auto">
              
              {/* Filter toggle drawer trigger */}
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className={`flex-1 md:flex-none px-4 py-3 rounded-xl border text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  isFilterOpen || activeFilter !== 'All'
                    ? 'bg-sky-500 text-slate-950 border-sky-400 font-black shadow-lg shadow-sky-500/15'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
                aria-expanded={isFilterOpen}
              >
                <SlidersHorizontal size={14} />
                <span>Groups</span>
              </button>

              {/* Sorting options dropdown */}
              <div className="relative flex-1 md:w-48">
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="w-full pl-3 pr-10 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs font-mono focus:border-sky-500/50 focus:outline-none transition-all appearance-none cursor-pointer text-left"
                >
                  <option value="featured">Featured Codebases</option>
                  <option value="newest">Newest Updates</option>
                  <option value="oldest">Oldest Updates</option>
                  <option value="az">System Name (A – Z)</option>
                  <option value="recently-updated">Recently Updated</option>
                </select>
                <span className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-500">
                  <ArrowUpDown size={12} />
                </span>
              </div>

            </div>

          </div>

          {/* Expanded Horizontal Filter category chips */}
          <div className="flex flex-wrap gap-2 pt-1 justify-start">
            {filterCategories.map(cat => {
              const isActive = activeFilter === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all border cursor-pointer select-none ${
                    isActive 
                      ? 'bg-sky-500 border-sky-400 text-slate-950 font-extrabold shadow-sm' 
                      : 'bg-slate-950/60 border-slate-850 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

        </AnimatedContainer>

        {/* ==================== 6. REPOSITORIES GRID DISPLAY ==================== */}
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="popLayout">
            {totalFilteredCount > 0 ? (
              <motion.div 
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
              >
                {filteredAndSortedRepos.map((repo) => (
                  <motion.div
                    key={repo.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.35 }}
                  >
                    <RepositoryCard repo={repo} searchQuery={searchQuery} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              /* Accessible Premium empty State */
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="py-16 px-6 text-center space-y-6 max-w-lg mx-auto rounded-3xl border border-dashed border-slate-800 bg-slate-950/20 backdrop-blur-sm shadow-xl"
              >
                <div className="inline-flex p-5 rounded-full bg-slate-900 text-sky-500 border border-slate-850 animate-pulse">
                  <FolderOpen size={36} />
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-xl font-sans font-black text-slate-200 tracking-tight">
                    No matching repositories found
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 font-mono max-w-md mx-auto leading-relaxed">
                    We scanned all our codebases and couldn't resolve any repositories satisfying your active search phrase or category chip filters.
                  </p>
                </div>

                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setActiveFilter('All');
                    setSortOption('featured');
                  }}
                  className="px-5 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-sky-500/30 text-sky-400 hover:text-white text-xs font-mono font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-1.5 mx-auto"
                  aria-label="Reset filters to original state"
                >
                  <Trash2 size={11} />
                  <span>Reset Showcase</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ==================== 7. LANGUAGES & TECHNOLOGIES VISUALIZATION ==================== */}
        <AnimatedContainer delay={0.35} direction="up" className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 text-left">
            
            {/* Top Languages Percentage Circle / Progress visual */}
            <div className="p-6 sm:p-8 rounded-3xl border border-slate-850 bg-slate-950/40 backdrop-blur-md space-y-6 flex flex-col justify-between shadow-xl">
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono tracking-widest text-sky-400 font-extrabold uppercase">Analytics</span>
                <h3 className="text-lg sm:text-xl font-sans font-black text-slate-100 tracking-tight">
                  Languages Breakdown
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  Calculated based on byte volumes across active public repositories.
                </p>
              </div>

              {/* Languages Percentage list with custom colors */}
              <div className="space-y-4">
                {githubProfile.topLanguages.map((lang) => (
                  <div key={lang.name} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="flex items-center gap-2 text-slate-300 font-semibold">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lang.color }} />
                        {lang.name}
                      </span>
                      <span className="text-slate-400 font-bold">{lang.percentage}%</span>
                    </div>
                    {/* Progress Slider */}
                    <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${lang.percentage}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.85, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: lang.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-900 text-[10px] font-mono text-slate-500">
                Data refreshed dynamically from GitHub workspace metadata.
              </div>
            </div>

            {/* Key Stack / Technologies visualization */}
            <div className="p-6 sm:p-8 rounded-3xl border border-slate-850 bg-slate-950/40 backdrop-blur-md space-y-6 flex flex-col justify-between shadow-xl">
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono tracking-widest text-sky-400 font-extrabold uppercase">Expertise</span>
                <h3 className="text-lg sm:text-xl font-sans font-black text-slate-100 tracking-tight">
                  Languages & Technologies
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  Frameworks and utilities utilized in active open-source integrations.
                </p>
              </div>

              {/* Badges block */}
              <div className="grid grid-cols-2 gap-3">
                {languagesAndTechsList.map((tech) => (
                  <div 
                    key={tech.name} 
                    className="p-3 rounded-xl border border-slate-900/60 bg-slate-900/20 hover:border-sky-500/15 transition-all text-left flex items-center justify-between"
                  >
                    <div>
                      <p className="text-xs font-sans font-bold text-slate-200">{tech.name}</p>
                      <p className="text-[9px] font-mono text-slate-500 mt-0.5">{tech.category}</p>
                    </div>
                    <span className="text-[10px] font-mono text-sky-400 font-bold bg-sky-950/40 border border-sky-500/10 px-1.5 py-0.5 rounded">
                      {tech.score}%
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-900 text-[10px] font-mono text-slate-500">
                Highly fluent system capabilities ready for immediate industry integration.
              </div>
            </div>

          </div>
        </AnimatedContainer>

        {/* ==================== 8. OPEN SOURCE GOALS ROADMAP ==================== */}
        <AnimatedContainer delay={0.4} direction="up" className="max-w-5xl mx-auto space-y-8 text-left">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.2em] text-sky-400 font-extrabold">
              <Award size={12} className="text-sky-400" />
              <span>Future Road</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-sans font-black tracking-tight text-slate-100">
              Open Source Goals & Roadmap
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl font-mono">
              Visual roadmap depicting developer milestones, learning goals, and community targets.
            </p>
          </div>

          {/* Timeline roadmap layout */}
          <div className="relative border-l border-slate-850 pl-6 sm:pl-8 space-y-8 max-w-3xl ml-4">
            {openSourceGoals.map((milestone, idx) => {
              const GoalIcon = roadmapIconMap[milestone.iconName] || BookOpen;
              const isCompleted = milestone.status?.toLowerCase() === 'completed';
              const isInProgress = milestone.status?.toLowerCase() === 'in progress';
              
              // Colors based on status
              let statusBg = 'bg-slate-900 text-slate-400 border-slate-800';
              let statusText = 'Planned';
              if (isCompleted) {
                statusBg = 'bg-emerald-950/80 text-emerald-400 border-emerald-500/20';
                statusText = 'Completed';
              } else if (isInProgress) {
                statusBg = 'bg-sky-950/80 text-sky-400 border-sky-500/20 animate-pulse';
                statusText = 'In Progress';
              }

              return (
                <motion.div 
                  key={milestone.id}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="relative space-y-2 group"
                >
                  {/* Timeline bullet handle */}
                  <div className={`absolute -left-[37px] sm:-left-[45px] top-1.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center border transition-all ${
                    isCompleted 
                      ? 'bg-emerald-500 border-emerald-400 text-slate-950 shadow-md shadow-emerald-500/10' 
                      : isInProgress 
                        ? 'bg-sky-500 border-sky-400 text-slate-950 animate-pulse' 
                        : 'bg-slate-950 border-slate-800 text-slate-600'
                  }`}>
                    {isCompleted ? <Check size={11} strokeWidth={3} /> : <span className="w-1.5 h-1.5 rounded-full bg-current" />}
                  </div>

                  {/* Body glass content box */}
                  <div className="p-5 rounded-2xl border border-slate-850/60 bg-slate-950/30 hover:border-sky-500/10 transition-all text-left space-y-2.5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <h4 className="text-sm sm:text-base font-sans font-black text-slate-200 group-hover:text-sky-400 transition-colors flex items-center gap-2">
                        <GoalIcon size={14} className="text-sky-400" />
                        {milestone.title}
                      </h4>
                      <span className={`text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border self-start sm:self-auto ${statusBg}`}>
                        {statusText}
                      </span>
                    </div>

                    <p className="text-[11px] sm:text-xs font-mono text-slate-400 leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>

                </motion.div>
              );
            })}
          </div>

        </AnimatedContainer>

        {/* ==================== 9. RECRUITER CALL TO ACTION ==================== */}
        <AnimatedContainer delay={0.45} direction="up" className="max-w-5xl mx-auto pt-4">
          <div className="relative rounded-3xl p-8 sm:p-12 md:p-16 overflow-hidden border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-950 to-slate-900/60 text-center shadow-2xl">
            {/* Background lights */}
            <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-sky-500/10 blur-[80px] pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-indigo-500/10 blur-[80px] pointer-events-none" />
            
            <div className="relative space-y-6 max-w-2xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-sans font-black tracking-tight text-slate-100">
                Want to explore more of my work?
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-mono max-w-lg mx-auto">
                Check out my comprehensive, data-driven system Case Studies or reach out directly to initiate collaborations, technical hires, or open-source dialogues.
              </p>

              {/* CTA Action Buttons */}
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
