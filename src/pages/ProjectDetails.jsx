import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageSquare, Cpu, Code2, Shield, CreditCard, Activity, Moon, Globe, Zap,
  ExternalLink, Github, ArrowLeft, Calendar, User, Briefcase, Award,
  CheckCircle, ArrowLeftRight, ChevronLeft, ChevronRight, X, LayoutGrid,
  Database, Settings, Workflow, Target, Sparkles, BookOpen, AlertTriangle,
  FolderClosed, Layers, Terminal, Info, Clock, Mail, FileText
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { projectsData } from '../data/projects';
import { resumeData } from '../data/resume';
import ProjectCard from '../components/ProjectCard';
import Button from '../components/Button';
import PageContainer from '../components/PageContainer';
import AnimatedContainer from '../components/AnimatedContainer';
import GradientBackground from '../components/GradientBackground';

// Map icon names to lucide components safely to avoid dynamic import failures
const resolveIcon = (name) => {
  const iconMap = {
    MessageSquare,
    Cpu,
    Code2,
    Shield,
    CreditCard,
    Activity,
    Moon,
    Globe,
    Zap,
    Database,
    Settings,
    Workflow,
    Target,
    Sparkles,
    BookOpen
  };
  return iconMap[name] || Cpu;
};

// Categorize raw technologies list dynamically
const categorizeTechnologies = (techList = []) => {
  const categories = {
    frontend: [],
    backend: [],
    database: [],
    ai: [],
    devops: [],
    others: []
  };

  const frontendKeywords = ['react', 'vue', 'angular', 'svelte', 'tailwind', 'css', 'html', 'javascript', 'framer', 'motion', 'vite', 'router', 'bootstrap'];
  const backendKeywords = ['node', 'express', 'fastapi', 'python', 'jwt', 'auth', 'rest', 'graphql', 'nest', 'django', 'flask', 'api'];
  const databaseKeywords = ['mongo', 'mongoose', 'postgres', 'sql', 'mysql', 'redis', 'sqlite', 'prisma', 'firebase', 'firestore'];
  const aiKeywords = ['gemini', 'google genai', 'openai', 'llm', 'chatgpt', 'vector', 'rag', 'machine learning', 'tensor', 'ai'];
  const devopsKeywords = ['git', 'github', 'docker', 'vercel', 'render', 'aws', 'gcp', 'cicd', 'npm', 'yarn'];

  techList.forEach(tech => {
    const lower = tech.toLowerCase();
    if (aiKeywords.some(kw => lower.includes(kw))) {
      categories.ai.push(tech);
    } else if (databaseKeywords.some(kw => lower.includes(kw))) {
      categories.database.push(tech);
    } else if (backendKeywords.some(kw => lower.includes(kw))) {
      categories.backend.push(tech);
    } else if (frontendKeywords.some(kw => lower.includes(kw))) {
      categories.frontend.push(tech);
    } else if (devopsKeywords.some(kw => lower.includes(kw))) {
      categories.devops.push(tech);
    } else {
      categories.others.push(tech);
    }
  });

  return categories;
};

