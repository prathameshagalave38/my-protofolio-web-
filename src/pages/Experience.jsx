import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Terminal, 
  Briefcase, 
  Zap, 
  Sliders, 
  Server, 
  BrainCircuit, 
  TrendingUp, 
  Award, 
  Target, 
  Layout, 
  ChevronRight, 
  Compass, 
  CheckCircle2, 
  ArrowRight, 
  Mail, 
  Layers,
  Code,
  Sparkles,
  BookOpen
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { 
  experienceData, 
  timelineEvents, 
  skillsGained, 
  achievementsList, 
  careerGoalsRoadmap 
} from '../data/experience';

// Simple Icon Resolver for Timeline Node Icons
const IconRenderer = ({ name, size = 18, className = '' }) => {
  const iconMap = {
    Terminal, Briefcase, Zap, Sliders, Server, BrainCircuit, TrendingUp, Award, Target, Layout
  };
  const IconComponent = iconMap[name] || Briefcase;
  return <IconComponent size={size} className={className} />;
};

export default function Experience() {
  const { t } = useLanguage();
  const [activeGoal, setActiveGoal] = useState(null);

  // Take the main internship data block
  const internship = experienceData[0] || {};

  // Layout Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-800 dark:text-slate-100 selection:bg-sky-500/30 selection:text-sky-300 pb-20">
      <Helmet>
        <title>{t('nav.experience')} | Prathamesh Agalave</title>
        <meta name="description" content="Explore Prathamesh Agalave's professional software engineering experience, core Python AI/ML internship, backend API development, and career roadmap." />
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
            // PROFESSIONAL HISTORY
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-sky-300"
          >
            Professional Experience
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xs sm:text-sm md:text-base text-slate-400 font-mono max-w-2xl mx-auto leading-relaxed"
          >
            My practical experience, internship journey and continuous professional growth.
          </motion.p>
        </div>
      </section>

      {/* 2. PROFESSIONAL SUMMARY OVERVIEW CARD */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-6 sm:p-8 rounded-3xl border border-slate-800 bg-slate-900/20 backdrop-blur-md relative overflow-hidden"
        >
          {/* Subtle orb glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/5 blur-[80px] pointer-events-none" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center relative z-10">
            {/* Summary Left */}
            <div className="space-y-3">
              <span className="text-[10px] font-mono font-bold tracking-widest text-sky-400 uppercase">
                // Current Engagement
              </span>
              <h3 className="text-xl sm:text-2xl font-sans font-extrabold text-slate-100">
                Summary Profile
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 font-mono leading-relaxed">
                Focused on translating complex generative logic and relational data parameters into responsive web systems.
              </p>
            </div>

            {/* Current Role Placeholders */}
            <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-850 space-y-2 hover:border-slate-800 transition-colors">
                <span className="text-[9px] font-mono text-slate-500 font-bold uppercase block">Current Role</span>
                <span className="text-sm font-sans font-extrabold text-slate-200 block">Python AI/ML Intern</span>
                <span className="text-[10px] font-mono text-slate-500 block">Dream Webies</span>
              </div>

              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-850 space-y-2 hover:border-slate-800 transition-colors">
                <span className="text-[9px] font-mono text-slate-500 font-bold uppercase block">Experience Duration</span>
                <span className="text-sm font-sans font-extrabold text-slate-200 block">3 Months</span>
                <span className="text-[10px] font-mono text-slate-500 block">Active Learning</span>
              </div>

              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-850 space-y-2 hover:border-slate-800 transition-colors">
                <span className="text-[9px] font-mono text-slate-500 font-bold uppercase block">Career Focus</span>
                <div className="space-y-1">
                  <span className="text-[11px] font-mono text-sky-400 font-bold block">• Full Stack Dev</span>
                  <span className="text-[11px] font-mono text-indigo-400 font-bold block">• Artificial Intel</span>
                  <span className="text-[11px] font-mono text-teal-400 font-bold block">• Backend Dev</span>
                </div>
              </div>

            </div>
          </div>
        </motion.div>
      </section>

      {/* 3. INTERNSHIP DETAILED CARD & TIMELINE CO-LAYOUT */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Internship Details block (Left - 7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1.5 h-6 rounded bg-sky-500" />
              <h3 className="text-lg sm:text-xl font-sans font-extrabold text-slate-100">
                Internship Profile
              </h3>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-6 sm:p-8 rounded-3xl border border-slate-800 bg-slate-900/30 backdrop-blur-md space-y-6 relative overflow-hidden group hover:border-sky-500/20 transition-all duration-500"
            >
              {/* Company Logo placeholder */}
              <div className="flex items-center justify-between gap-4 border-b border-slate-850 pb-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-950 to-slate-900 border border-slate-800 text-sky-400 font-mono text-base font-extrabold flex items-center justify-center shadow-inner">
                    {internship.logoPlaceholder}
                  </div>
                  <div>
                    <h4 className="text-base sm:text-lg font-sans font-extrabold text-slate-100">
                      {internship.company}
                    </h4>
                    <p className="text-xs font-mono text-slate-400">
                      {internship.role}
                    </p>
                  </div>
                </div>
                <span className="text-xs font-mono px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-850 text-sky-400 font-bold whitespace-nowrap">
                  {internship.duration}
                </span>
              </div>

              {/* Responsibilities list */}
              <div className="space-y-3">
                <h5 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold flex items-center gap-2">
                  <Terminal size={14} className="text-sky-500" />
                  Key Responsibilities
                </h5>
                <ul className="space-y-2">
                  {internship.responsibilities?.map((item, idx) => (
                    <li key={idx} className="text-xs sm:text-sm text-slate-300 leading-relaxed font-mono flex items-start gap-2.5">
                      <span className="text-sky-500 text-xs mt-0.5 select-none font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Projects Block */}
              <div className="space-y-4 pt-4 border-t border-slate-850/60">
                <h5 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold flex items-center gap-2">
                  <Layers size={14} className="text-sky-500" />
                  Active Projects
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {internship.projects?.map((project, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-900 space-y-1">
                      <h6 className="text-xs sm:text-sm font-sans font-extrabold text-slate-200">
                        {project.name}
                      </h6>
                      <p className="text-[11px] font-mono text-slate-400 leading-normal">
                        {project.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mentorship & Key Learnings */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-850/60">
                <div className="space-y-1">
                  <h6 className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">Mentorship Context</h6>
                  <p className="text-[11px] font-mono text-slate-400 leading-relaxed">
                    {internship.mentorship}
                  </p>
                </div>
                <div className="space-y-1">
                  <h6 className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">Core Learnings</h6>
                  <p className="text-[11px] font-mono text-slate-400 leading-relaxed">
                    {internship.keyLearnings}
                  </p>
                </div>
              </div>

              {/* Technologies Used tag lists */}
              <div className="space-y-2 pt-4 border-t border-slate-850/60">
                <h6 className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">Technologies Employed</h6>
                <div className="flex flex-wrap gap-1.5">
                  {internship.technologies?.map((tech) => (
                    <span 
                      key={tech} 
                      className="text-[10px] font-mono font-bold bg-slate-950 border border-slate-900 px-2.5 py-1 rounded text-slate-400 hover:text-sky-400 hover:border-sky-500/20 transition-all duration-300 select-none"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

            </motion.div>
          </div>

          {/* Chronological timeline events (Right - 5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1.5 h-6 rounded bg-indigo-500" />
              <h3 className="text-lg sm:text-xl font-sans font-extrabold text-slate-100">
                Milestone Timeline
              </h3>
            </div>

            <div className="relative pl-6 before:absolute before:inset-0 before:right-auto before:left-[11px] before:w-0.5 before:bg-slate-850">
              {timelineEvents.map((event, idx) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="relative pb-8 last:pb-0 group"
                >
                  {/* Circle Indicator */}
                  <div className="absolute -left-[20px] top-0.5 z-10">
                    <div className="w-6 h-6 rounded-full bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-indigo-400 group-hover:border-indigo-500/40 transition-colors duration-300">
                      <IconRenderer name={event.icon} size={11} />
                    </div>
                  </div>

                  {/* Label bubble details */}
                  <div className="p-4 rounded-2xl border border-slate-900 bg-slate-900/15 backdrop-blur-sm space-y-1.5 hover:border-indigo-500/20 hover:bg-slate-900/25 transition-all duration-300">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs sm:text-sm font-sans font-extrabold text-slate-200">
                        {event.title}
                      </h4>
                      <span className="text-[9px] font-mono text-slate-500 font-bold">
                        {event.duration}
                      </span>
                    </div>
                    <p className="text-[10px] font-mono text-indigo-400 font-semibold uppercase tracking-wider block">
                      {event.company}
                    </p>
                    <p className="text-[11px] font-mono text-slate-400 leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 4. SKILLS GAINED (REUSABLE BADGES) */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto z-10 border-t border-slate-900/40 mt-6">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-mono font-bold tracking-widest text-sky-400 uppercase">// APPLIED CAPABILITIES</span>
          <h3 className="text-2xl sm:text-3xl font-sans font-extrabold text-slate-100">
            Skills Gained
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 font-mono">
            Key operational competencies developed, proven, and continuously refined during internship initiatives.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 max-w-4xl mx-auto">
          {skillsGained.map((skill, idx) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.04 }}
              whileHover={{ scale: 1.05 }}
              className="px-5 py-3 rounded-xl bg-slate-900/40 border border-slate-850 hover:border-sky-500/30 text-xs sm:text-sm font-mono text-slate-300 hover:text-sky-400 transition-all duration-300 flex items-center gap-2 cursor-default"
            >
              <CheckCircle2 size={13} className="text-sky-500 flex-shrink-0" />
              <span>{skill}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. ACHIEVEMENTS SECTION */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto z-10 border-t border-slate-900/40">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase">// MEASURABLE VALUE</span>
          <h3 className="text-2xl sm:text-3xl font-sans font-extrabold text-slate-100">
            Internship Achievements
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 font-mono">
            Key milestones demonstrating the successful delivery of value and rapid tool mastery.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievementsList.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="p-5 rounded-2xl border border-slate-850 bg-slate-900/10 hover:bg-slate-900/20 hover:border-indigo-500/20 transition-all duration-300 relative group"
            >
              <div className="absolute top-0 right-0 w-16 h-16 rounded-full bg-indigo-500/5 blur-md pointer-events-none" />
              
              <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 text-indigo-400 flex items-center justify-center mb-4 group-hover:text-sky-400 transition-colors">
                <Award size={18} />
              </div>

              <h4 className="text-sm sm:text-base font-sans font-extrabold text-slate-200">
                {item.title}
              </h4>
              <p className="text-xs font-mono text-slate-400 mt-2 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. CAREER GOALS ROADMAP */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 w-full max-w-5xl mx-auto z-10 border-t border-slate-900/40">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-sky-500/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
          <span className="text-xs font-mono font-bold tracking-widest text-sky-400 uppercase">// THE COMPASS POINT</span>
          <h3 className="text-2xl sm:text-3xl font-sans font-extrabold text-slate-100">
            Future Career Goals
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 font-mono">
            A structural trajectory outlines my systematic development as a software product leader.
          </p>
        </div>

        <div className="relative">
          {/* Connecting Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 md:top-10 md:bottom-10 w-0.5 md:w-full md:h-0.5 bg-slate-850 -translate-x-[1px] md:-translate-x-0 md:-translate-y-[1px]" />

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-3 items-stretch">
            {careerGoalsRoadmap.map((item, idx) => {
              const isActive = activeGoal === idx;
              return (
                <motion.div
                  key={item.id}
                  onClick={() => setActiveGoal(isActive ? null : idx)}
                  className="relative pl-12 md:pl-0 pt-0 md:pt-4 flex md:flex-col items-start md:items-center cursor-pointer select-none group"
                >
                  {/* Bullet Marker Node */}
                  <div className="absolute left-1.5 md:left-1/2 top-0 md:-top-3.5 -translate-x-1/2 z-20">
                    <motion.div
                      animate={{
                        borderColor: isActive ? '#38bdf8' : '#1e293b',
                        backgroundColor: isActive ? '#0369a1' : '#020617'
                      }}
                      className="w-10 h-10 rounded-full border-2 flex items-center justify-center font-mono text-xs font-bold text-slate-200 hover:border-sky-500 transition-colors shadow-lg"
                    >
                      0{item.id}
                    </motion.div>
                  </div>

                  {/* Node label content */}
                  <div className="md:text-center space-y-1 md:mt-10 w-full">
                    <span className="text-[9px] font-mono text-sky-400 font-extrabold uppercase tracking-widest block">
                      {item.phase}
                    </span>
                    <h4 className="text-xs sm:text-sm font-sans font-extrabold text-slate-200 group-hover:text-sky-300 transition-colors">
                      {item.title}
                    </h4>

                    {/* Collapsible Details Panel */}
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: isActive ? 'auto' : 0,
                        opacity: isActive ? 1 : 0
                      }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className="overflow-hidden md:absolute md:left-1/2 md:-translate-x-1/2 md:w-56 md:bg-slate-950 md:border md:border-slate-800 md:p-4 md:rounded-xl md:shadow-2xl md:mt-3 text-left"
                    >
                      <p className="text-[11px] font-mono text-slate-400 leading-relaxed">
                        {item.description}
                      </p>
                    </motion.div>
                  </div>

                </motion.div>
              );
            })}
          </div>

          <div className="mt-8 text-center text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            &larr; Click checkpoints to inspect target parameters &rarr;
          </div>
        </div>
      </section>

      {/* 7. CALL TO ACTION */}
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
              <Sparkles size={18} className="animate-pulse" />
            </div>
          </div>

          <div className="max-w-2xl mx-auto space-y-4 mb-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-sky-300">
              Interested in my experience?
            </h2>
            <p className="text-xs sm:text-[14px] font-mono text-slate-400 leading-relaxed max-w-xl mx-auto">
              Inspect full case study directories detailing my core engineering works, code quality patterns, and database operations.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
              <Link
                to="/projects"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-slate-950 font-mono text-xs font-extrabold tracking-widest uppercase transition-shadow shadow-lg w-full"
                aria-label="Navigate to projects catalog"
              >
                <Layers className="w-4 h-4" />
                <span>View Projects</span>
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-slate-800 bg-slate-950/40 hover:bg-slate-900/60 hover:border-sky-500/30 text-slate-200 hover:text-sky-400 font-mono text-xs font-bold tracking-widest uppercase transition-all duration-300 w-full"
                aria-label="Navigate to contact interface"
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
