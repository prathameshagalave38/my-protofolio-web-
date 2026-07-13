import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Code2, 
  Binary, 
  Cpu, 
  Server, 
  Terminal, 
  Lightbulb, 
  Compass, 
  BookOpen, 
  Hexagon, 
  Layout, 
  Layers, 
  Briefcase, 
  Sparkles, 
  Award, 
  Brain, 
  Code, 
  Globe, 
  Book, 
  Zap, 
  GitMerge, 
  Dribbble,
  Mail,
  Download,
  ArrowRight,
  User,
  Calendar,
  MapPin,
  GraduationCap,
  Phone,
  Languages,
  Clock,
  CheckCircle2,
  Star
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { 
  profileDetails, 
  serviceCards, 
  timelineMilestones, 
  interestsHobbies, 
  roadmapGoals 
} from '../data/about';

// Helper component to map icon names to Lucide icons
const IconRenderer = ({ name, size = 20, className = '' }) => {
  const iconMap = {
    Code2, Binary, Cpu, Server, Terminal, Lightbulb,
    Compass, BookOpen, Hexagon, Layout, Layers, Briefcase,
    Sparkles, Award, Brain, Code, Globe, Book, Zap, GitMerge, Dribbble,
    Mail, Download, ArrowRight, User, Calendar, MapPin, GraduationCap,
    Phone, Languages, Clock, CheckCircle2, Star
  };
  const IconComponent = iconMap[name] || Code2;
  return <IconComponent size={size} className={className} />;
};

