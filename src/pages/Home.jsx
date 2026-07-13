import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { TypeAnimation } from 'react-type-animation';
import { Download, ArrowRight, Mail, Mouse } from 'lucide-react';
import * as Icons from 'lucide-react';

import { useLanguage } from '../context/LanguageContext';
import { socialLinks } from '../data/socialLinks';
import GradientBackground from '../components/GradientBackground';
import ParticleBackground from '../components/ParticleBackground';
import HeroImageContainer from '../components/HeroImageContainer';

// Prompt 3B-1 Core imports
import { statisticsData } from '../data/statistics';
import { featuredSkills } from '../data/skills';
import StatisticCard from '../components/StatisticCard';
import SkillPreviewCard from '../components/SkillPreviewCard';

// Prompt 3B-2 Core imports
import { projectsData } from '../data/projects';
import { experienceData } from '../data/experience';
import FeaturedProjectCard from '../components/FeaturedProjectCard';
import ExperiencePreviewCard from '../components/ExperiencePreviewCard';

// Prompt 3B-3 Core imports
import GitHubPreview from '../components/GitHubPreview';
import LatestBlogPreview from '../components/LatestBlogPreview';
import FinalCTA from '../components/FinalCTA';

export default function Home() {
  const { t } = useLanguage();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // Calculate mouse coordinates relative to center of the viewport for Parallax effect
  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    
    setMousePosition({
      x: (clientX / innerWidth) - 0.5,
      y: (clientY / innerHeight) - 0.5,
    });
  };

  // Reset coordinates smoothly on mouse leave
  const handleMouseLeave = () => {
    setMousePosition({ x: 0, y: 0 });
  };

  // Safe scroll past viewport height to the stats section
  const handleScrollDown = () => {
    const statsSection = document.getElementById('quick-statistics');
    if (statsSection) {
      statsSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({
        top: window.innerHeight - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="w-full relative min-h-screen bg-transparent text-slate-800 dark:text-slate-100 flex flex-col overflow-x-hidden">
      <Helmet>
        <title>{t('home.heroTitle')} | Personal Portfolio</title>
        <meta name="description" content={t('home.heroDesc')} />
        <meta name="keywords" content="Prathamesh Agalave, Developer, Portfolio, Student, React, Full Stack, Python, AI Engineer, Pune" />
      </Helmet>

      {/* 1. HERO SECTION */}
      <div 
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative min-h-[calc(100vh-6rem)] w-full flex items-center justify-center overflow-hidden py-6 lg:py-0 select-none"
      >
        {/* LAYERED BACKGROUNDS */}
        <GradientBackground />
        <ParticleBackground />

        {/* Dynamic Cursor-Tracking Glow Core */}
        <div 
          className="absolute pointer-events-none rounded-full blur-[130px] bg-sky-500/10 dark:bg-sky-500/15 transition-transform duration-500 ease-out z-0"
          style={{
            width: '500px',
            height: '500px',
            transform: `translate(${mousePosition.x * 250}px, ${mousePosition.y * 250}px)`,
            left: 'calc(50% - 250px)',
            top: 'calc(50% - 250px)',
          }}
          aria-hidden="true"
        />

        {/* Low-opacity elegant Grid matrix overlay */}
        <div 
          className="absolute inset-0 bg-[radial-gradient(rgba(14,165,233,0.06)_1px,transparent_1px)] [background-size:32px_32px] opacity-60 pointer-events-none z-0" 
          aria-hidden="true"
        />

        {/* 2. MAIN GRID CONTAINER */}
      <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-0 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center z-10">
        
        {/* LEFT COLUMN: Content Column (Approx. 60%) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left space-y-6 sm:space-y-8">
          
          {/* Greeting Statement */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-500/5 dark:bg-sky-500/10 border border-sky-500/20 shadow-inner"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
            <span className="text-[11px] sm:text-xs font-mono font-semibold tracking-widest text-sky-400 uppercase">
              {t('global.greeting')}
            </span>
          </motion.div>

          {/* Main Heading (Name) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-1"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-sky-200 to-sky-400 leading-none pb-2">
              {t('home.heroTitle')}
            </h1>
          </motion.div>

          {/* Typing Animation Subheading */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="min-h-[2.5rem] flex items-center font-mono text-sm sm:text-lg md:text-xl font-medium tracking-wide text-sky-400"
          >
            <span className="mr-1.5 text-slate-400 font-normal">I am a</span>
            <TypeAnimation
              sequence={[
                'Computer Science Diploma Student',
                1800,
                'Full Stack Web Developer',
                1800,
                'Python Developer',
                1800,
                'AI Enthusiast',
                1800,
                'Building Real World Applications',
                1800,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400 cursor-blink border-r-2 border-sky-400 pr-1"
            />
          </motion.div>

          {/* Short introduction paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed font-mono"
          >
            I am a results-driven developer passionate about building highly performant, practical full-stack web applications and solving real-world challenges. With a strong interest in Artificial Intelligence, I continuously learn and integrate intelligent models into modern codebases, with the career goal of becoming a pioneering Full Stack AI Engineer.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap gap-4 w-full"
          >
            {/* 1. Download Resume */}
            <motion.a
              href="/resume/resume-placeholder.pdf"
              download="Prathamesh_Agalave_Resume.pdf"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-slate-950 font-mono text-[11px] font-extrabold tracking-wider uppercase transition-shadow shadow-lg shadow-sky-500/15 hover:shadow-sky-400/25 cursor-pointer relative overflow-hidden group focus:outline-none focus:ring-2 focus:ring-sky-500"
              aria-label="Download Prathamesh Agalave's Resume"
            >
              <Download className="w-4 h-4" />
              <span>{t('global.downloadResume')}</span>
              {/* Ripple Hover Effect Layer */}
              <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.a>

            {/* 2. View Projects */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/projects"
                className="flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-800/80 bg-slate-900/40 hover:bg-slate-900/80 hover:border-sky-500/30 text-slate-200 hover:text-sky-400 font-mono text-[11px] font-extrabold tracking-wider uppercase transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-500"
                aria-label="View Prathamesh Agalave's Projects"
              >
                <span>{t('global.viewProjects')}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* 3. Contact Me */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/contact"
                className="flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-800/80 bg-slate-900/40 hover:bg-slate-900/80 hover:border-sky-500/30 text-slate-200 hover:text-sky-400 font-mono text-[11px] font-extrabold tracking-wider uppercase transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-500"
                aria-label="Navigate to Contact Page"
              >
                <Mail className="w-4 h-4" />
                <span>{t('global.contactMe')}</span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Social Channels Panel */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col space-y-3 pt-4"
          >
            <span className="text-[10px] text-slate-500 font-mono font-bold tracking-widest uppercase">
              // CONNECT CHANNELS
            </span>
            <div className="flex items-center gap-3" role="list">
              {socialLinks.map((link) => {
                const IconComponent = Icons[link.iconName];
                return (
                  <motion.a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={link.tooltip}
                    whileHover={{ scale: 1.15, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="group relative p-2.5 rounded-xl border border-slate-800 bg-slate-900/40 text-slate-400 hover:text-sky-400 hover:border-sky-500/30 hover:shadow-[0_0_15px_rgba(56,189,248,0.2)] transition-all duration-300 cursor-pointer"
                    role="listitem"
                  >
                    {IconComponent && <IconComponent size={18} />}
                    
                    {/* CSS Hover Tooltip */}
                    <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-950 text-slate-100 text-[10px] font-mono tracking-widest py-1 px-2.5 rounded border border-slate-800 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-30 shadow-xl">
                      {link.label}
                    </span>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

        </div>

        {/* RIGHT COLUMN: Interactive Visual Column (Approx. 40%) */}
        <div className="lg:col-span-5 flex items-center justify-center relative min-h-[360px] md:min-h-[440px] z-10">
          <HeroImageContainer mousePosition={mousePosition} />
        </div>

      </div>

      {/* 3. SCROLL DOWN INDICATOR */}
      <motion.button
        onClick={handleScrollDown}
        initial={{ opacity: 0 }}
        animate={{ opacity: [0.2, 0.8, 0.2] }}
        transition={{
          opacity: { duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: 1.6 },
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer group z-20 focus:outline-none focus:ring-1 focus:ring-sky-500 rounded p-1"
        aria-label="Scroll down to Next Section"
      >
        <span className="text-[9px] font-mono font-bold tracking-widest text-slate-500 group-hover:text-sky-400 transition-colors uppercase">
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Mouse className="w-5 h-5 text-slate-500 group-hover:text-sky-400 transition-colors" />
        </motion.div>
      </motion.button>
    </div>

    {/* 2. QUICK STATISTICS SECTION */}
    <section 
      id="quick-statistics" 
      className="relative py-20 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto overflow-hidden"
    >
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-sky-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-10 right-10 w-[300px] h-[300px] bg-indigo-500/5 blur-[110px] rounded-full pointer-events-none" />

      {/* Section Heading */}
      <div className="relative text-center max-w-3xl mx-auto mb-16 space-y-3 z-10">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-sm font-mono font-bold tracking-widest text-sky-400 uppercase"
        >
          // PERFORMANCE METRICS
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-sky-300 pb-1"
        >
          Professional Highlights
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-sm text-slate-400 font-mono leading-relaxed max-w-2xl mx-auto"
        >
          A quick overview of my learning journey, technical expertise, internship experience, and development progress.
        </motion.p>
      </div>

      {/* Statistics Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
        {statisticsData.map((stat, idx) => (
          <StatisticCard key={stat.id} stat={stat} index={idx} />
        ))}
      </div>

      {/* Dynamic Fading Divider Line */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-800/80 to-transparent mt-24" />
    </section>

    {/* 3. FEATURED SKILLS SECTION */}
    <section 
      id="featured-skills" 
      className="relative pb-24 pt-12 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto overflow-hidden"
    >
      {/* Subtle decorative glow */}
      <div className="absolute top-1/4 right-5 w-[400px] h-[400px] bg-sky-500/5 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 left-5 w-[350px] h-[350px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Section Heading */}
      <div className="relative text-center max-w-3xl mx-auto mb-16 space-y-3 z-10">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-sm font-mono font-bold tracking-widest text-sky-400 uppercase"
        >
          // SKILLSET PREVIEW
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-indigo-300 pb-1"
        >
          Core Technologies
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-sm text-slate-400 font-mono leading-relaxed max-w-2xl mx-auto"
        >
          Technologies I use to build modern web applications, APIs, and AI-powered solutions.
        </motion.p>
      </div>

      {/* Skills Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-stretch">
        {featuredSkills.map((skill, idx) => (
          <SkillPreviewCard key={skill.name} skill={skill} index={idx} />
        ))}
      </div>

      {/* View All Skills CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="flex justify-center mt-16 z-20 relative"
      >
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link
            to="/skills"
            className="flex items-center gap-2.5 px-8 py-4 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-900/90 hover:border-sky-500/45 text-slate-200 hover:text-sky-400 font-mono text-[11px] sm:text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-lg shadow-sky-500/5 hover:shadow-sky-500/15 cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-500/50"
            aria-label="View all skills and certifications page"
          >
            <span>View All Skills</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </motion.div>
    </section>

    {/* 4. FEATURED PROJECTS PREVIEW SECTION */}
    <section 
      id="featured-projects" 
      className="relative py-24 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto overflow-hidden border-t border-slate-900/60"
    >
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/3 left-10 w-[450px] h-[300px] bg-sky-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-5 w-[450px] h-[300px] bg-indigo-500/5 blur-[130px] rounded-full pointer-events-none" />

      {/* Section Heading */}
      <div className="relative text-center max-w-3xl mx-auto mb-16 space-y-3 z-10">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-sm font-mono font-bold tracking-widest text-sky-400 uppercase"
        >
          // SELECTED WORK PREVIEW
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-sky-300 pb-1"
        >
          {t('home.projects.title')}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-sm text-slate-400 font-mono leading-relaxed max-w-2xl mx-auto"
        >
          {t('home.projects.subtitle')}
        </motion.p>
      </div>

      {/* Featured Projects Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
        {projectsData
          .filter(project => project.isFeatured)
          .slice(0, 3)
          .map((project, idx) => (
            <FeaturedProjectCard key={project.id || idx} project={project} index={idx} />
          ))
        }
      </div>

      {/* View All Projects CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="flex justify-center mt-16 z-20 relative"
      >
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link
            to="/projects"
            className="flex items-center gap-2.5 px-8 py-4 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-900/90 hover:border-sky-500/45 text-slate-200 hover:text-sky-400 font-mono text-[11px] sm:text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-lg shadow-sky-500/5 hover:shadow-sky-500/15 cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-500/50"
            aria-label="View all projects portfolio page"
          >
            <span>{t('home.projects.viewAll')}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </motion.div>
    </section>

    {/* 5. EXPERIENCE PREVIEW SECTION */}
    <section 
      id="experience-preview-section" 
      className="relative pb-24 pt-12 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto overflow-hidden border-t border-slate-900/40"
    >
      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 right-5 w-[450px] h-[450px] bg-sky-500/5 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 left-5 w-[400px] h-[400px] bg-indigo-500/5 blur-[130px] rounded-full pointer-events-none" />

      {/* Section Heading */}
      <div className="relative text-center max-w-3xl mx-auto mb-16 space-y-3 z-10">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-sm font-mono font-bold tracking-widest text-indigo-400 uppercase"
        >
          // WORK HISTORY SNEAK PEEK
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-indigo-300 pb-1"
        >
          {t('home.experience.title')}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-sm text-slate-400 font-mono leading-relaxed max-w-2xl mx-auto"
        >
          {t('home.experience.subtitle')}
        </motion.p>
      </div>

      {/* Grid containing both the vertical progression timeline and the experience preview card */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* TIMELINE ACCENT COLUMN (Lg: 4 columns) */}
        <div className="lg:col-span-4 space-y-6 lg:border-r lg:border-slate-800/40 lg:pr-8">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-6">
            Career Timeline Highlight
          </h4>
          
          <div className="relative pl-6 border-l-2 border-slate-800/60 space-y-8">
            {/* Timeline item 1: Active Intern */}
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative"
            >
              <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-sky-500 border-4 border-slate-950 shadow-[0_0_10px_rgba(56,189,248,0.5)] animate-pulse" />
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-sky-400 bg-sky-500/10 border border-sky-500/20 px-2 py-0.5 rounded">
                  Present
                </span>
                <h5 className="text-sm font-sans font-extrabold text-slate-200">Python AI/ML Intern</h5>
                <p className="text-xs font-mono text-slate-500 font-bold">Dream Webies Private Limited</p>
              </div>
            </motion.div>

            {/* Timeline item 2: Computer Engineering */}
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -left-[29px] top-1.5 w-3 h-3 rounded-full bg-slate-850 border-2 border-slate-950 hover:bg-indigo-400 hover:shadow-[0_0_8px_rgba(129,140,248,0.5)] transition-colors" />
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-slate-500">
                  2024 - Present
                </span>
                <h5 className="text-sm font-sans font-bold text-slate-300">Computer Engineering Student</h5>
                <p className="text-xs font-mono text-slate-500">Focussing on AI algorithms & Full Stack Architecture</p>
              </div>
            </motion.div>

            {/* Timeline item 3: Entry into dev */}
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="relative"
            >
              <div className="absolute -left-[29px] top-1.5 w-3 h-3 rounded-full bg-slate-800 border-2 border-slate-950" />
              <div className="space-y-1">
                <span className="text-[10px] font-mono text-slate-500">
                  2022
                </span>
                <h5 className="text-sm font-sans font-medium text-slate-400">First Lines of Code</h5>
                <p className="text-xs font-mono text-slate-500">Mastered basic algorithms & core object-oriented structures</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* EXPERIENCE CARD PREVIEW COLUMN (Lg: 8 columns) */}
        <div className="lg:col-span-8">
          {experienceData && experienceData.length > 0 ? (
            <ExperiencePreviewCard experience={experienceData[0]} index={0} />
          ) : (
            <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/20 font-mono text-xs text-slate-500 text-center">
              // Experience data missing or loading...
            </div>
          )}
        </div>

      </div>
    </section>

    {/* 6. GITHUB PREVIEW SECTION */}
    <GitHubPreview />

    {/* 7. LATEST BLOG PREVIEW SECTION */}
    <LatestBlogPreview />

    {/* 8. FINAL CALL TO ACTION SECTION */}
    <FinalCTA />

  </div>
);
}
