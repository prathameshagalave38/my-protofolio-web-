import { useState, useMemo, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Search, SlidersHorizontal, ArrowUpDown, FolderOpen, X, Sparkles, Cpu, Terminal, 
  Layers, Clock, Mail, FileText, ChevronDown, Check, Eye, Github, ExternalLink, 
  AlertTriangle, Filter, Trash2, ArrowRight, LayoutGrid, CheckCircle
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { projectsData } from '../data/projects';
import { resumeData } from '../data/resume';
import ProjectCard from '../components/ProjectCard';
import Button from '../components/Button';
import PageContainer from '../components/PageContainer';
import AnimatedContainer from '../components/AnimatedContainer';
import GradientBackground from '../components/GradientBackground';
import OptimizedImage from '../components/OptimizedImage';

// Reusable animated count helper for dynamic professional stats
function AnimatedCounter({ endValue, duration = 1200 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const end = parseInt(endValue, 10);
    if (isNaN(end) || end <= 0) {
      setCount(endValue);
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
  }, [endValue, duration]);

  return <span className="font-sans font-black text-2xl sm:text-3xl text-slate-100">{count}</span>;
}

export default function Projects() {
  const { t } = useLanguage();
  
  // Main Advanced Search Query
  const [searchQuery, setSearchQuery] = useState('');
  
  // Sorting Dropdown options: 'featured', 'newest', 'oldest', 'az', 'za'
  const [sortOption, setSortOption] = useState('featured'); 
  
  // Multi-Filter Panel visibility state
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);

  // Advanced Multi-Filter structured state
  const [filters, setFilters] = useState({
    categories: [],     // Selected categories
    technologies: [],   // Selected technologies
    statuses: [],       // Selected project statuses
    featuredOnly: false,
    learningOnly: false,
    aiOnly: false,
    backendOnly: false,
    frontendOnly: false,
    fullstackOnly: false,
  });

  // Dynamic statistics computed directly from centralized projects data registry
  const stats = useMemo(() => {
    const total = projectsData.length;
    const featured = projectsData.filter(p => p.isFeatured).length;
    
    // Unique technologies count
    const uniqueTech = new Set(projectsData.flatMap(p => p.technologies || []));
    
    // Completed and In Progress counts
    const completed = projectsData.filter(p => p.projectStatus?.toLowerCase() === 'completed').length;
    const inProgress = projectsData.filter(p => p.projectStatus?.toLowerCase() === 'in progress').length;
    
    // Unique actual categories
    const uniqueCats = new Set(projectsData.map(p => p.category || 'Other'));

    return {
      total,
      featured,
      techCount: uniqueTech.size,
      completed,
      inProgress,
      categoriesCount: uniqueCats.size
    };
  }, []);

  // Dynamically extract all available categories, technologies, and statuses for filter selection options
  const availableCategories = useMemo(() => {
    return Array.from(new Set(projectsData.map(p => p.category))).filter(Boolean).sort();
  }, []);

  const availableTechnologies = useMemo(() => {
    return Array.from(new Set(projectsData.flatMap(p => p.technologies || []))).filter(Boolean).sort();
  }, []);

  const availableStatuses = useMemo(() => {
    return Array.from(new Set(projectsData.map(p => p.projectStatus))).filter(Boolean).sort();
  }, []);

  // Identify the core Featured Masterpiece to spotlight at the top of the gallery
  const featuredProject = useMemo(() => {
    return projectsData.find(p => p.isFeatured) || projectsData[0];
  }, []);

  // Multi-Filter selection handlers
  const handleToggleCategory = (cat) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(cat)
        ? prev.categories.filter(c => c !== cat)
        : [...prev.categories, cat]
    }));
  };

  const handleToggleTechnology = (tech) => {
    setFilters(prev => ({
      ...prev,
      technologies: prev.technologies.includes(tech)
        ? prev.technologies.filter(t => t !== tech)
        : [...prev.technologies, tech]
    }));
  };

  const handleToggleStatus = (status) => {
    setFilters(prev => ({
      ...prev,
      statuses: prev.statuses.includes(status)
        ? prev.statuses.filter(s => s !== status)
        : [...prev.statuses, status]
    }));
  };

  const handleToggleQuickFilter = (key) => {
    setFilters(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Reset filters helper function
  const handleResetFilters = () => {
    setFilters({
      categories: [],
      technologies: [],
      statuses: [],
      featuredOnly: false,
      learningOnly: false,
      aiOnly: false,
      backendOnly: false,
      frontendOnly: false,
      fullstackOnly: false,
    });
    setSearchQuery('');
    setSortOption('featured');
  };

  // Check if any filter is actively matching/modifying results
  const isAnyFilterActive = useMemo(() => {
    return (
      filters.categories.length > 0 ||
      filters.technologies.length > 0 ||
      filters.statuses.length > 0 ||
      filters.featuredOnly ||
      filters.learningOnly ||
      filters.aiOnly ||
      filters.backendOnly ||
      filters.frontendOnly ||
      filters.fullstackOnly ||
      searchQuery.trim() !== ''
    );
  }, [filters, searchQuery]);

  // Compute active filters total count
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    count += filters.categories.length;
    count += filters.technologies.length;
    count += filters.statuses.length;
    if (filters.featuredOnly) count++;
    if (filters.learningOnly) count++;
    if (filters.aiOnly) count++;
    if (filters.backendOnly) count++;
    if (filters.frontendOnly) count++;
    if (filters.fullstackOnly) count++;
    if (searchQuery.trim() !== '') count++;
    return count;
  }, [filters, searchQuery]);

  // Comprehensive Multi-Filter and Advanced Sort Engine computation
  const filteredAndSortedProjects = useMemo(() => {
    return projectsData
      .filter(project => {
        // 1. Search Query: parsed against title, description, category, status, and technologies
        const query = searchQuery.toLowerCase().trim();
        if (query) {
          const matchesSearch = 
            project.title.toLowerCase().includes(query) ||
            project.description.toLowerCase().includes(query) ||
            project.category.toLowerCase().includes(query) ||
            (project.projectStatus && project.projectStatus.toLowerCase().includes(query)) ||
            project.technologies.some(t => t.toLowerCase().includes(query));
          
          if (!matchesSearch) return false;
        }

        // 2. Categories Multi-Filter Select
        if (filters.categories.length > 0) {
          if (!filters.categories.includes(project.category)) {
            return false;
          }
        }

        // 3. Project Status Multi-Filter Select
        if (filters.statuses.length > 0) {
          if (!filters.statuses.includes(project.projectStatus)) {
            return false;
          }
        }

        // 4. Technologies Multi-Filter Select (requires containing all checked techs)
        if (filters.technologies.length > 0) {
          const hasAllTechs = filters.technologies.every(tech => 
            project.technologies.includes(tech)
          );
          if (!hasAllTechs) return false;
        }

        // 5. Quick Toggles Match Criteria
        if (filters.featuredOnly && !project.isFeatured) return false;
        
        if (filters.learningOnly) {
          const isLearning = 
            project.category?.toLowerCase() === 'learning' ||
            project.projectStatus?.toLowerCase() === 'in progress' ||
            project.projectStatus?.toLowerCase() === 'planned' ||
            project.projectStatus?.toLowerCase() === 'coming soon';
          if (!isLearning) return false;
        }

        if (filters.aiOnly) {
          const isAI = 
            project.category?.toLowerCase() === 'ai' ||
            project.category?.toLowerCase() === 'artificial intelligence' ||
            project.technologies?.some(t => 
              t.toLowerCase().includes('gemini') || 
              t.toLowerCase().includes('ai') || 
              t.toLowerCase().includes('intelligence') ||
              t.toLowerCase().includes('openai')
            );
          if (!isAI) return false;
        }

        if (filters.backendOnly && project.category?.toLowerCase() !== 'backend') return false;
        if (filters.frontendOnly && project.category?.toLowerCase() !== 'frontend') return false;
        
        if (filters.fullstackOnly) {
          const isFullStack = 
            project.category?.toLowerCase() === 'full stack' ||
            project.description?.toLowerCase().includes('full stack') ||
            (project.technologies?.includes('React') && 
             (project.technologies?.includes('Node.js') || 
              project.technologies?.includes('FastAPI') || 
              project.technologies?.includes('Express')));
          if (!isFullStack) return false;
        }

        return true;
      })
      .sort((a, b) => {
        // Sorting engine modes
        if (sortOption === 'featured') {
          if (a.isFeatured && !b.isFeatured) return -1;
          if (!a.isFeatured && b.isFeatured) return 1;
          return b.completionDate.localeCompare(a.completionDate);
        }
        if (sortOption === 'newest') {
          return b.completionDate.localeCompare(a.completionDate);
        }
        if (sortOption === 'oldest') {
          return a.completionDate.localeCompare(b.completionDate);
        }
        if (sortOption === 'az') {
          return a.title.localeCompare(b.title);
        }
        if (sortOption === 'za') {
          return b.title.localeCompare(a.title);
        }
        return 0;
      });
  }, [searchQuery, filters, sortOption]);

  // Structured Schema.org metadata mapping for optimized indexing
  const seoStructuredData = useMemo(() => {
    return {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Prathamesh Agalave - Core Engineering Portfolio",
      "description": "Explore a curated gallery of web applications, full-stack backends, Python AI integrations, and high-performance developer systems built by Prathamesh Agalave.",
      "url": "https://prathameshagalave.vercel.app/projects",
      "hasPart": filteredAndSortedProjects.map(p => ({
        "@type": "CreativeWork",
        "name": p.title,
        "description": p.description,
        "url": `https://prathameshagalave.vercel.app/projects/${p.slug}`,
        "keywords": p.technologies.join(', ')
      }))
    };
  }, [filteredAndSortedProjects]);

  const resumeFilePath = resumeData?.downloadDetails?.filePath || '/resume/resume-placeholder.pdf';
  const resumeFileName = resumeData?.downloadDetails?.fileName || 'Prathamesh_Agalave_Resume.pdf';

  return (
    <div className="relative min-h-screen text-slate-800 dark:text-slate-100 overflow-hidden">
      {/* Dynamic theme-support gradients background mesh */}
      <GradientBackground />

      {/* SEO helmet optimization */}
      <Helmet>
        <title>
          {isAnyFilterActive 
            ? `Search Showcase (${filteredAndSortedProjects.length} found) | Prathamesh Agalave` 
            : `${t('nav.projects')} | Prathamesh Agalave Portfolio`}
        </title>
        <meta name="description" content="Explore a curated gallery of web applications, full-stack backends, Python AI integrations, and high-performance developer systems built by Prathamesh Agalave." />
        <meta name="keywords" content="Portfolio, Software Engineer, Full Stack, Python, Gemini API, React, Node.js, FastAPI, Projects" />
        <meta property="og:title" content="Prathamesh Agalave - Core Projects Directory" />
        <meta property="og:description" content="A curated showcase of real-world applications and AI-powered solutions." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://prathameshagalave.vercel.app/projects" />
        <meta property="og:image" content={featuredProject?.screenshots?.[0]} />
        <link rel="canonical" href="https://prathameshagalave.vercel.app/projects" />
        
        {/* Real-time search query structured data injection */}
        <script type="application/ld+json">
          {JSON.stringify(seoStructuredData)}
        </script>
      </Helmet>

      <PageContainer id="projects-page-container" className="space-y-16 py-12">
        
        {/* ==================== 1. PAGE BANNER ==================== */}
        <AnimatedContainer delay={0.1} direction="up">
          <div className="relative rounded-3xl p-8 sm:p-12 md:p-16 overflow-hidden border border-slate-800 bg-slate-950/40 backdrop-blur-md text-center max-w-5xl mx-auto shadow-2xl">
            {/* Background dynamic ambient glows */}
            <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-sky-500/10 blur-[80px] pointer-events-none" />
            <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full bg-indigo-500/10 blur-[80px] pointer-events-none" />
            
            <div className="relative space-y-6 max-w-3xl mx-auto">
              <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-sky-400 font-extrabold px-3.5 py-1 bg-sky-950/40 border border-sky-500/20 rounded-full inline-block select-none">
                Showcase
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-sans font-black tracking-tight bg-gradient-to-r from-slate-100 via-sky-400 to-indigo-300 bg-clip-text text-transparent">
                {t('projects.title') || 'My Projects'}
              </h1>
              <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-sans max-w-2xl mx-auto font-medium">
                A robust collection of real-world full stack applications, performance-oriented backend APIs, and intelligence microservices demonstrating software engineering best practices.
              </p>
            </div>
          </div>
        </AnimatedContainer>

        {/* ==================== 2. PROJECTS OVERVIEW STATS HUB ==================== */}
        <AnimatedContainer delay={0.15} direction="up" className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3 sm:gap-4 md:gap-5">
            
            {/* Stat 1: Total */}
            <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-850/60 backdrop-blur-sm text-left relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-sky-500/50 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
              <div className="flex items-center justify-between mb-2 text-sky-400">
                <Terminal size={16} className="opacity-70" />
                <span className="text-[9px] font-mono text-slate-500">Total</span>
              </div>
              <div className="block">
                <AnimatedCounter endValue={stats.total} />
                <p className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase mt-1">
                  All Systems
                </p>
              </div>
            </div>

            {/* Stat 2: Featured */}
            <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-850/60 backdrop-blur-sm text-left relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-amber-500/50 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
              <div className="flex items-center justify-between mb-2 text-amber-400">
                <Sparkles size={16} className="opacity-70" />
                <span className="text-[9px] font-mono text-slate-500">Premium</span>
              </div>
              <div className="block">
                <AnimatedCounter endValue={stats.featured} />
                <p className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase mt-1">
                  Featured
                </p>
              </div>
            </div>

            {/* Stat 3: Techs */}
            <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-850/60 backdrop-blur-sm text-left relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500/50 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
              <div className="flex items-center justify-between mb-2 text-indigo-400">
                <Cpu size={16} className="opacity-70" />
                <span className="text-[9px] font-mono text-slate-500">Modules</span>
              </div>
              <div className="block">
                <AnimatedCounter endValue={stats.techCount} />
                <p className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase mt-1">
                  Technologies
                </p>
              </div>
            </div>

            {/* Stat 4: Completed */}
            <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-850/60 backdrop-blur-sm text-left relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500/50 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
              <div className="flex items-center justify-between mb-2 text-emerald-400">
                <CheckCircle size={16} className="opacity-70" />
                <span className="text-[9px] font-mono text-slate-500">Secure</span>
              </div>
              <div className="block">
                <AnimatedCounter endValue={stats.completed} />
                <p className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase mt-1">
                  Completed
                </p>
              </div>
            </div>

            {/* Stat 5: In Progress */}
            <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-850/60 backdrop-blur-sm text-left relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-orange-500/50 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
              <div className="flex items-center justify-between mb-2 text-orange-400">
                <Clock size={16} className="opacity-70" />
                <span className="text-[9px] font-mono text-slate-500">Active</span>
              </div>
              <div className="block">
                <AnimatedCounter endValue={stats.inProgress} />
                <p className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase mt-1">
                  In Progress
                </p>
              </div>
            </div>

            {/* Stat 6: Categories */}
            <div className="p-4 rounded-xl bg-slate-900/30 border border-slate-850/60 backdrop-blur-sm text-left relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full bg-purple-500/50 scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-300" />
              <div className="flex items-center justify-between mb-2 text-purple-400">
                <Layers size={16} className="opacity-70" />
                <span className="text-[9px] font-mono text-slate-500">Types</span>
              </div>
              <div className="block">
                <AnimatedCounter endValue={stats.categoriesCount} />
                <p className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider text-slate-400 uppercase mt-1">
                  Categories
                </p>
              </div>
            </div>

          </div>
        </AnimatedContainer>

        {/* ==================== 3. PREMIUM FEATURED PROJECT HIGHLIGHT ==================== */}
        {!isAnyFilterActive && featuredProject && (
          <AnimatedContainer delay={0.2} direction="up" className="max-w-5xl mx-auto">
            <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-gradient-to-br from-slate-950 to-slate-900/40 p-6 sm:p-8 md:p-10 shadow-2xl flex flex-col lg:flex-row gap-8 items-center text-left">
              
              {/* Background ambient radial meshes */}
              <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-sky-500/5 blur-[100px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-indigo-500/5 blur-[100px] pointer-events-none" />

              {/* Cover Thumbnail Frame (Left-Side) */}
              <div className="w-full lg:w-1/2 aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-slate-900 relative group shadow-lg">
                <OptimizedImage 
                  src={featuredProject.screenshots?.[0]} 
                  alt={`Highlight Showcase: ${featuredProject.title}`}
                  aspectRatio="aspect-video"
                  className="group-hover:scale-102 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 to-transparent pointer-events-none" />
                
                {/* Floating Tags */}
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="text-[9px] font-mono font-bold uppercase tracking-wider bg-slate-950/95 text-sky-400 border border-sky-500/20 px-2.5 py-0.5 rounded-full backdrop-blur-md">
                    {featuredProject.category}
                  </span>
                  <span className="text-[9px] font-mono font-bold uppercase tracking-wider bg-slate-950/95 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded-full backdrop-blur-md flex items-center gap-1">
                    <span className="w-1 h-1 rounded-full bg-emerald-400" />
                    Completed
                  </span>
                </div>
              </div>

              {/* Informational Details block (Right-Side) */}
              <div className="w-full lg:w-1/2 space-y-5 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 text-amber-400 font-mono text-[9px] font-extrabold tracking-widest uppercase">
                    <Sparkles size={11} className="animate-pulse" />
                    <span>Featured Masterpiece</span>
                  </div>
                  
                  <h2 className="text-2xl sm:text-3xl font-sans font-black tracking-tight text-slate-100 leading-snug">
                    {featuredProject.title}
                  </h2>
                  
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-sans font-medium">
                    {featuredProject.longDescription || featuredProject.description}
                  </p>

                  {/* Core technologies list */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {featuredProject.technologies?.slice(0, 5).map(tech => (
                      <span 
                        key={tech} 
                        className="text-[9px] font-mono bg-slate-950 border border-slate-900 px-2 py-0.5 rounded text-slate-300 font-semibold"
                      >
                        {tech}
                      </span>
                    ))}
                    {featuredProject.technologies?.length > 5 && (
                      <span className="text-[9px] font-mono text-slate-500 font-semibold pt-0.5">
                        +{featuredProject.technologies.length - 5} More
                      </span>
                    )}
                  </div>
                </div>

                {/* Multi actions */}
                <div className="pt-4 border-t border-slate-900/60 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <Link to={`/projects/${featuredProject.slug}`} className="w-full">
                    <Button variant="primary" size="md" icon={Eye} className="w-full text-xs font-bold font-mono">
                      Case Study
                    </Button>
                  </Link>
                  
                  {featuredProject.liveDemoURL ? (
                    <a href={featuredProject.liveDemoURL} target="_blank" rel="noreferrer" className="w-full">
                      <Button variant="outline" size="md" icon={ExternalLink} className="w-full text-xs font-bold font-mono text-slate-300 hover:text-white">
                        Live Demo
                      </Button>
                    </a>
                  ) : (
                    <span className="w-full px-4 py-2.5 rounded-xl text-center text-[10px] font-mono font-bold bg-slate-900/30 text-slate-600 border border-slate-850/40 select-none cursor-not-allowed inline-flex items-center justify-center gap-1.5">
                      Demo Locked
                    </span>
                  )}

                  <a href={featuredProject.githubURL || '#'} target="_blank" rel="noreferrer" className="w-full">
                    <Button variant="ghost" size="md" icon={Github} className="w-full text-xs font-bold font-mono text-slate-400 hover:text-slate-100">
                      GitHub
                    </Button>
                  </a>
                </div>

              </div>

            </div>
          </AnimatedContainer>
        )}

        {/* ==================== 4. SEARCH & ADVANCED MULTI-FILTER CONTROL CONSOLE ==================== */}
        <AnimatedContainer delay={0.25} direction="up" className="max-w-5xl mx-auto space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-center justify-between p-3.5 rounded-2xl bg-slate-950/40 border border-slate-850 backdrop-blur-md shadow-xl">
            
            {/* Real-time Search Panel */}
            <div className="relative w-full md:flex-1">
              <span className="absolute inset-y-0 left-4 flex items-center text-slate-500">
                <Search size={16} />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by Title, Technology, Category, Keywords, Status..."
                className="w-full pl-11 pr-10 py-3 rounded-xl bg-slate-950 border border-slate-800 focus:border-sky-500/50 focus:outline-none text-xs sm:text-sm transition-all text-slate-100 placeholder-slate-500 font-mono shadow-inner"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-white transition-colors"
                  aria-label="Clear search phrase"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Expanded Controls Toolbar (Toggle Hub, Sorting selection) */}
            <div className="flex items-center gap-2.5 w-full md:w-auto">
              
              {/* Sliders Multi-Filter Toggle Button */}
              <button
                onClick={() => setIsFilterPanelOpen(!isFilterPanelOpen)}
                className={`flex-1 md:flex-none px-4 py-3 rounded-xl border text-xs font-mono font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer relative ${
                  isFilterPanelOpen || activeFiltersCount > 0
                    ? 'bg-sky-500 text-slate-950 border-sky-400 font-black shadow-lg shadow-sky-500/15'
                    : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
                aria-expanded={isFilterPanelOpen}
                aria-controls="multi-filter-hub"
              >
                <SlidersHorizontal size={14} />
                <span>Filters</span>
                {activeFiltersCount > 0 && (
                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-slate-950 text-sky-400 text-[10px] font-black border border-sky-500/10">
                    {activeFiltersCount}
                  </span>
                )}
              </button>

              {/* Soriting dropdown select */}
              <div className="relative flex-1 md:w-48">
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                  className="w-full pl-3 pr-10 py-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-200 text-xs font-mono focus:border-sky-500/50 focus:outline-none transition-all appearance-none cursor-pointer text-left"
                >
                  <option value="featured">Featured First</option>
                  <option value="newest">Newest Completion</option>
                  <option value="oldest">Oldest Completion</option>
                  <option value="az">Title (A – Z)</option>
                  <option value="za">Title (Z – A)</option>
                </select>
                <span className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-500">
                  <ArrowUpDown size={12} />
                </span>
              </div>

            </div>

          </div>

          {/* ==================== ACTIVE FILTERS BADGES CHIPS FLOW ==================== */}
          <AnimatePresence>
            {isAnyFilterActive && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="p-3 bg-slate-950/20 rounded-xl border border-slate-900/60 flex flex-wrap gap-2 items-center justify-between text-left"
              >
                <div className="flex flex-wrap gap-1.5 items-center">
                  <span className="text-[10px] font-mono text-slate-500 uppercase font-bold mr-1 flex items-center gap-1">
                    <Filter size={11} className="text-sky-500" /> Active Filters:
                  </span>
                  
                  {/* Category badgess */}
                  {filters.categories.map(cat => (
                    <span key={cat} className="text-[9px] font-mono bg-sky-950/50 text-sky-400 border border-sky-500/10 pl-2 pr-1.5 py-0.5 rounded-md flex items-center gap-1.5">
                      <span>Cat: {cat}</span>
                      <button onClick={() => handleToggleCategory(cat)} className="hover:text-red-400 cursor-pointer text-[11px]"><X size={10} /></button>
                    </span>
                  ))}

                  {/* Status badgess */}
                  {filters.statuses.map(st => (
                    <span key={st} className="text-[9px] font-mono bg-emerald-950/50 text-emerald-400 border border-emerald-500/10 pl-2 pr-1.5 py-0.5 rounded-md flex items-center gap-1.5">
                      <span>Status: {st}</span>
                      <button onClick={() => handleToggleStatus(st)} className="hover:text-red-400 cursor-pointer text-[11px]"><X size={10} /></button>
                    </span>
                  ))}

                  {/* Tech badgess */}
                  {filters.technologies.map(tech => (
                    <span key={tech} className="text-[9px] font-mono bg-indigo-950/50 text-indigo-400 border border-indigo-500/10 pl-2 pr-1.5 py-0.5 rounded-md flex items-center gap-1.5">
                      <span>Tech: {tech}</span>
                      <button onClick={() => handleToggleTechnology(tech)} className="hover:text-red-400 cursor-pointer text-[11px]"><X size={10} /></button>
                    </span>
                  ))}

                  {/* Quick toggle badges */}
                  {filters.featuredOnly && (
                    <span className="text-[9px] font-mono bg-amber-950/50 text-amber-400 border border-amber-500/10 pl-2 pr-1.5 py-0.5 rounded-md flex items-center gap-1.5">
                      <span>Featured Only</span>
                      <button onClick={() => handleToggleQuickFilter('featuredOnly')} className="hover:text-red-400 cursor-pointer text-[11px]"><X size={10} /></button>
                    </span>
                  )}
                  {filters.learningOnly && (
                    <span className="text-[9px] font-mono bg-blue-950/50 text-blue-400 border border-blue-500/10 pl-2 pr-1.5 py-0.5 rounded-md flex items-center gap-1.5">
                      <span>Learning Stack</span>
                      <button onClick={() => handleToggleQuickFilter('learningOnly')} className="hover:text-red-400 cursor-pointer text-[11px]"><X size={10} /></button>
                    </span>
                  )}
                  {filters.aiOnly && (
                    <span className="text-[9px] font-mono bg-purple-950/50 text-purple-400 border border-purple-500/10 pl-2 pr-1.5 py-0.5 rounded-md flex items-center gap-1.5">
                      <span>AI Integrated</span>
                      <button onClick={() => handleToggleQuickFilter('aiOnly')} className="hover:text-red-400 cursor-pointer text-[11px]"><X size={10} /></button>
                    </span>
                  )}
                  {filters.backendOnly && (
                    <span className="text-[9px] font-mono bg-rose-950/50 text-rose-400 border border-rose-500/10 pl-2 pr-1.5 py-0.5 rounded-md flex items-center gap-1.5">
                      <span>Backend Domain</span>
                      <button onClick={() => handleToggleQuickFilter('backendOnly')} className="hover:text-red-400 cursor-pointer text-[11px]"><X size={10} /></button>
                    </span>
                  )}
                  {filters.frontendOnly && (
                    <span className="text-[9px] font-mono bg-pink-950/50 text-pink-400 border border-pink-500/10 pl-2 pr-1.5 py-0.5 rounded-md flex items-center gap-1.5">
                      <span>Frontend Domain</span>
                      <button onClick={() => handleToggleQuickFilter('frontendOnly')} className="hover:text-red-400 cursor-pointer text-[11px]"><X size={10} /></button>
                    </span>
                  )}
                  {filters.fullstackOnly && (
                    <span className="text-[9px] font-mono bg-teal-950/50 text-teal-400 border border-teal-500/10 pl-2 pr-1.5 py-0.5 rounded-md flex items-center gap-1.5">
                      <span>Full Stack</span>
                      <button onClick={() => handleToggleQuickFilter('fullstackOnly')} className="hover:text-red-400 cursor-pointer text-[11px]"><X size={10} /></button>
                    </span>
                  )}
                  {searchQuery.trim() !== '' && (
                    <span className="text-[9px] font-mono bg-slate-900 text-slate-300 border border-slate-800 pl-2 pr-1.5 py-0.5 rounded-md flex items-center gap-1.5">
                      <span>Search: "{searchQuery.slice(0, 15)}"</span>
                      <button onClick={() => setSearchQuery('')} className="hover:text-red-400 cursor-pointer text-[11px]"><X size={10} /></button>
                    </span>
                  )}
                </div>

                <button 
                  onClick={handleResetFilters}
                  className="px-2.5 py-1 rounded bg-red-950/30 hover:bg-red-900/40 text-red-400 text-[9px] font-mono font-bold tracking-wider uppercase border border-red-500/10 transition-colors flex items-center gap-1 cursor-pointer"
                  aria-label="Clear all active filters"
                >
                  <Trash2 size={10} />
                  <span>Clear All</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ==================== EXPANDABLE MULTI-FILTER PANEL HUB ==================== */}
          <AnimatePresence>
            {isFilterPanelOpen && (
              <motion.div
                id="multi-filter-hub"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.35, ease: 'easeInOut' }}
                className="overflow-hidden bg-slate-950/50 border border-slate-850 rounded-2xl p-5 md:p-6 backdrop-blur-md space-y-6 text-left"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  
                  {/* Category checklist */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <LayoutGrid size={12} className="text-sky-500" /> Filter Categories
                    </h4>
                    <div className="flex flex-col gap-1.5">
                      {availableCategories.map(cat => {
                        const isChecked = filters.categories.includes(cat);
                        return (
                          <button
                            key={cat}
                            onClick={() => handleToggleCategory(cat)}
                            className="flex items-center justify-between text-left px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all text-slate-400 hover:text-slate-200 hover:bg-slate-900/40 cursor-pointer"
                          >
                            <span>{cat}</span>
                            <span className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                              isChecked 
                                ? 'bg-sky-500 border-sky-400 text-slate-950' 
                                : 'border-slate-800 bg-slate-950'
                            }`}>
                              {isChecked && <Check size={10} strokeWidth={3} />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Status checklist */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <Clock size={12} className="text-sky-500" /> Completion Status
                    </h4>
                    <div className="flex flex-col gap-1.5">
                      {availableStatuses.map(st => {
                        const isChecked = filters.statuses.includes(st);
                        return (
                          <button
                            key={st}
                            onClick={() => handleToggleStatus(st)}
                            className="flex items-center justify-between text-left px-2.5 py-1.5 rounded-lg text-xs font-mono transition-all text-slate-400 hover:text-slate-200 hover:bg-slate-900/40 cursor-pointer"
                          >
                            <span>{st}</span>
                            <span className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                              isChecked 
                                ? 'bg-emerald-500 border-emerald-400 text-slate-950' 
                                : 'border-slate-800 bg-slate-950'
                            }`}>
                              {isChecked && <Check size={10} strokeWidth={3} />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Technologies Checklist */}
                  <div className="space-y-3 lg:col-span-2">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <Cpu size={12} className="text-sky-500" /> Technologies used
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 max-h-[160px] overflow-y-auto pr-1.5 custom-scrollbar">
                      {availableTechnologies.map(tech => {
                        const isChecked = filters.technologies.includes(tech);
                        return (
                          <button
                            key={tech}
                            onClick={() => handleToggleTechnology(tech)}
                            className={`px-2 py-1.5 rounded text-[10px] font-mono text-left truncate transition-all flex items-center justify-between border cursor-pointer ${
                              isChecked 
                                ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40 font-bold' 
                                : 'bg-slate-950 border-slate-900/60 text-slate-400 hover:text-slate-200 hover:border-slate-800'
                            }`}
                          >
                            <span className="truncate mr-1">{tech}</span>
                            {isChecked && <Check size={8} strokeWidth={3.5} className="text-indigo-400 flex-shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                </div>

                {/* Quick Filters Toggles Grid */}
                <div className="pt-4 border-t border-slate-900/60">
                  <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 mb-3 block">
                    Quick Feature Tags Filters
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    
                    {/* Featured */}
                    <button
                      onClick={() => handleToggleQuickFilter('featuredOnly')}
                      className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all border flex items-center gap-1.5 cursor-pointer ${
                        filters.featuredOnly 
                          ? 'bg-amber-500/20 text-amber-400 border-amber-500/40 font-bold shadow-md' 
                          : 'bg-slate-950 border-slate-900/60 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Sparkles size={11} />
                      <span>Featured Only</span>
                    </button>

                    {/* AI */}
                    <button
                      onClick={() => handleToggleQuickFilter('aiOnly')}
                      className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all border flex items-center gap-1.5 cursor-pointer ${
                        filters.aiOnly 
                          ? 'bg-purple-500/20 text-purple-400 border-purple-500/40 font-bold shadow-md' 
                          : 'bg-slate-950 border-slate-900/60 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Cpu size={11} />
                      <span>AI Integrated</span>
                    </button>

                    {/* Learning */}
                    <button
                      onClick={() => handleToggleQuickFilter('learningOnly')}
                      className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all border flex items-center gap-1.5 cursor-pointer ${
                        filters.learningOnly 
                          ? 'bg-blue-500/20 text-blue-400 border-blue-500/40 font-bold shadow-md' 
                          : 'bg-slate-950 border-slate-900/60 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Clock size={11} />
                      <span>Learning Projects</span>
                    </button>

                    {/* Frontend */}
                    <button
                      onClick={() => handleToggleQuickFilter('frontendOnly')}
                      className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all border flex items-center gap-1.5 cursor-pointer ${
                        filters.frontendOnly 
                          ? 'bg-pink-500/20 text-pink-400 border-pink-500/40 font-bold shadow-md' 
                          : 'bg-slate-950 border-slate-900/60 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <LayoutGrid size={11} />
                      <span>Frontend Stack</span>
                    </button>

                    {/* Backend */}
                    <button
                      onClick={() => handleToggleQuickFilter('backendOnly')}
                      className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all border flex items-center gap-1.5 cursor-pointer ${
                        filters.backendOnly 
                          ? 'bg-rose-500/20 text-rose-400 border-rose-500/40 font-bold shadow-md' 
                          : 'bg-slate-950 border-slate-900/60 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Terminal size={11} />
                      <span>Backend Stack</span>
                    </button>

                    {/* Full stack */}
                    <button
                      onClick={() => handleToggleQuickFilter('fullstackOnly')}
                      className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all border flex items-center gap-1.5 cursor-pointer ${
                        filters.fullstackOnly 
                          ? 'bg-teal-500/20 text-teal-400 border-teal-500/40 font-bold shadow-md' 
                          : 'bg-slate-950 border-slate-900/60 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <Layers size={11} />
                      <span>Full Stack Only</span>
                    </button>

                  </div>
                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </AnimatedContainer>

        {/* ==================== 5. PROJECTS GALLERY GRID & PREMIUM EMPTY STATE ==================== */}
        <div className="max-w-5xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filteredAndSortedProjects.length > 0 ? (
              <motion.div 
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
              >
                {filteredAndSortedProjects.map((project) => (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                  >
                    {/* Render card, passing in search query to trigger title/description highlights */}
                    <ProjectCard project={project} searchQuery={searchQuery} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              /* Premium Empty State */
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
                    No matching systems found
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 font-mono max-w-md mx-auto leading-relaxed">
                    We scanned all our codebases and couldn't resolve any projects satisfying your active parameters.
                  </p>
                  
                  {/* Dynamic Help Suggestions List */}
                  <div className="bg-slate-950/50 rounded-xl p-4 border border-slate-900/60 text-left text-xs font-mono text-slate-500 space-y-2 max-w-sm mx-auto">
                    <span className="font-bold text-slate-400 block uppercase tracking-wider text-[10px]">Troubleshooting tips:</span>
                    <p className="flex items-start gap-2">
                      <span className="text-sky-500 font-bold">•</span>
                      <span>Ensure technologies spelling matches (e.g. "React" instead of "Reakt").</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <span className="text-sky-500 font-bold">•</span>
                      <span>Deactivate conflicting quick tags (e.g. "Frontend" + "Backend" simultaneously).</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <span className="text-sky-500 font-bold">•</span>
                      <span>Trim extra filters to broaden search query results.</span>
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <Button variant="primary" size="md" icon={Trash2} onClick={handleResetFilters} className="font-black">
                    Reset Active Parameters
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ==================== 6. PROGRESS INDICATOR / SYSTEM STATS ==================== */}
        {filteredAndSortedProjects.length > 0 && (
          <AnimatedContainer delay={0.1} direction="up" className="max-w-md mx-auto pt-4 text-center space-y-3">
            <p className="text-[10px] font-mono text-slate-500 font-semibold select-none">
              Showing <span className="text-sky-400 font-black">{filteredAndSortedProjects.length}</span> of <span className="text-slate-400 font-black">{projectsData.length}</span> projects matching current configurations
            </p>
            <div className="w-full bg-slate-900/50 h-1.5 rounded-full overflow-hidden border border-slate-850/40">
              <div 
                className="h-full bg-gradient-to-r from-sky-500 to-indigo-500 transition-all duration-500" 
                style={{ width: `${(filteredAndSortedProjects.length / projectsData.length) * 100}%` }}
              />
            </div>
            <p className="text-[9px] font-mono text-slate-600 uppercase tracking-widest pt-1 font-bold">
              Dynamic caching & search optimization active
            </p>
          </AnimatedContainer>
        )}

        {/* ==================== 7. CALL TO ACTION ==================== */}
        <AnimatedContainer delay={0.2} direction="up">
          <div className="relative rounded-3xl p-8 sm:p-12 overflow-hidden border border-slate-850 bg-slate-950/30 backdrop-blur-md max-w-4xl mx-auto shadow-xl text-center">
            {/* Background circular gradients */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-sky-500/5 blur-3xl pointer-events-none" />
            
            <div className="relative space-y-6 max-w-xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-sans font-black tracking-tight text-slate-100">
                Interested in my work?
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 font-mono leading-relaxed max-w-md mx-auto">
                I am currently looking for internship and junior developer opportunities. If you want to discuss a project, need a dynamic engineer, or want to collaborate, feel free to reach out!
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
                <Link to="/contact" className="w-full sm:w-auto">
                  <Button variant="primary" size="lg" icon={Mail} className="w-full font-black">
                    Contact Me
                  </Button>
                </Link>
                <a 
                  href={resumeFilePath} 
                  download={resumeFileName} 
                  className="w-full sm:w-auto"
                >
                  <Button variant="outline" size="lg" icon={FileText} className="w-full font-bold">
                    Download Resume
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </AnimatedContainer>

      </PageContainer>
    </div>
  );
}