export default function About() {
  const { t } = useLanguage();
  const [activeRoadmapStep, setActiveRoadmapStep] = useState(null);

  // Custom placeholder image that has professional visual styling
  const avatarPlaceholder = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80';

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
  };

  const containerStagger = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-slate-800 dark:text-slate-100 selection:bg-sky-500/30 selection:text-sky-300">
      <Helmet>
        <title>{t('nav.about')} | Prathamesh Agalave</title>
        <meta name="description" content="Explore Prathamesh Agalave's journey, professional skills, timeline of achievements, educational roadmap, and future goals." />
      </Helmet>

      {/* 1. PAGE BANNER */}
      <section className="relative py-20 md:py-28 overflow-hidden border-b border-slate-900/60 bg-gradient-to-b from-slate-950 via-slate-900/20 to-slate-950">
        {/* Soft decorative background glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[550px] h-[350px] bg-gradient-to-r from-sky-500/10 to-indigo-500/10 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute top-0 right-10 w-[200px] h-[200px] bg-sky-500/5 blur-[80px] rounded-full pointer-events-none" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs sm:text-sm font-mono font-bold tracking-widest text-sky-400 uppercase"
          >
            // AN INSIGHT INTO MY PATH
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-sky-300"
          >
            About Me
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-sm sm:text-base text-slate-400 font-mono max-w-xl mx-auto leading-relaxed"
          >
            Know more about my journey, passion, learning mindset and future vision.
          </motion.p>
        </div>
      </section>

      {/* 2. PROFILE SECTION */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto overflow-hidden">
        <div className="absolute top-1/3 left-5 w-72 h-72 bg-sky-500/5 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-1/4 right-5 w-80 h-80 bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Side: Premium Image Container */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center"
          >
            <div className="relative group max-w-sm sm:max-w-md w-full">
              {/* Outer pulsing color aura */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-sky-400 to-indigo-500 blur-2xl opacity-15 group-hover:opacity-25 transition-opacity duration-700 pointer-events-none" />

              {/* Glass container and gradient border */}
              <div className="relative p-3 rounded-2xl border border-slate-800 bg-slate-900/40 backdrop-blur-md shadow-2xl transition-all duration-500 group-hover:border-sky-500/30 group-hover:shadow-[0_20px_50px_-20px_rgba(56,189,248,0.35)]">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-slate-950">
                  <img
                    src={avatarPlaceholder}
                    alt={profileDetails.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-95 group-hover:scale-[1.03] transition-all duration-700 ease-out"
                  />
                  {/* Subtle vignette layer */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60" />

                  {/* Absolute positioning of floating status badge */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10 pointer-events-none">
                    <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/80 border border-slate-800 text-[10px] font-mono font-bold tracking-widest text-emerald-400 uppercase shadow-md">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      ● Active Intern
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-slate-950/85 border border-slate-850 text-[9px] font-mono text-slate-300">
                      GP Pune Student
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Profile Details */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 space-y-6 text-center lg:text-left"
          >
            <div className="space-y-1">
              <span className="text-xs sm:text-sm font-mono text-sky-400 font-bold uppercase tracking-wider">
                Who I Am
              </span>
              <h2 className="text-3xl sm:text-4xl font-sans font-extrabold tracking-tight text-slate-100">
                {profileDetails.name}
              </h2>
              <p className="text-sm sm:text-base font-mono text-indigo-400 font-bold">
                {profileDetails.role}
              </p>
            </div>

            <div className="space-y-4 text-xs sm:text-sm font-mono text-slate-400 leading-relaxed text-left">
              <div className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-850/60 bg-slate-950/30">
                <GraduationCap className="text-sky-400 flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <strong className="text-slate-200">Education Context:</strong>
                  <p className="text-slate-400">{profileDetails.educationSummary} &bull; {profileDetails.college}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-850/60 bg-slate-950/30">
                <MapPin className="text-indigo-400 flex-shrink-0 mt-0.5" size={18} />
                <div>
                  <strong className="text-slate-200">Current Location:</strong>
                  <p className="text-slate-400">{profileDetails.location}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-sans font-extrabold text-slate-200 tracking-wider uppercase text-left">
                Executive Profile Summary
              </h3>
              <p className="text-xs sm:text-[14px] font-mono text-slate-300 leading-relaxed text-left border-l-2 border-sky-500/40 pl-4 py-1 italic bg-sky-500/[0.01]">
                "{profileDetails.summary}"
              </p>
            </div>
          </motion.div>

        </div>
      </section>

      {/* 3. PROFESSIONAL INTRODUCTION */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 w-full max-w-4xl mx-auto overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="space-y-6 text-sm sm:text-base font-mono text-slate-300 leading-relaxed"
        >
          <div className="flex items-center gap-2 text-sky-400 font-bold uppercase tracking-wider text-xs">
            <Sparkles size={14} />
            <span>My Core Technical Ethos</span>
          </div>
          
          <p>
            I am driven by a fundamental passion for programming and systemic architecture. In an era where software structures dictate modern experiences, I dedicate myself to mastering complete, end-to-end full stack principles combined with the cognitive capabilities of Artificial Intelligence.
          </p>

          <p>
            My specialized learning focus is centered heavily on backend performance, structural security, and programmatic intelligence. Utilizing Python alongside frameworks such as FastAPI, I develop lightweight, lightning-fast asynchronous REST APIs that are highly scalable. This is perfectly complemented on the client side by writing visually expressive and clean, componentized React user interfaces styled with Tailwind CSS.
          </p>

          <p>
            Throughout my ongoing computer engineering journey at Government Polytechnic, Pune, and my practical Python AI/ML internship at Dream Webies, I have cultivated a rigorous problem-solving discipline. I view technical constraints not as obstacles, but as design canvases for optimized, clean code. My career objective is to operate at the ultimate intersection of machine learning algorithms and robust web engineering—producing real-world applications that add genuine, persistent human value.
          </p>
        </motion.div>
      </section>

      {/* 4. WHAT I DO SECTION (Services) */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto overflow-hidden border-t border-slate-900/60">
        <div className="absolute top-1/4 right-5 w-80 h-80 bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative text-center max-w-3xl mx-auto mb-16 space-y-3 z-10">
          <p className="text-xs sm:text-sm font-mono font-bold tracking-widest text-indigo-400 uppercase">// CORE COMPETENCY BLOCK</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-indigo-300 pb-1">
            What I Do
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-mono leading-relaxed max-w-xl mx-auto">
            Practical specialties and professional services I provide to build scalable digital infrastructures.
          </p>
        </div>

        <motion.div 
          variants={containerStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch z-10 relative"
        >
          {serviceCards.map((srv, idx) => (
            <motion.div
              key={srv.title}
              variants={fadeInUp}
              whileHover={{ 
                y: -6,
                transition: { duration: 0.3 }
              }}
              className="p-6 rounded-2xl border border-slate-800/80 bg-slate-900/35 backdrop-blur-md hover:border-sky-500/30 hover:shadow-[0_15px_30px_-15px_rgba(56,189,248,0.2)] transition-all duration-500 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-400/10 via-sky-500/5 to-indigo-500/10 text-sky-400 border border-sky-500/20 flex items-center justify-center shadow-inner relative">
                  <span className="absolute inset-0 bg-sky-500/5 rounded-xl animate-pulse pointer-events-none" />
                  <IconRenderer name={srv.iconName} size={18} />
                </div>
                
                <h3 className="text-lg font-sans font-extrabold text-slate-100 group-hover:text-white transition-colors duration-300">
                  {srv.title}
                </h3>

                <p className="text-xs sm:text-[13px] font-mono text-slate-400 leading-relaxed">
                  {srv.description}
                </p>
              </div>

              <div className="pt-4 flex justify-end text-[10px] font-mono text-slate-600 uppercase tracking-widest border-t border-slate-800/40 mt-6">
                Active Mastery
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 5. JOURNEY TIMELINE */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 w-full max-w-5xl mx-auto overflow-hidden border-t border-slate-900/40">
        <div className="absolute top-1/3 left-10 w-96 h-96 bg-sky-500/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative text-center max-w-3xl mx-auto mb-20 space-y-3 z-10">
          <p className="text-xs sm:text-sm font-mono font-bold tracking-widest text-sky-400 uppercase">// MILESTONES & HISTORY</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-sky-300 pb-1">
            My Journey Timeline
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-mono leading-relaxed max-w-xl mx-auto">
            A chronological visualization of my computer engineering milestones and learning evolution.
          </p>
        </div>

        {/* Timeline main element */}
        <div className="relative z-10 pl-4 sm:pl-8 lg:pl-0">
          {/* Vertical central connector bar */}
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sky-500/40 via-indigo-500/30 to-slate-800/20 -translate-x-[1px]" />

          <div className="space-y-12 relative">
            {timelineMilestones.map((ml, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <motion.div
                  key={ml.title}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.6, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex flex-col lg:flex-row items-stretch lg:items-center ${isEven ? 'lg:flex-row-reverse' : ''}`}
                >
                  {/* Left Column Box (Half Width) */}
                  <div className="w-full lg:w-1/2 flex justify-start lg:justify-end px-0 lg:px-12">
                    <div className={`w-full max-w-md ${isEven ? 'lg:text-left' : 'lg:text-right'}`}>
                      {/* Interactive glowing node card */}
                      <motion.div 
                        whileHover={{ y: -3 }}
                        className="p-5 rounded-2xl border border-slate-800 bg-slate-900/30 backdrop-blur-md relative overflow-hidden group hover:border-sky-500/20 hover:shadow-[0_15px_30px_-15px_rgba(56,189,248,0.15)] transition-all duration-300"
                      >
                        <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-sky-500/5 blur-xl pointer-events-none" />

                        <div className={`flex flex-col gap-2 ${isEven ? 'lg:items-start' : 'lg:items-end'}`}>
                          <span className="text-[10px] font-mono text-sky-400 font-bold bg-sky-500/10 border border-sky-500/20 px-2.5 py-0.5 rounded-full inline-block">
                            {ml.date}
                          </span>
                          
                          <h4 className="text-base sm:text-lg font-sans font-extrabold text-slate-100 group-hover:text-white transition-colors">
                            {ml.title}
                          </h4>
                          
                          <p className={`text-xs sm:text-[13px] font-mono text-slate-400 leading-relaxed ${isEven ? 'lg:text-left' : 'lg:text-right'}`}>
                            {ml.description}
                          </p>
                        </div>
                      </motion.div>
                    </div>
                  </div>

                  {/* Absolute node bubble along center */}
                  <div className="absolute left-[14px] lg:left-1/2 top-4 lg:top-1/2 lg:-translate-y-1/2 -translate-x-[11px] z-20">
                    <div className="w-6 h-6 rounded-full bg-slate-950 border-2 border-sky-500/60 flex items-center justify-center text-sky-400 hover:border-sky-400 hover:scale-[1.15] hover:shadow-[0_0_12px_rgba(56,189,248,0.6)] transition-all duration-300 select-none cursor-pointer">
                      <IconRenderer name={ml.iconName} size={11} />
                    </div>
                  </div>

                  {/* Right Column Box (Spacing placeholder for desktop structure) */}
                  <div className="w-full lg:w-1/2 hidden lg:block" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. PERSONAL INFORMATION */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto overflow-hidden border-t border-slate-900/60">
        <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-sky-500/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative text-center max-w-3xl mx-auto mb-16 space-y-3 z-10">
          <p className="text-xs sm:text-sm font-mono font-bold tracking-widest text-indigo-400 uppercase">// DIRECT CONTACT PARAMETERS</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-indigo-300 pb-1">
            Personal Information
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-mono leading-relaxed max-w-xl mx-auto">
            A precise summary of my key contact, operational, and regional coordinates.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          className="relative z-10 rounded-3xl border border-slate-800/80 bg-slate-900/30 backdrop-blur-md p-6 sm:p-10 lg:p-12 overflow-hidden hover:border-slate-700/60 transition-all duration-500"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-left">
            
            {/* Cell 1: Name */}
            <div className="space-y-1.5 border-b sm:border-b-0 pb-4 sm:pb-0 border-slate-800/40">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold flex items-center gap-1.5">
                <User size={12} className="text-sky-500" />
                Full Name
              </span>
              <p className="text-sm font-sans font-extrabold text-slate-200">
                {profileDetails.name}
              </p>
            </div>

            {/* Cell 2: Education */}
            <div className="space-y-1.5 border-b sm:border-b-0 pb-4 sm:pb-0 border-slate-800/40">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold flex items-center gap-1.5">
                <GraduationCap size={12} className="text-indigo-400" />
                Current Studies
              </span>
              <p className="text-sm font-sans font-bold text-slate-200">
                {profileDetails.educationSummary}
              </p>
            </div>

            {/* Cell 3: College */}
            <div className="space-y-1.5 border-b sm:border-b-0 pb-4 sm:pb-0 border-slate-800/40">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold flex items-center gap-1.5">
                <Compass size={12} className="text-sky-500" />
                Alma Mater
              </span>
              <p className="text-sm font-sans font-medium text-slate-200">
                {profileDetails.college}
              </p>
            </div>

            {/* Cell 4: Location */}
            <div className="space-y-1.5 pb-4 sm:pb-0">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold flex items-center gap-1.5">
                <MapPin size={12} className="text-indigo-400" />
                Location
              </span>
              <p className="text-sm font-sans font-medium text-slate-200">
                {profileDetails.location}
              </p>
            </div>

            {/* Row 2 - Cell 5: Languages */}
            <div className="space-y-1.5 border-b sm:border-b-0 pb-4 sm:pb-0 border-slate-800/40 pt-0 sm:pt-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold flex items-center gap-1.5">
                <Languages size={12} className="text-sky-500" />
                Languages Spoken
              </span>
              <p className="text-sm font-sans font-medium text-slate-200 leading-tight">
                {profileDetails.languages.join(' , ')}
              </p>
            </div>

            {/* Cell 6: Email */}
            <div className="space-y-1.5 border-b sm:border-b-0 pb-4 sm:pb-0 border-slate-800/40 pt-0 sm:pt-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold flex items-center gap-1.5">
                <Mail size={12} className="text-indigo-400" />
                Email Workspace
              </span>
              <a 
                href={`mailto:${profileDetails.email}`}
                className="text-sm font-mono text-sky-400 hover:underline break-all"
              >
                {profileDetails.email}
              </a>
            </div>

            {/* Cell 7: Phone */}
            <div className="space-y-1.5 border-b sm:border-b-0 pb-4 sm:pb-0 border-slate-800/40 pt-0 sm:pt-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold flex items-center gap-1.5">
                <Phone size={12} className="text-sky-500" />
                Phone Contact
              </span>
              <p className="text-sm font-mono text-slate-300">
                {profileDetails.phone}
              </p>
            </div>

            {/* Cell 8: Availability */}
            <div className="space-y-1.5 pt-0 sm:pt-4">
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold flex items-center gap-1.5">
                <Sparkles size={12} className="text-indigo-400" />
                Current Status
              </span>
              <p className="text-sm font-sans font-extrabold text-emerald-400 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block" />
                {profileDetails.availability}
              </p>
            </div>

          </div>
        </motion.div>
      </section>

      {/* 7. INTERESTS & HOBBIES SECTION */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto overflow-hidden border-t border-slate-900/40">
        <div className="absolute top-1/4 right-5 w-80 h-80 bg-sky-500/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative text-center max-w-3xl mx-auto mb-16 space-y-3 z-10">
          <p className="text-xs sm:text-sm font-mono font-bold tracking-widest text-sky-400 uppercase">// PERSONAL DRIVES & MINDSET</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-sky-300 pb-1">
            Interests & Hobbies
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-mono leading-relaxed max-w-xl mx-auto">
            What fuels my creativity and structured focus when I am not directly writing production code.
          </p>
        </div>

        <motion.div 
          variants={containerStagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 items-stretch relative z-10"
        >
          {interestsHobbies.map((item, idx) => (
            <motion.div
              key={item.title}
              variants={fadeInUp}
              whileHover={{ 
                y: -4,
                scale: 1.02,
                transition: { duration: 0.25 }
              }}
              className="p-5 rounded-xl border border-slate-850 bg-slate-900/20 backdrop-blur-sm hover:border-indigo-500/25 flex flex-col items-center justify-center text-center group transition-all duration-300 relative overflow-hidden"
            >
              {/* Subtle inner hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="w-10 h-10 rounded-xl bg-slate-950 text-indigo-400 border border-slate-800 flex items-center justify-center mb-3 group-hover:text-sky-400 group-hover:border-sky-500/20 transition-colors">
                <IconRenderer name={item.iconName} size={18} />
              </div>

              <h4 className="text-xs sm:text-sm font-sans font-extrabold text-slate-300 group-hover:text-white transition-colors">
                {item.title}
              </h4>
              <p className="text-[10px] font-mono text-slate-500 mt-1.5 leading-relaxed max-w-[160px] mx-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* 8. FUTURE GOALS ROADMAP */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto overflow-hidden border-t border-slate-900/40">
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative text-center max-w-3xl mx-auto mb-16 space-y-3 z-10">
          <p className="text-xs sm:text-sm font-mono font-bold tracking-widest text-indigo-400 uppercase">// ROADMAPS & HORIZONS</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-indigo-300 pb-1">
            Future Goals Roadmap
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 font-mono leading-relaxed max-w-xl mx-auto">
            Click on the sequential milestones below to reveal my targeted learning, mastery, and professional goals.
          </p>
        </div>

        {/* Visual roadmap nodes layout */}
        <div className="relative z-10 max-w-4xl mx-auto">
          {/* Horizontal connecting line for desktop, vertical for mobile */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 md:top-10 md:bottom-10 w-0.5 md:w-full md:h-0.5 bg-slate-850 -translate-x-[1px] md:-translate-x-0 md:-translate-y-[1px]" />

          {/* Steps container */}
          <div className="grid grid-cols-1 md:grid-cols-7 gap-6 md:gap-4 items-stretch relative">
            {roadmapGoals.map((step, idx) => {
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
                  {/* Step Bubble Node (Positioned explicitly along connecting axis) */}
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
                      className="overflow-hidden md:absolute md:left-1/2 md:-translate-x-1/2 md:w-64 md:z-30 md:bg-slate-950 md:border md:border-slate-800 md:p-4 md:rounded-xl md:shadow-2xl md:mt-4"
                    >
                      <p className="text-[11px] font-mono text-slate-400 leading-relaxed pt-2 md:pt-0">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-8 text-center text-[10px] font-mono text-slate-500 uppercase tracking-widest">
            &larr; click nodes to examine description details &rarr;
          </div>
        </div>
      </section>

      {/* 9. CALL TO ACTION */}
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
              <Clock size={18} className="animate-pulse" />
            </div>
          </div>

          <div className="max-w-2xl mx-auto space-y-4 mb-10">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-sky-300">
              Interested in working together?
            </h2>
            <p className="text-xs sm:text-[14px] font-mono text-slate-400 leading-relaxed max-w-xl mx-auto">
              I am active and currently seeking competitive, highly challenging professional opportunities. Let's align to implement optimized technical integrations.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-slate-950 font-mono text-xs font-extrabold tracking-widest uppercase transition-shadow shadow-lg w-full"
                aria-label="Navigate to contact page"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </Link>
            </motion.div>

            <motion.a
              href="/resume/resume-placeholder.pdf"
              download="Prathamesh_Agalave_Resume.pdf"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-slate-800 bg-slate-950/40 hover:bg-slate-900/60 hover:border-sky-500/30 text-slate-200 hover:text-sky-400 font-mono text-xs font-bold tracking-widest uppercase transition-all duration-300 w-full sm:w-auto"
              aria-label="Download resume pdf document"
            >
              <Download className="w-4 h-4" />
              <span>Download Resume</span>
            </motion.a>
          </div>
        </motion.div>
      </section>

    </div>
  );
}
