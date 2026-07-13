import { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Search, 
  SlidersHorizontal, 
  ArrowUpDown, 
  Terminal, 
  Layers, 
  Cpu, 
  Server, 
  Database, 
  Flame, 
  Cloud, 
  BookOpen, 
  Sparkles, 
  Code, 
  Clock, 
  ArrowRight,
  TrendingUp,
  Compass,
  Layout,
  Play,
  CheckCircle2,
  Award,
  Book,
  Mail,
  Workflow
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { skillsData, learningRoadmap } from '../data/skills';
import SkillCard from '../components/SkillCard';

export default function Skills() {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeSort, setActiveSort] = useState('name'); // 'name', 'category', 'projects'
  const [activeRoadmapStep, setActiveRoadmapStep] = useState(null);

  // Category title mappings
  const categoryLabels = {
    programming: 'Programming Languages',
    frontend: 'Frontend Development',
    backend: 'Backend Development',
    database: 'Database Technologies',
    ai: 'AI & Machine Learning',
    cloud: 'Cloud & Deployment',
    tools: 'Development Tools',
    softSkills: 'Soft Skills'
  };

  // 1. Calculate static overview statistics dynamically
  const stats = useMemo(() => {
    let techCount = 0;
    const activeCategories = [];
    
    Object.entries(skillsData).forEach(([catKey, list]) => {
      if (catKey !== 'currentlyLearning' && catKey !== 'softSkills') {
        techCount += list.length;
        activeCategories.push(catKey);
      }
    });

    return {
      totalTech: techCount,
      categoriesCount: activeCategories.length,
      devFocus: 'Full Stack AI',
      mindset: 'Continuous'
    };
  }, []);

  // 2. Map filters to database category keys
  const filterToCategoryMap = {
    programming: ['programming'],
    frontend: ['frontend'],
    backend: ['backend'],
    database: ['database'],
    ai: ['ai'],
    cloud: ['cloud'],
    tools: ['tools'],
    learning: ['currentlyLearning']
  };

  // 3. Filter and Sort logic
  const filteredCategories = useMemo(() => {
    const result = {};
    const query = searchQuery.toLowerCase().trim();

    Object.entries(skillsData).forEach(([categoryKey, list]) => {
      // Exclude softSkills and currentlyLearning from main list blocks
      if (categoryKey === 'softSkills' || categoryKey === 'currentlyLearning') return;

      // Filter by active category chip
      if (activeFilter !== 'all' && activeFilter !== categoryKey) return;

      // Filter individual skills inside category by search query
      const matchedSkills = list.filter(skill => {
        const matchesName = skill.name.toLowerCase().includes(query);
        const matchesDesc = skill.description.toLowerCase().includes(query);
        const matchesCat = categoryLabels[categoryKey]?.toLowerCase().includes(query);
        return matchesName || matchesDesc || matchesCat;
      });

      if (matchedSkills.length > 0) {
        // Sort individual skills based on user selection
        const sortedSkills = [...matchedSkills].sort((a, b) => {
          if (activeSort === 'name') {
            return a.name.localeCompare(b.name);
          } else if (activeSort === 'projects') {
            return (b.projectsCount || 0) - (a.projectsCount || 0);
          }
          return 0;
        });
        result[categoryKey] = sortedSkills;
      }
    });

    return result;
  }, [searchQuery, activeFilter, activeSort]);

  // Handle active learning filters independently
  const currentlyLearningFiltered = useMemo(() => {
    const list = skillsData.currentlyLearning || [];
    const query = searchQuery.toLowerCase().trim();
    if (!query) return list;
    return list.filter(item => 
      item.name.toLowerCase().includes(query) || 
      item.topic.toLowerCase().includes(query) || 
      item.description.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  // Handle soft skills filters independently
  const softSkillsFiltered = useMemo(() => {
    const list = skillsData.softSkills || [];
    const query = searchQuery.toLowerCase().trim();
    if (!query) return list;
    return list.filter(item => 
      item.name.toLowerCase().includes(query) || 
      item.description.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  // Check if any results were found at all
  const hasResults = Object.keys(filteredCategories).length > 0 || 
                     (activeFilter === 'learning' && currentlyLearningFiltered.length > 0) ||
                     (activeFilter === 'all' && softSkillsFiltered.length > 0);

  // Layout Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-800 dark:text-slate-100 selection:bg-sky-500/30 selection:text-sky-300 pb-20">
      <Helmet>
        <title>{t('nav.skills')} | Prathamesh Agalave</title>
        <meta name="description" content="Explore Prathamesh Agalave's comprehensive technical stack, encompassing Python programming, FastAPI server routing, React SPAs, and Generative AI prompt engineering." />
      </Helmet>

      {/* 1. PAGE BANNER */}
      <section className="relative py-20 md:py-28 overflow-hidden border-b border-slate-900/60 bg-gradient-to-b from-slate-950 via-slate-900/20 to-slate-950">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[550px] h-[350px] bg-gradient-to-r from-sky-500/10 to-indigo-500/10 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute top-0 right-10 w-[240px] h-[240px] bg-sky-500/5 blur-[90px] rounded-full pointer-events-none" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs sm:text-sm font-mono font-bold tracking-widest text-sky-400 uppercase"
          >
            // CURRENT KNOWLEDGE MATRIX
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-sky-300"
          >
            Skills & Technologies
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xs sm:text-sm md:text-base text-slate-400 font-mono max-w-2xl mx-auto leading-relaxed"
          >
            A collection of technologies, tools and frameworks that I use to build modern web applications, backend systems and AI-powered solutions.
          </motion.p>
        </div>
      </section>

      {/* 2. SKILLS OVERVIEW */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto z-10">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 items-stretch"
        >
          {/* Card 1: Total Technologies */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -4 }}
            className="p-5 rounded-2xl border border-slate-800 bg-slate-900/30 backdrop-blur-sm relative overflow-hidden group flex items-center gap-4"
          >
            <div className="p-3 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
              <Code size={20} />
            </div>
            <div>
              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider font-bold">Total Tech</p>
              <div className="flex items-baseline gap-1">
                <span className="text-xl sm:text-2xl font-sans font-extrabold text-slate-200 group-hover:text-white transition-colors">{stats.totalTech}</span>
                <span className="text-sky-500 text-xs font-bold font-mono">+</span>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Categories Covered */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -4 }}
            className="p-5 rounded-2xl border border-slate-800 bg-slate-900/30 backdrop-blur-sm relative overflow-hidden group flex items-center gap-4"
          >
            <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Workflow size={20} />
            </div>
            <div>
              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider font-bold">Categories</p>
              <div className="flex items-baseline gap-1">
                <span className="text-xl sm:text-2xl font-sans font-extrabold text-slate-200 group-hover:text-white transition-colors">{stats.categoriesCount}</span>
                <span className="text-indigo-500 text-xs font-bold font-mono">Specialties</span>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Development Focus */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -4 }}
            className="p-5 rounded-2xl border border-slate-800 bg-slate-900/30 backdrop-blur-sm relative overflow-hidden group flex items-center gap-4"
          >
            <div className="p-3 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
              <Cpu size={20} />
            </div>
            <div>
              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider font-bold">Primary Focus</p>
              <span className="text-sm sm:text-base font-sans font-extrabold text-slate-200 group-hover:text-white transition-colors">{stats.devFocus}</span>
            </div>
          </motion.div>

          {/* Card 4: Learning Mindset */}
          <motion.div 
            variants={itemVariants}
            whileHover={{ y: -4 }}
            className="p-5 rounded-2xl border border-slate-800 bg-slate-900/30 backdrop-blur-sm relative overflow-hidden group flex items-center gap-4"
          >
            <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <TrendingUp size={20} />
            </div>
            <div>
              <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider font-bold">Mindset</p>
              <span className="text-sm sm:text-base font-sans font-extrabold text-slate-200 group-hover:text-white transition-colors">{stats.mindset} Growth</span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* 3. INTERACTIVE CONTROLS (Search & Filters) */}
      <section className="relative py-8 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto z-10">
        <div className="p-6 rounded-3xl border border-slate-800/80 bg-slate-900/25 backdrop-blur-md space-y-6">
          
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                <Search size={16} />
              </span>
              <input
                type="text"
                placeholder={t('global.searchPlaceholder') || "Search technologies, tools, skills..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3.5 pl-11 pr-4 text-xs sm:text-sm text-slate-100 placeholder-slate-500 outline-none focus:border-sky-500/50 focus:ring-1 focus:ring-sky-500/30 transition-all duration-300 font-mono"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono text-slate-500 hover:text-slate-300"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-slate-500 flex items-center gap-1.5 whitespace-nowrap">
                <ArrowUpDown size={14} />
                Sort By:
              </span>
              <select
                value={activeSort}
                onChange={(e) => setActiveSort(e.target.value)}
                className="bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs font-mono text-slate-300 outline-none cursor-pointer focus:border-sky-500/50 transition-colors"
              >
                <option value="name">Alphabetical (A-Z)</option>
                <option value="projects">Project Frequency</option>
              </select>
            </div>

          </div>

          {/* Filter Chips Bar */}
          <div className="flex items-center gap-2 border-t border-slate-800/40 pt-4 overflow-x-auto scrollbar-none pb-1 select-none">
            <span className="text-xs font-mono text-slate-500 flex items-center gap-1.5 mr-2 whitespace-nowrap">
              <SlidersHorizontal size={13} />
              Filter:
            </span>
            {[
              { id: 'all', label: 'All Stack' },
              { id: 'programming', label: 'Languages' },
              { id: 'frontend', label: 'Frontend' },
              { id: 'backend', label: 'Backend' },
              { id: 'database', label: 'Databases' },
              { id: 'ai', label: 'AI & ML' },
              { id: 'cloud', label: 'Cloud' },
              { id: 'tools', label: 'Tools' },
              { id: 'learning', label: 'Currently Learning' }
            ].map((chip) => {
              const isChipActive = activeFilter === chip.id;
              return (
                <motion.button
                  key={chip.id}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveFilter(chip.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-mono font-bold whitespace-nowrap transition-all duration-300 border cursor-pointer ${
                    isChipActive 
                      ? 'bg-sky-500/10 border-sky-500/30 text-sky-400' 
                      : 'bg-slate-950/60 border-slate-850 text-slate-400 hover:text-slate-200 hover:border-slate-800'
                  }`}
                >
                  {chip.label}
                </motion.button>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4. CATEGORIZED SKILLS GRID */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto z-10">
        
        {/* Render fallback if no results match */}
        {!hasResults && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 border border-dashed border-slate-800 rounded-3xl bg-slate-900/10"
          >
            <div className="w-12 h-12 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-500 mx-auto mb-4">
              <Code size={18} />
            </div>
            <h3 className="text-lg font-sans font-extrabold text-slate-300">No matching technologies</h3>
            <p className="text-xs font-mono text-slate-500 mt-1 max-w-sm mx-auto">
              We couldn't find any skills matching "{searchQuery}" under the active filter profile.
            </p>
            <button
              onClick={() => { setSearchQuery(''); setActiveFilter('all'); }}
              className="mt-5 px-5 py-2.5 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 text-xs font-mono text-sky-400 font-bold transition-all"
            >
              Reset Search Filter
            </button>
          </motion.div>
        )}

        {/* Regular Categories list */}
        {activeFilter !== 'learning' && (
          <div className="space-y-16">
            {Object.entries(filteredCategories).map(([categoryKey, list]) => (
              <div key={categoryKey} className="space-y-6">
                
                {/* Section Header */}
                <div className="flex items-center gap-3 border-b border-slate-900 pb-3">
                  <div className="w-1.5 h-6 rounded bg-sky-500" />
                  <h3 className="text-lg sm:text-xl font-sans font-extrabold tracking-tight text-slate-100">
                    {categoryLabels[categoryKey]}
                  </h3>
                  <span className="text-[10px] font-mono bg-slate-900 border border-slate-850 px-2 py-0.5 rounded text-slate-500 font-bold">
                    {list.length} Items
                  </span>
                </div>

                {/* Cards grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {list.map((skill, index) => (
                    <SkillCard 
                      key={skill.name} 
                      skill={skill} 
                      categoryLabel={categoryLabels[categoryKey]} 
                      index={index} 
                    />
                  ))}
                </div>

              </div>
            ))}
          </div>
        )}

        {/* Currently Learning Section (if active or active filter includes it) */}
        {(activeFilter === 'all' || activeFilter === 'learning') && currentlyLearningFiltered.length > 0 && (
          <div className="mt-16 space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-900 pb-3">
              <div className="w-1.5 h-6 rounded bg-indigo-500" />
              <h3 className="text-lg sm:text-xl font-sans font-extrabold tracking-tight text-slate-100">
                Currently Learning
              </h3>
              <span className="text-[10px] font-mono bg-slate-900 border border-slate-850 px-2 py-0.5 rounded text-slate-500 font-bold">
                {currentlyLearningFiltered.length} Hot Tracks
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {currentlyLearningFiltered.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="p-5 rounded-2xl border border-slate-800/80 bg-slate-900/20 backdrop-blur-sm relative group hover:border-indigo-500/30 transition-all duration-300"
                >
                  <div className="absolute top-0 right-0 w-20 h-20 rounded-full bg-indigo-500/5 blur-lg pointer-events-none" />
                  
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[9px] font-mono text-indigo-400 font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20">
                      Active Study
                    </span>
                    <span className="text-[10px] font-mono text-slate-500 font-bold">
                      {item.topic}
                    </span>
                  </div>

                  <h4 className="text-sm sm:text-base font-sans font-extrabold text-slate-200">
                    {item.name}
                  </h4>
                  <p className="text-xs font-mono text-slate-400 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Soft Skills Section (only displayed under 'all' category for clean layout density) */}
        {activeFilter === 'all' && softSkillsFiltered.length > 0 && (
          <div className="mt-20 space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-900 pb-3">
              <div className="w-1.5 h-6 rounded bg-teal-500" />
              <h3 className="text-lg sm:text-xl font-sans font-extrabold tracking-tight text-slate-100">
                Professional Soft Skills
              </h3>
              <span className="text-[10px] font-mono bg-slate-900 border border-slate-850 px-2 py-0.5 rounded text-slate-500 font-bold">
                {softSkillsFiltered.length} Attributes
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {softSkillsFiltered.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="p-5 rounded-xl border border-slate-850 bg-slate-900/10 hover:bg-slate-900/20 hover:border-teal-500/20 transition-all duration-300 text-center flex flex-col items-center justify-center group"
                >
                  <div className="w-10 h-10 rounded-full bg-slate-950 border border-slate-800 text-teal-400 flex items-center justify-center mb-3 group-hover:text-sky-400 group-hover:border-sky-500/20 transition-colors">
                    <CheckCircle2 size={16} />
                  </div>
                  <h4 className="text-xs sm:text-sm font-sans font-extrabold text-slate-300">
                    {item.name}
                  </h4>
                  <p className="text-[10px] font-mono text-slate-500 mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

      </section>

      {/* 5. LEARNING ROADMAP */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 w-full max-w-5xl mx-auto overflow-hidden border-t border-slate-900/40">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative text-center max-w-3xl mx-auto mb-16 space-y-3 z-10">
          <p className="text-xs sm:text-sm font-mono font-bold tracking-widest text-indigo-400 uppercase">// ROADMAP & MASTERY FLOW</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-indigo-300 pb-1">
            Learning Roadmap
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-mono leading-relaxed max-w-xl mx-auto">
            Click on each chronological node below to inspect my structured educational target parameters and future core goals.
          </p>
        </div>

        {/* Visual roadmap nodes layout */}
        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Connecting axis lines */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 md:top-10 md:bottom-10 w-0.5 md:w-full md:h-0.5 bg-slate-850 -translate-x-[1px] md:-translate-x-0 md:-translate-y-[1px]" />

          {/* Steps container */}
          <div className="grid grid-cols-1 md:grid-cols-8 gap-6 md:gap-3 items-stretch relative">
            {learningRoadmap.map((step, idx) => {
              const isActive = activeRoadmapStep === idx;
              
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="relative flex md:flex-col items-start md:items-center pl-12 md:pl-0 pt-0 md:pt-4 cursor-pointer select-none group"
                  onClick={() => setActiveRoadmapStep(activeRoadmapStep === idx ? null : idx)}
                >
                  {/* Step Bubble Node */}
                  <div className="absolute left-1.5 md:left-1/2 top-0 md:-top-3.5 -translate-x-1/2 z-20">
                    <motion.div
                      animate={{
                        scale: isActive ? 1.25 : 1,
                        borderColor: isActive ? '#38bdf8' : '#1e293b',
                        backgroundColor: isActive ? '#0369a1' : '#020617'
                      }}
                      className="w-10 h-10 rounded-full border-2 text-slate-300 flex items-center justify-center font-mono text-xs font-bold hover:border-sky-500/80 hover:shadow-[0_0_15px_rgba(56,189,248,0.4)] transition-all duration-300"
                    >
                      0{step.id}
                    </motion.div>
                  </div>

                  {/* Content label block */}
                  <div className="md:text-center space-y-1.5 md:mt-10 w-full">
                    <h4 className="text-xs sm:text-sm font-sans font-extrabold text-slate-200 group-hover:text-sky-400 transition-colors">
                      {step.title}
                    </h4>
                    
                    {/* Collapsible Details Container */}
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: isActive ? 'auto' : 0,
                        opacity: isActive ? 1 : 0
                      }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      className="overflow-hidden md:absolute md:left-1/2 md:-translate-x-1/2 md:w-64 md:z-30 md:bg-slate-950 md:border md:border-slate-800 md:p-4 md:rounded-xl md:shadow-2xl md:mt-4 text-left"
                    >
                      <span className="text-[9px] font-mono text-sky-400 font-extrabold uppercase tracking-wider block mb-1">
                        Target: {step.target}
                      </span>
                      <p className="text-[11px] font-mono text-slate-400 leading-relaxed">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-8 text-center text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            &larr; Click milestones to explore technical targets &rarr;
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto overflow-hidden border-t border-slate-900/40">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-sky-500/5 blur-[120px] rounded-full pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full rounded-3xl border border-slate-800/80 bg-slate-900/30 backdrop-blur-md p-8 sm:p-12 lg:p-16 text-center shadow-2xl hover:border-sky-500/20 transition-all duration-700"
        >
          <div className="flex justify-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
              <Award size={18} className="animate-pulse" />
            </div>
          </div>

          <div className="max-w-2xl mx-auto space-y-4 mb-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-sky-300">
              Interested in My Technical Skills?
            </h2>
            <p className="text-xs sm:text-[14px] font-mono text-slate-400 leading-relaxed max-w-xl mx-auto">
              Explore my projects to see how I apply these technologies in real-world scenarios. I focus on modular layout, responsive architectures, and optimized database queries.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
              <Link
                to="/projects"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-slate-950 font-mono text-xs font-extrabold tracking-widest uppercase transition-shadow shadow-lg w-full"
                aria-label="Navigate to projects page"
              >
                <Layers className="w-4 h-4" />
                <span>View Projects</span>
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-slate-800 bg-slate-950/40 hover:bg-slate-900/60 hover:border-sky-500/30 text-slate-200 hover:text-sky-400 font-mono text-xs font-bold tracking-widest uppercase transition-all duration-300 w-full"
                aria-label="Navigate to contact page"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

    </div>
  );
}