export default function ProjectDetails() {
  const { slug } = useParams();
  const { t } = useLanguage();

  // Find target project
  const project = useMemo(() => {
    return projectsData.find(p => p.slug === slug);
  }, [slug]);

  // Gallery lightbox status tracking
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  // Auto-scroll to top on project transition
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  // Lightbox keyboard and scroll lock controls
  useEffect(() => {
    if (!isModalOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsModalOpen(false);
      if (e.key === 'ArrowRight' && project?.screenshots?.length > 1) {
        setActiveImageIdx((prev) => (prev + 1) % project.screenshots.length);
      }
      if (e.key === 'ArrowLeft' && project?.screenshots?.length > 1) {
        setActiveImageIdx((prev) => (prev - 1 + project.screenshots.length) % project.screenshots.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isModalOpen, project]);

  // Handle case where project slug doesn't exist in our centralized registry
  if (!project) {
    return (
      <div className="relative min-h-screen text-slate-100 flex items-center justify-center overflow-hidden">
        <GradientBackground />
        
        <PageContainer className="flex flex-col items-center justify-center text-center space-y-8 max-w-lg mx-auto py-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-5 rounded-full bg-slate-900 border border-amber-500/30 text-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.15)] animate-pulse"
          >
            <AlertTriangle size={48} />
          </motion.div>
          
          <div className="space-y-3">
            <h1 className="text-3xl font-sans font-black tracking-tight text-slate-100">
              Project Not Found
            </h1>
            <p className="text-sm text-slate-400 leading-relaxed font-mono">
              The project you are looking for has been moved, renamed, or doesn't exist in our systems.
            </p>
          </div>

          <Link to="/projects">
            <Button variant="primary" size="md" icon={ArrowLeft}>
              Back to Projects Gallery
            </Button>
          </Link>
        </PageContainer>
      </div>
    );
  }

  // Dynamic visual style rules based on project status
  const getStatusBadgeStyles = (status) => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return 'bg-emerald-950/80 text-emerald-400 border-emerald-500/20';
      case 'in progress':
        return 'bg-amber-950/80 text-amber-400 border-amber-500/20 animate-pulse';
      case 'coming soon':
      case 'planned':
        return 'bg-sky-950/80 text-sky-400 border-sky-500/20 animate-pulse';
      default:
        return 'bg-blue-950/80 text-blue-400 border-blue-500/20';
    }
  };

  // Safe categorization computation
  const techCategories = categorizeTechnologies(project.technologies);

  // Dynamic Related Projects Recommender System (shares category or technologies, excludes self, limit 3)
  const relatedProjects = projectsData
    .filter(p => p.id !== project.id && (p.category === project.category || p.technologies.some(t => project.technologies.includes(t))))
    .slice(0, 3);

  const openLightbox = (idx) => {
    setActiveImageIdx(idx);
    setIsModalOpen(true);
  };

  // Safe file extraction for resume placeholder download
  const resumeFilePath = resumeData?.downloadDetails?.filePath || '/resume/resume-placeholder.pdf';
  const resumeFileName = resumeData?.downloadDetails?.fileName || 'Prathamesh_Agalave_Resume.pdf';

  return (
    <div className="relative min-h-screen text-slate-800 dark:text-slate-100 overflow-hidden">
      {/* Search & Theme Optimized Radial Glow mesh */}
      <GradientBackground />

      <Helmet>
        <title>{project.title} | Prathamesh Agalave Portfolio</title>
        <meta name="description" content={project.description} />
        <meta name="keywords" content={`Project Showcase, ${project.title}, ${project.category}, ${project.technologies.join(', ')}`} />
        <meta property="og:title" content={`${project.title} - Full Stack Case Study`} />
        <meta property="og:description" content={project.description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://prathameshagalave.vercel.app/projects/${project.slug}`} />
        <meta property="og:image" content={project.screenshots?.[0]} />
        <link rel="canonical" href={`https://prathameshagalave.vercel.app/projects/${project.slug}`} />
      </Helmet>

      <PageContainer id="project-details-page" className="space-y-16 py-12">
        
        {/* ==================== 1. BREADCRUMBS NAVIGATION ==================== */}
        <nav aria-label="Breadcrumb" className="max-w-6xl mx-auto flex items-center space-x-2 text-xs font-mono text-slate-500 select-none">
          <Link to="/" className="hover:text-sky-400 transition-colors">Home</Link>
          <span className="text-slate-700">/</span>
          <Link to="/projects" className="hover:text-sky-400 transition-colors">Projects</Link>
          <span className="text-slate-700">/</span>
          <span className="text-slate-300 font-medium truncate max-w-[180px] sm:max-w-none">{project.title}</span>
        </nav>

        {/* ==================== 2. PROJECT HERO SECTION ==================== */}
        <AnimatedContainer delay={0.15} direction="up" className="max-w-6xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden border border-slate-850 bg-slate-950/40 backdrop-blur-md p-6 sm:p-10 md:p-12 lg:p-14 shadow-2xl flex flex-col lg:flex-row gap-10 items-center">
            
            {/* Background glowing gradients */}
            <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-sky-500/5 blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-indigo-500/5 blur-[100px] pointer-events-none" />

            {/* Thumbnail Left Block */}
            <div className="w-full lg:w-5/12 aspect-video lg:aspect-square xl:aspect-video rounded-2xl overflow-hidden bg-slate-950 border border-slate-900 relative group">
              <img
                src={project.screenshots?.[0] || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=60'}
                alt={`${project.title} Banner`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
              
              {/* Overlay Interactive Tag */}
              <button 
                onClick={() => openLightbox(0)}
                className="absolute bottom-4 right-4 bg-slate-950/80 backdrop-blur-md border border-slate-800 text-slate-400 hover:text-white px-3 py-1.5 rounded-lg text-[10px] font-mono tracking-wider uppercase transition-all flex items-center gap-1.5 hover:border-sky-500/20 active:scale-95 cursor-pointer"
              >
                <LayoutGrid size={11} className="text-sky-500" />
                <span>View Fullscreen</span>
              </button>
            </div>

            {/* Content Details Right Block */}
            <div className="w-full lg:w-7/12 space-y-6 text-left">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-sky-950/40 text-sky-400 border border-sky-500/20 px-3 py-1 rounded-full">
                  {project.category}
                </span>
                <span className={`text-[10px] font-mono font-bold uppercase tracking-wider border px-3 py-1 rounded-full flex items-center gap-1.5 ${getStatusBadgeStyles(project.projectStatus)}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${project.projectStatus?.toLowerCase() === 'completed' ? 'bg-emerald-400' : 'bg-amber-400 animate-pulse'}`} />
                  {project.projectStatus || 'Completed'}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-sans font-black tracking-tight text-slate-100 leading-tight">
                {project.title}
              </h1>

              <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-sans font-medium">
                {project.description}
              </p>

              {/* Fast parameters */}
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-900/60 font-mono text-xs">
                <div className="space-y-1">
                  <span className="text-slate-500 uppercase tracking-wider text-[10px] block">Role & Impact</span>
                  <span className="text-slate-300 font-bold flex items-center gap-1.5">
                    <Briefcase size={12} className="text-sky-500" />
                    Full Stack Developer
                  </span>
                </div>
                <div className="space-y-1">
                  <span className="text-slate-500 uppercase tracking-wider text-[10px] block">Client & Scope</span>
                  <span className="text-slate-300 font-bold flex items-center gap-1.5">
                    <User size={12} className="text-sky-500" />
                    Personal Project
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                {project.liveDemoURL ? (
                  <a href={project.liveDemoURL} target="_blank" rel="noreferrer" className="w-full sm:w-auto">
                    <Button variant="primary" size="lg" icon={ExternalLink} className="w-full">
                      Live Demonstration
                    </Button>
                  </a>
                ) : (
                  <span className="w-full sm:w-auto px-6 py-3.5 rounded-xl text-center text-xs font-mono font-bold bg-slate-900/40 text-slate-600 border border-slate-850/40 select-none cursor-not-allowed inline-flex items-center justify-center gap-2">
                    <ExternalLink size={14} /> Live Demo Unavailable
                  </span>
                )}

                <a href={project.githubURL || '#'} target="_blank" rel="noreferrer" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" icon={Github} className="w-full">
                    GitHub Repository
                  </Button>
                </a>

                <Link to="/projects" className="w-full sm:w-auto">
                  <Button variant="ghost" size="lg" icon={ArrowLeft} className="w-full text-slate-400 hover:text-white">
                    Back to Gallery
                  </Button>
                </Link>
              </div>

            </div>

          </div>
        </AnimatedContainer>

        {/* ==================== 3. SPLIT MAIN CONTENT / SIDEBAR ==================== */}
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8 text-left">
          
          {/* Main Case Study details (Left Side - 8/12) */}
          <div className="w-full lg:w-8/12 space-y-12">
            
            {/* Overview Card */}
            <AnimatedContainer delay={0.2} direction="up" className="p-6 sm:p-8 rounded-2xl bg-slate-900/30 border border-slate-850/60 backdrop-blur-sm space-y-4">
              <h2 className="text-xl sm:text-2xl font-sans font-black text-slate-200 tracking-tight flex items-center gap-2">
                <Layers size={18} className="text-sky-500" /> Case Study Narrative
              </h2>
              <div className="text-slate-400 text-sm leading-relaxed space-y-4 font-sans">
                <p>{project.longDescription}</p>
                <p>This application was engineered with absolute focus on decoupled architectural performance, visual fluidity, and bulletproof security protocols. From client responsiveness to robust backend transactions, every line of code was crafted to showcase clean software engineering practices.</p>
              </div>
            </AnimatedContainer>

            {/* Key Features Block */}
            <AnimatedContainer delay={0.25} direction="up" className="space-y-6">
              <h2 className="text-xl sm:text-2xl font-sans font-black text-slate-200 tracking-tight flex items-center gap-2">
                <Award size={18} className="text-sky-500" /> Core Engineered Features
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.features?.map((feat, i) => {
                  const IconComp = resolveIcon(feat.iconName);
                  return (
                    <div 
                      key={i} 
                      className="p-5 rounded-xl bg-slate-900/20 border border-slate-850 hover:border-sky-500/20 transition-all flex items-start gap-4 group"
                    >
                      <div className="p-2.5 rounded-lg bg-slate-950 border border-slate-900 text-sky-400 group-hover:text-sky-300 group-hover:scale-105 transition-all">
                        <IconComp size={16} />
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-xs sm:text-sm font-sans font-extrabold text-slate-200 group-hover:text-sky-400 transition-colors">
                          {feat.title}
                        </h3>
                        <p className="text-[11px] sm:text-xs text-slate-400 leading-normal font-mono">
                          {feat.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </AnimatedContainer>

            {/* Technology Stack Details */}
            <AnimatedContainer delay={0.3} direction="up" className="p-6 sm:p-8 rounded-2xl bg-slate-900/30 border border-slate-850/60 backdrop-blur-sm space-y-6">
              <h2 className="text-xl sm:text-2xl font-sans font-black text-slate-200 tracking-tight flex items-center gap-2">
                <Cpu size={18} className="text-sky-500" /> Technology Classification Stack
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Frontend & Client */}
                {techCategories.frontend.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <LayoutGrid size={11} className="text-sky-500" /> Frontend & UI Layer
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {techCategories.frontend.map(t => (
                        <span key={t} className="text-[10px] font-mono bg-slate-950 border border-slate-900/60 px-2.5 py-1 rounded text-slate-300 font-semibold">{t}</span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Backend Server */}
                {techCategories.backend.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <Terminal size={11} className="text-sky-500" /> Backend Systems
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {techCategories.backend.map(t => (
                        <span key={t} className="text-[10px] font-mono bg-slate-950 border border-slate-900/60 px-2.5 py-1 rounded text-slate-300 font-semibold">{t}</span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Database Engine */}
                {techCategories.database.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <Database size={11} className="text-sky-500" /> Databases & Storage
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {techCategories.database.map(t => (
                        <span key={t} className="text-[10px] font-mono bg-slate-950 border border-slate-900/60 px-2.5 py-1 rounded text-slate-300 font-semibold">{t}</span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Artificial Intelligence */}
                {techCategories.ai.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <Sparkles size={11} className="text-sky-500" /> Artificial Intelligence
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {techCategories.ai.map(t => (
                        <span key={t} className="text-[10px] font-mono bg-slate-950 border border-slate-900/60 px-2.5 py-1 rounded text-slate-300 font-semibold">{t}</span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Deployment & DevOps */}
                {techCategories.devops.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <Settings size={11} className="text-sky-500" /> DevOps & Tools
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {techCategories.devops.map(t => (
                        <span key={t} className="text-[10px] font-mono bg-slate-950 border border-slate-900/60 px-2.5 py-1 rounded text-slate-300 font-semibold">{t}</span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Other/Unclassified */}
                {techCategories.others.length > 0 && (
                  <div className="space-y-2">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                      <Workflow size={11} className="text-sky-500" /> Other Core Components
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {techCategories.others.map(t => (
                        <span key={t} className="text-[10px] font-mono bg-slate-950 border border-slate-900/60 px-2.5 py-1 rounded text-slate-300 font-semibold">{t}</span>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            </AnimatedContainer>

            {/* Project Gallery Grid Section */}
            {project.screenshots && project.screenshots.length > 0 && (
              <AnimatedContainer delay={0.35} direction="up" className="space-y-6">
                <h2 className="text-xl sm:text-2xl font-sans font-black text-slate-200 tracking-tight flex items-center gap-2">
                  <LayoutGrid size={18} className="text-sky-500" /> Captured Interfaces & Visual Gallery
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.screenshots.map((screen, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => openLightbox(idx)}
                      className="rounded-2xl overflow-hidden aspect-video bg-slate-950 border border-slate-900 relative group cursor-pointer"
                    >
                      <img 
                        src={screen} 
                        alt={`${project.title} Screenshot View ${idx + 1}`} 
                        loading="lazy" 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-[1.03] transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-100 group-hover:opacity-0 transition-opacity" />
                      <div className="absolute inset-0 border-2 border-transparent group-hover:border-sky-500/10 rounded-2xl transition-all" />
                      <span className="absolute bottom-3 left-3 text-[9px] font-mono text-slate-500 bg-slate-950/80 px-2 py-1 rounded border border-slate-900/60 backdrop-blur-sm group-hover:text-white transition-colors">
                        Expand Panel {idx + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </AnimatedContainer>
            )}

            {/* Architecture Section */}
            <AnimatedContainer delay={0.4} direction="up" className="p-6 sm:p-8 rounded-2xl bg-slate-900/30 border border-slate-850/60 backdrop-blur-sm space-y-6">
              <h2 className="text-xl sm:text-2xl font-sans font-black text-slate-200 tracking-tight flex items-center gap-2">
                <Workflow size={18} className="text-sky-500" /> Systems Architecture Map
              </h2>
              
              <div className="rounded-xl overflow-hidden aspect-video bg-slate-950 border border-slate-900 relative">
                <img 
                  src={project.architectureImage || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&auto=format&fit=crop&q=60'} 
                  alt="Architectural System Schematics" 
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-35"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-slate-950/60" />
                
                {/* Structural Diagram Placeholder Label */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 space-y-2">
                  <div className="p-3 rounded-full bg-slate-900/90 border border-sky-500/20 text-sky-400">
                    <Settings size={28} className="animate-spin-slow" />
                  </div>
                  <span className="text-xs font-mono font-bold text-slate-200">Structural Schematic Visualization Map</span>
                  <span className="text-[10px] font-mono text-slate-500 max-w-sm">Architecture blueprints illustrate multi-tier module dependencies, secure microservice transactions, and cache nodes pipelines.</span>
                </div>
              </div>

              <div className="space-y-3 font-sans text-slate-400 text-sm leading-relaxed">
                <p>The system is architected as an offline-first decoupling loop. In client-side configurations, a unified local cache manages layout frames, while backend pipelines handle state transitions, database queries, and third-party integrations (such as the Gemini AI interface) asynchronously to avoid main-thread performance blockages.</p>
              </div>
            </AnimatedContainer>

            {/* Challenges & Solutions */}
            <AnimatedContainer delay={0.45} direction="up" className="space-y-6">
              <h2 className="text-xl sm:text-2xl font-sans font-black text-slate-200 tracking-tight flex items-center gap-2">
                <AlertTriangle size={18} className="text-sky-500" /> Engineering Challenges & Resolutions
              </h2>
              <div className="space-y-4">
                {project.challenges?.map((chal, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-slate-900/20 border border-slate-850 text-slate-300 space-y-4 text-sm font-sans leading-relaxed">
                    
                    <div className="flex gap-3 items-start">
                      <div className="px-2 py-1 rounded bg-amber-950/80 text-amber-400 text-[10px] font-mono font-bold uppercase tracking-wider border border-amber-500/10 mt-0.5">
                        Problem
                      </div>
                      <p className="font-semibold text-slate-100">{chal.problem}</p>
                    </div>

                    <div className="flex gap-3 items-start border-t border-slate-850/60 pt-3">
                      <div className="px-2 py-1 rounded bg-emerald-950/80 text-emerald-400 text-[10px] font-mono font-bold uppercase tracking-wider border border-emerald-500/10 mt-0.5">
                        Solution
                      </div>
                      <p className="text-slate-400">{chal.solution}</p>
                    </div>

                    <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-900/60 font-mono text-xs text-slate-500 flex gap-2 items-start">
                      <Info size={14} className="text-sky-500/80 flex-shrink-0 mt-0.5" />
                      <span>Takeaway: <strong className="text-slate-400 font-semibold">{chal.learning}</strong></span>
                    </div>

                  </div>
                ))}
              </div>
            </AnimatedContainer>

            {/* Lessons Learned */}
            <AnimatedContainer delay={0.5} direction="up" className="space-y-6">
              <h2 className="text-xl sm:text-2xl font-sans font-black text-slate-200 tracking-tight flex items-center gap-2">
                <BookOpen size={18} className="text-sky-500" /> Crucial Lessons Learned
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Learn Card 1 */}
                <div className="p-5 rounded-xl bg-slate-900/20 border border-slate-850 space-y-2 text-left">
                  <div className="p-1.5 rounded-lg bg-sky-950/40 border border-sky-500/10 text-sky-400 w-fit">
                    <Workflow size={14} />
                  </div>
                  <h3 className="text-xs sm:text-sm font-sans font-extrabold text-slate-200">Decoupled Systems Architecture</h3>
                  <p className="text-[11px] sm:text-xs text-slate-400 font-mono leading-relaxed">Designing clean abstractions allows individual modules to scale dynamically without corrupting downstream database connections.</p>
                </div>

                {/* Learn Card 2 */}
                <div className="p-5 rounded-xl bg-slate-900/20 border border-slate-850 space-y-2 text-left">
                  <div className="p-1.5 rounded-lg bg-indigo-950/40 border border-indigo-500/10 text-indigo-400 w-fit">
                    <Database size={14} />
                  </div>
                  <h3 className="text-xs sm:text-sm font-sans font-extrabold text-slate-200">Transactional Safety & Caching</h3>
                  <p className="text-[11px] sm:text-xs text-slate-400 font-mono leading-relaxed">Handling high-velocity reads requires strategic cache-control pipelines (like Redis or client localStorage buffers) to bypass db pressure.</p>
                </div>

                {/* Learn Card 3 */}
                <div className="p-5 rounded-xl bg-slate-900/20 border border-slate-850 space-y-2 text-left">
                  <div className="p-1.5 rounded-lg bg-purple-950/40 border border-purple-500/10 text-purple-400 w-fit">
                    <Cpu size={14} />
                  </div>
                  <h3 className="text-xs sm:text-sm font-sans font-extrabold text-slate-200">Performant Layout Renders</h3>
                  <p className="text-[11px] sm:text-xs text-slate-400 font-mono leading-relaxed">Limiting active elements, lazy-loading bulky image formats, and batching layout updates prevents CPU thermal-throttling on mobile devices.</p>
                </div>

                {/* Learn Card 4 */}
                <div className="p-5 rounded-xl bg-slate-900/20 border border-slate-850 space-y-2 text-left">
                  <div className="p-1.5 rounded-lg bg-emerald-950/40 border border-emerald-500/10 text-emerald-400 w-fit">
                    <CheckCircle size={14} />
                  </div>
                  <h3 className="text-xs sm:text-sm font-sans font-extrabold text-slate-200">State Management Integrity</h3>
                  <p className="text-[11px] sm:text-xs text-slate-400 font-mono leading-relaxed">Maintaining absolute source-of-truth structures mitigates infinite loops, rendering bugs, and caching race states in complex apps.</p>
                </div>

              </div>
            </AnimatedContainer>

            {/* Future Roadmap / Improvements */}
            <AnimatedContainer delay={0.55} direction="up" className="p-6 sm:p-8 rounded-2xl bg-slate-900/30 border border-slate-850/60 backdrop-blur-sm space-y-4">
              <h2 className="text-xl sm:text-2xl font-sans font-black text-slate-200 tracking-tight flex items-center gap-2">
                <Target size={18} className="text-sky-500" /> Future Improvements & Roadmap
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 font-mono">Continuous development is central to software design. Here is the scheduled structural roadmap for this project:</p>
              
              <ul className="space-y-2.5 pt-2">
                {project.futureImprovements?.map((item, idx) => (
                  <li key={idx} className="flex gap-3 items-start text-xs sm:text-sm font-sans text-slate-300">
                    <span className="w-5 h-5 rounded border border-sky-500/20 bg-sky-950/20 flex items-center justify-center flex-shrink-0 mt-0.5 text-sky-400 font-mono text-[10px] font-bold">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed font-mono text-slate-400">{item}</span>
                  </li>
                ))}
              </ul>
            </AnimatedContainer>

          </div>

          {/* Project Sidebar metadata (Right Side - 4/12) */}
          <div className="w-full lg:w-4/12 space-y-8">
            
            {/* Sidebar Meta Grid Card */}
            <AnimatedContainer delay={0.2} direction="up" className="p-6 rounded-2xl bg-slate-950/40 border border-slate-850 backdrop-blur-md space-y-6">
              <h3 className="text-sm font-mono font-bold tracking-wider text-slate-400 uppercase border-b border-slate-900 pb-3">
                Project Particulars
              </h3>

              <div className="space-y-4 text-xs font-mono">
                
                {/* Meta Row 1 */}
                <div className="flex items-center justify-between py-1.5 border-b border-slate-900/40">
                  <span className="text-slate-500 flex items-center gap-1.5"><Activity size={12} className="text-sky-500" /> Current Status</span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${getStatusBadgeStyles(project.projectStatus)}`}>
                    {project.projectStatus || 'Completed'}
                  </span>
                </div>

                {/* Meta Row 2 */}
                <div className="flex items-center justify-between py-1.5 border-b border-slate-900/40">
                  <span className="text-slate-500 flex items-center gap-1.5"><Calendar size={12} className="text-sky-500" /> Release Date</span>
                  <span className="text-slate-300 font-bold">{project.completionDate || '2026-07'}</span>
                </div>

                {/* Meta Row 3 */}
                <div className="flex items-center justify-between py-1.5 border-b border-slate-900/40">
                  <span className="text-slate-500 flex items-center gap-1.5"><User size={12} className="text-sky-500" /> Engineering Team</span>
                  <span className="text-slate-300 font-bold">Solo Developer</span>
                </div>

                {/* Meta Row 4 */}
                <div className="flex items-center justify-between py-1.5 border-b border-slate-900/40">
                  <span className="text-slate-500 flex items-center gap-1.5"><Briefcase size={12} className="text-sky-500" /> Dynamic Role</span>
                  <span className="text-slate-300 font-bold">Lead Architect</span>
                </div>

                {/* Meta Row 5 */}
                <div className="flex items-center justify-between py-1.5 border-b border-slate-900/40">
                  <span className="text-slate-500 flex items-center gap-1.5"><LayoutGrid size={12} className="text-sky-500" /> Domain Focus</span>
                  <span className="text-slate-300 font-bold">{project.category}</span>
                </div>

                {/* Meta Row 6 */}
                <div className="flex items-center justify-between py-1.5 border-b border-slate-900/40">
                  <span className="text-slate-500 flex items-center gap-1.5"><Cpu size={12} className="text-sky-500" /> Tech Count</span>
                  <span className="text-sky-400 font-black">{project.technologies?.length || 0} Modules</span>
                </div>

                {/* Meta Row 7 */}
                <div className="flex items-center justify-between py-1.5">
                  <span className="text-slate-500 flex items-center gap-1.5"><Clock size={12} className="text-sky-500" /> Last Audit</span>
                  <span className="text-slate-400 font-bold">July 2026</span>
                </div>

              </div>

              {/* Sidebar Quick URLs */}
              <div className="space-y-2.5 pt-2">
                {project.liveDemoURL ? (
                  <a 
                    href={project.liveDemoURL} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono text-[10px] font-black tracking-widest uppercase rounded-lg transition-all shadow-md hover:shadow-sky-500/20 active:scale-95"
                  >
                    <span>Launch Application</span>
                    <ExternalLink size={11} />
                  </a>
                ) : (
                  <span className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-slate-900 text-slate-600 font-mono text-[10px] font-bold tracking-widest uppercase rounded-lg select-none cursor-not-allowed border border-slate-850/40">
                    <span>Demo Unavailable</span>
                  </span>
                )}

                <a 
                  href={project.githubURL || '#'} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 text-slate-300 font-mono text-[10px] font-bold tracking-widest uppercase rounded-lg transition-all active:scale-95"
                >
                  <Github size={11} />
                  <span>Inspect Codebase</span>
                </a>
              </div>

            </AnimatedContainer>

            {/* Resume Placeholder Download Promo */}
            <AnimatedContainer delay={0.25} direction="up" className="p-5 rounded-2xl bg-slate-900/10 border border-dashed border-slate-800 space-y-4">
              <div className="p-2.5 rounded-xl bg-slate-900/60 border border-slate-850 text-sky-400 w-fit">
                <FileText size={18} />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs sm:text-sm font-sans font-extrabold text-slate-200">Need a printable file?</h4>
                <p className="text-[11px] sm:text-xs text-slate-500 font-mono leading-relaxed">Download a comprehensive PDF summary of all projects, experience levels, and certifications.</p>
              </div>
              <a 
                href={resumeFilePath} 
                download={resumeFileName} 
                className="w-full inline-block"
              >
                <button className="w-full py-2 bg-slate-950 border border-slate-800 text-[10px] font-mono tracking-widest uppercase rounded-lg font-bold text-slate-400 hover:text-white hover:border-slate-700 transition-all cursor-pointer">
                  Download Resume Summary
                </button>
              </a>
            </AnimatedContainer>

          </div>

        </div>

        {/* ==================== 4. RELATED PROJECTS GRID ==================== */}
        {relatedProjects.length > 0 && (
          <AnimatedContainer delay={0.6} direction="up" className="max-w-6xl mx-auto space-y-6 pt-6">
            <div className="text-left border-b border-slate-900 pb-4">
              <h2 className="text-xl sm:text-2xl font-sans font-black text-slate-100 tracking-tight">
                Recommended Similar Projects
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 font-mono mt-1">
                Explore adjacent engineering case studies showcasing matching technologies.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProjects.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </AnimatedContainer>
        )}

        {/* ==================== 5. CALL TO ACTION SECTION ==================== */}
        <AnimatedContainer delay={0.65} direction="up">
          <div className="relative rounded-3xl p-8 sm:p-12 overflow-hidden border border-slate-850 bg-slate-950/30 backdrop-blur-md max-w-4xl mx-auto shadow-xl text-center">
            {/* Background circular gradients */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-sky-500/5 blur-3xl pointer-events-none" />
            
            <div className="relative space-y-6 max-w-xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-sans font-black tracking-tight text-slate-100">
                Interested in this project?
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 font-mono leading-relaxed max-w-md mx-auto">
                If you have questions about this codebase's architecture, want to discuss licensing, or need a dedicated developer for collaboration, feel free to reach out.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
                <Link to="/projects" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" icon={LayoutGrid} className="w-full">
                    View More Projects
                  </Button>
                </Link>
                <Link to="/contact" className="w-full sm:w-auto">
                  <Button variant="primary" size="lg" icon={Mail} className="w-full font-black">
                    Contact Me
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </AnimatedContainer>

      </PageContainer>

      {/* ==================== GALLERY LIGHTBOX IMAGE MODAL ==================== */}
      <AnimatePresence>
        {isModalOpen && project.screenshots && project.screenshots.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsModalOpen(false)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950/90 backdrop-blur-md p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox gallery"
          >
            {/* Close button (top right) */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-all cursor-pointer hover:border-sky-500/30 active:scale-95"
              aria-label="Close modal dialog"
            >
              <X size={20} />
            </button>

            {/* Dynamic modal container wrapper */}
            <div 
              onClick={(e) => e.stopPropagation()} 
              className="relative max-w-5xl w-full flex flex-col items-center justify-center"
            >
              {/* Image Frame */}
              <motion.div 
                key={activeImageIdx}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl overflow-hidden max-h-[70vh] border border-slate-850/60 bg-slate-950"
              >
                <img
                  src={project.screenshots[activeImageIdx]}
                  alt={`${project.title} Interface Fullscreen View ${activeImageIdx + 1}`}
                  referrerPolicy="no-referrer"
                  className="max-h-[70vh] object-contain w-auto mx-auto"
                />
              </motion.div>

              {/* Slider control arrows (only show if multiple screenshots) */}
              {project.screenshots.length > 1 && (
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-2 sm:px-6 pointer-events-none">
                  <button
                    onClick={() => setActiveImageIdx((prev) => (prev - 1 + project.screenshots.length) % project.screenshots.length)}
                    className="p-2 sm:p-3 rounded-full bg-slate-900/90 border border-slate-800 text-slate-400 hover:text-white transition-all pointer-events-auto cursor-pointer hover:border-sky-500/30 hover:scale-105 active:scale-95"
                    aria-label="Previous screenshot"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    onClick={() => setActiveImageIdx((prev) => (prev + 1) % project.screenshots.length)}
                    className="p-2 sm:p-3 rounded-full bg-slate-900/90 border border-slate-800 text-slate-400 hover:text-white transition-all pointer-events-auto cursor-pointer hover:border-sky-500/30 hover:scale-105 active:scale-95"
                    aria-label="Next screenshot"
                  >
                    <ChevronRight size={20} />
                  </button>
                </div>
              )}

              {/* Slider Indicator & Meta */}
              <div className="mt-4 flex flex-col items-center space-y-1 text-center text-xs font-mono text-slate-400">
                <span className="font-semibold text-slate-200">
                  Panel {activeImageIdx + 1} of {project.screenshots.length}
                </span>
                <span className="text-[10px] text-slate-500">
                  Use ESC to exit • Arrow keys to slide
                </span>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
