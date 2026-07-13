import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  GraduationCap, 
  School, 
  Award, 
  Activity, 
  CheckCircle2, 
  Sliders, 
  Play, 
  Code, 
  Sparkles, 
  Compass, 
  Target, 
  Mail, 
  Layers,
  Terminal,
  Book,
  CheckCircle,
  FileText,
  UserCheck
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { 
  educationData, 
  academicTimeline, 
  academicSubjects, 
  academicGoalsRoadmap 
} from '../data/education';

export default function Education() {
  const { t } = useLanguage();
  const [activeGoal, setActiveGoal] = useState(null);

  // Take the active current education node
  const currentEdu = educationData[0] || {};

  return (
    <div className="min-h-screen bg-transparent text-slate-800 dark:text-slate-100 selection:bg-sky-500/30 selection:text-sky-300 pb-20">
      <Helmet>
        <title>{t('nav.education')} | Prathamesh Agalave</title>
        <meta name="description" content="Explore Prathamesh Agalave's academic history, including his Diploma in Computer Engineering at Gramin Technical and Management Campus." />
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
            // SCHOLASTIC RECORD
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-sky-300"
          >
            Education Details
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xs sm:text-sm md:text-base text-slate-400 font-mono max-w-2xl mx-auto leading-relaxed"
          >
            My academic journey and continuous pursuit of technical knowledge.
          </motion.p>
        </div>
      </section>

      {/* 2. EDUCATION OVERVIEW STATS */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/20 backdrop-blur-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/5 blur-lg rounded-full" />
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
                <GraduationCap size={20} />
              </div>
              <div>
                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">Current Program</p>
                <h4 className="text-sm sm:text-base font-sans font-extrabold text-slate-200 mt-1 group-hover:text-white transition-colors">
                  Computer Engineering Diploma
                </h4>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/20 backdrop-blur-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 blur-lg rounded-full" />
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <Activity size={20} />
              </div>
              <div>
                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">Current Status</p>
                <h4 className="text-sm sm:text-base font-sans font-extrabold text-slate-200 mt-1 group-hover:text-white transition-colors">
                  Pursuing (Final Year)
                </h4>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/20 backdrop-blur-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-teal-500/5 blur-lg rounded-full" />
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
                <Target size={20} />
              </div>
              <div>
                <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">Academic Focus</p>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  <span className="text-[9px] font-mono bg-slate-950 text-teal-400 border border-slate-850 px-1.5 py-0.5 rounded font-bold">Programming</span>
                  <span className="text-[9px] font-mono bg-slate-950 text-indigo-400 border border-slate-850 px-1.5 py-0.5 rounded font-bold">Web Dev</span>
                  <span className="text-[9px] font-mono bg-slate-950 text-sky-400 border border-slate-850 px-1.5 py-0.5 rounded font-bold">AI</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. CURRENT EDUCATION DETAIL CARD & ACADEMIC TIMELINE CO-LAYOUT */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Current Education Details Card (Left - 7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1.5 h-6 rounded bg-sky-500" />
              <h3 className="text-lg sm:text-xl font-sans font-extrabold text-slate-100">
                Primary Education Card
              </h3>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-6 sm:p-8 rounded-3xl border border-slate-800 bg-slate-900/30 backdrop-blur-md space-y-6 relative overflow-hidden group hover:border-sky-500/20 transition-all duration-500"
            >
              <div className="absolute top-0 right-0 w-48 h-48 bg-sky-500/5 blur-xl pointer-events-none" />

              {/* Institution Header */}
              <div className="flex items-center justify-between gap-4 border-b border-slate-850 pb-5">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-950 to-slate-900 border border-slate-800 text-sky-400 flex items-center justify-center font-bold">
                    <School size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-sans font-extrabold text-slate-100 leading-snug">
                      {currentEdu.institution}
                    </h4>
                    <p className="text-xs font-mono text-slate-400 mt-0.5">
                      {currentEdu.location}
                    </p>
                  </div>
                </div>
                <span className="text-[10px] font-mono px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-850 text-sky-400 font-bold whitespace-nowrap">
                  {currentEdu.duration}
                </span>
              </div>

              {/* Program Details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-slate-950 border border-slate-900">
                <div className="space-y-0.5">
                  <span className="text-[9px] font-mono text-slate-500 font-bold uppercase">Degree / Diploma</span>
                  <span className="text-xs font-sans font-extrabold text-slate-200 block">Computer Engineering</span>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[9px] font-mono text-slate-500 font-bold uppercase">Current Block</span>
                  <span className="text-xs font-sans font-extrabold text-slate-200 block">{currentEdu.currentSemester}</span>
                </div>
                <div className="space-y-0.5">
                  <span className="text-[9px] font-mono text-slate-500 font-bold uppercase">Academic Index</span>
                  <span className="text-xs font-sans font-extrabold text-sky-400 block">{currentEdu.gpa}</span>
                </div>
              </div>

              {/* Achievements & Milestones */}
              <div className="space-y-3 pt-2">
                <h5 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold flex items-center gap-2">
                  <Award size={14} className="text-sky-500" />
                  Academic Honors
                </h5>
                <ul className="space-y-2">
                  {currentEdu.achievements?.map((ach, idx) => (
                    <li key={idx} className="text-xs sm:text-sm text-slate-300 leading-relaxed font-mono flex items-start gap-2.5">
                      <span className="text-sky-500 text-xs mt-0.5 select-none font-bold">✓</span>
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Academic Projects */}
              <div className="space-y-4 pt-4 border-t border-slate-850/60">
                <h5 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold flex items-center gap-2">
                  <Code size={14} className="text-indigo-500" />
                  Curriculum Projects
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {currentEdu.projects?.map((proj, idx) => (
                    <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-900 space-y-1">
                      <h6 className="text-xs sm:text-sm font-sans font-extrabold text-slate-200">
                        {proj.name}
                      </h6>
                      <p className="text-[11px] font-mono text-slate-400 leading-relaxed">
                        {proj.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technical Activities */}
              <div className="space-y-3 pt-4 border-t border-slate-850/60">
                <h5 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold flex items-center gap-2">
                  <Activity size={14} className="text-teal-500" />
                  Extra-Curricular Technical Activities
                </h5>
                <ul className="space-y-2">
                  {currentEdu.technicalActivities?.map((act, idx) => (
                    <li key={idx} className="text-xs sm:text-sm text-slate-300 leading-relaxed font-mono flex items-start gap-2.5">
                      <span className="text-teal-500 text-xs mt-0.5 select-none font-bold">•</span>
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </motion.div>
          </div>

          {/* Academic Timeline (Right - 5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-1.5 h-6 rounded bg-indigo-500" />
              <h3 className="text-lg sm:text-xl font-sans font-extrabold text-slate-100">
                Academic Progress Line
              </h3>
            </div>

            <div className="relative pl-6 before:absolute before:inset-0 before:right-auto before:left-[11px] before:w-0.5 before:bg-slate-850">
              {academicTimeline.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="relative pb-8 last:pb-0 group"
                >
                  {/* Point node bullet */}
                  <div className="absolute -left-[20px] top-1 z-10">
                    <div className="w-4 h-4 rounded-full bg-slate-950 border-2 border-indigo-500/50 group-hover:border-indigo-400 transition-colors" />
                  </div>

                  {/* Bubble label details */}
                  <div className="p-4 rounded-2xl border border-slate-900 bg-slate-900/15 backdrop-blur-sm space-y-1 hover:border-indigo-500/20 hover:bg-slate-900/25 transition-all duration-300">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs sm:text-sm font-sans font-extrabold text-slate-200">
                        {item.title}
                      </h4>
                      <span className="text-[9px] font-mono text-slate-500 font-bold whitespace-nowrap">
                        {item.duration}
                      </span>
                    </div>
                    <p className="text-[10px] font-mono text-indigo-400 font-bold">
                      {item.institution}
                    </p>
                    <p className="text-[11px] font-mono text-slate-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 4. SUBJECTS & INTERESTS CARDS */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto z-10 border-t border-slate-900/40 mt-6">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-mono font-bold tracking-widest text-sky-400 uppercase">// SCIENTIFIC DISCIPLINES</span>
          <h3 className="text-2xl sm:text-3xl font-sans font-extrabold text-slate-100">
            Subjects & Technical Interests
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 font-mono">
            A comprehensive checklist of computer engineering focus zones studied during structured academic courses.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {academicSubjects.map((item, idx) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.04 }}
              className="p-5 rounded-2xl border border-slate-850 bg-slate-900/15 hover:border-sky-500/20 hover:bg-slate-900/30 transition-all duration-300 space-y-2 flex flex-col justify-between group"
            >
              <div className="space-y-2">
                <div className="w-8 h-8 rounded-lg bg-slate-950 border border-slate-800 text-sky-400 flex items-center justify-center font-mono text-xs font-bold">
                  {idx + 1}
                </div>
                <h4 className="text-xs sm:text-sm font-sans font-extrabold text-slate-200 group-hover:text-sky-400 transition-colors">
                  {item.name}
                </h4>
                <p className="text-[11px] font-mono text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. ACADEMIC GOALS ROADMAP */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 w-full max-w-5xl mx-auto z-10 border-t border-slate-900/40">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-500/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
          <span className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase">// SEQUENTIAL STUDY MILESTONES</span>
          <h3 className="text-2xl sm:text-3xl font-sans font-extrabold text-slate-100">
            Academic Goals
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 font-mono">
            Chronological milestones tracing my immediate target plans and deep mastery paths.
          </p>
        </div>

        <div className="relative">
          {/* Timeline connecting bar */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 md:top-10 md:bottom-10 w-0.5 md:w-full md:h-0.5 bg-slate-850 -translate-x-[1px] md:-translate-x-0 md:-translate-y-[1px]" />

          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 md:gap-3 items-stretch">
            {academicGoalsRoadmap.map((item, idx) => {
              const isActive = activeGoal === idx;
              return (
                <motion.div
                  key={item.id}
                  onClick={() => setActiveGoal(isActive ? null : idx)}
                  className="relative pl-12 md:pl-0 pt-0 md:pt-4 flex md:flex-col items-start md:items-center cursor-pointer select-none group"
                >
                  {/* Step Bubble marker */}
                  <div className="absolute left-1.5 md:left-1/2 top-0 md:-top-3.5 -translate-x-1/2 z-20">
                    <motion.div
                      animate={{
                        borderColor: isActive ? '#818cf8' : '#1e293b',
                        backgroundColor: isActive ? '#4338ca' : '#020617'
                      }}
                      className="w-10 h-10 rounded-full border-2 flex items-center justify-center font-mono text-xs font-bold text-slate-200 hover:border-indigo-400 transition-colors shadow-lg"
                    >
                      0{item.id}
                    </motion.div>
                  </div>

                  {/* Step title details label */}
                  <div className="md:text-center space-y-1 md:mt-10 w-full">
                    <h4 className="text-xs sm:text-sm font-sans font-extrabold text-slate-200 group-hover:text-indigo-300 transition-colors">
                      {item.step}
                    </h4>

                    {/* Collapsible card details panel */}
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{
                        height: isActive ? 'auto' : 0,
                        opacity: isActive ? 1 : 0
                      }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className="overflow-hidden md:absolute md:left-1/2 md:-translate-x-1/2 md:w-56 md:bg-slate-950 md:border md:border-slate-800 md:p-4 md:rounded-xl md:shadow-2xl md:mt-3 text-left"
                    >
                      <span className="text-[9px] font-mono text-indigo-400 font-extrabold uppercase block mb-1">
                        Academic Target:
                      </span>
                      <p className="text-[11px] font-mono text-slate-400 leading-relaxed">
                        {item.target}
                      </p>
                    </motion.div>
                  </div>

                </motion.div>
              );
            })}
          </div>

          <div className="mt-8 text-center text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            &larr; Click milestones to inspect target parameters &rarr;
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto overflow-hidden border-t border-slate-900/40">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full rounded-3xl border border-slate-800/80 bg-slate-900/30 backdrop-blur-md p-8 sm:p-12 lg:p-16 text-center shadow-2xl hover:border-indigo-500/20 transition-all duration-700"
        >
          <div className="flex justify-center mb-6">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
              <Sparkles size={18} className="animate-pulse" />
            </div>
          </div>

          <div className="max-w-2xl mx-auto space-y-4 mb-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-indigo-300">
              Ready to Explore my Skills?
            </h2>
            <p className="text-xs sm:text-[14px] font-mono text-slate-400 leading-relaxed max-w-xl mx-auto">
              Examine my tech stack matrix fully to see structural proficiency levels, usage counts, and deep development toolings.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
              <Link
                to="/skills"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-sky-500 text-slate-950 font-mono text-xs font-extrabold tracking-widest uppercase transition-shadow shadow-lg w-full"
                aria-label="Navigate to skills index"
              >
                <Code className="w-4 h-4" />
                <span>View Skills</span>
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-slate-800 bg-slate-950/40 hover:bg-slate-900/60 hover:border-indigo-500/30 text-slate-200 hover:text-indigo-400 font-mono text-xs font-bold tracking-widest uppercase transition-all duration-300 w-full"
                aria-label="Navigate to contact form"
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
