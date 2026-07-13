import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  UserCheck, 
  Cpu, 
  GraduationCap, 
  Briefcase, 
  Code, 
  Globe, 
  Calendar, 
  Sparkles, 
  Layers, 
  Mail, 
  ArrowRight, 
  ChevronDown, 
  Download, 
  ExternalLink, 
  FileText, 
  CheckCircle,
  HelpCircle,
  Clock,
  Terminal,
  Bookmark
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { resumeData } from '../data/resume';

// Local Icon Resolver for Overview Cards
const IconResolver = ({ name, className = '', size = 20 }) => {
  const iconMap = {
    UserCheck, Cpu, GraduationCap, Briefcase, Code, Globe, FileText
  };
  const IconComponent = iconMap[name] || FileText;
  return <IconComponent size={size} className={className} />;
};

// FAQ Accordion Item Component
const FAQItem = ({ item, isOpen, onToggle }) => {
  return (
    <div className="border border-slate-850 bg-slate-900/10 rounded-2xl overflow-hidden transition-colors hover:border-sky-500/10">
      <button
        onClick={onToggle}
        className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 font-sans font-extrabold text-sm sm:text-base text-slate-200 hover:text-white transition-all select-none"
        aria-expanded={isOpen}
      >
        <span className="flex items-center gap-3">
          <HelpCircle size={16} className="text-sky-400 flex-shrink-0" />
          <span>{item.question}</span>
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-slate-400"
        >
          <ChevronDown size={18} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            <div className="px-6 pb-6 pt-1 text-xs sm:text-sm font-mono text-slate-400 leading-relaxed border-t border-slate-850/40">
              {item.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function Resume() {
  const { t } = useLanguage();
  const [openFAQ, setOpenFAQ] = useState(null);
  const [viewMode, setViewMode] = useState('sheet'); // 'sheet' (Interactive CSS sheet) or 'pdf' (PDF embedded iFrame)
  const [pdfLoadError, setPdfLoadError] = useState(false);

  const { overview, downloadDetails, quickInfo, faqs } = resumeData;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-sky-500/30 selection:text-sky-300 pb-20">
      <Helmet>
        <title>{t('nav.resume')} | Prathamesh Agalave</title>
        <meta name="description" content="View, preview, or download Prathamesh Agalave's professional resume. Review computer engineering credentials, core skills, and FAQ." />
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
            // CURRICULUM VITAE
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-sky-300"
          >
            My Resume
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xs sm:text-sm md:text-base text-slate-400 font-mono max-w-2xl mx-auto leading-relaxed"
          >
            Download or preview my latest professional resume detailing skills, internships, and courses.
          </motion.p>
        </div>
      </section>

      {/* 2. RESUME OVERVIEW STATUS CARDS */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {overview.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="p-6 rounded-2xl border border-slate-850 bg-slate-900/15 backdrop-blur-sm relative overflow-hidden group hover:border-slate-800 hover:bg-slate-900/25 transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-slate-500/5 blur-lg rounded-full pointer-events-none" />
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl bg-slate-950 border border-slate-800 ${stat.color}`}>
                  <IconResolver name={stat.iconName} size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">
                    {stat.title}
                  </p>
                  <h4 className="text-sm sm:text-base font-sans font-black text-slate-200 mt-1">
                    {stat.value}
                  </h4>
                  <p className="text-[11px] font-mono text-slate-400 mt-0.5 leading-normal">
                    {stat.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. RESUME INTERACTIVE PREVIEW & EMBEDDED PDF CO-LAYOUT */}
      <section className="relative py-8 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto z-10">
        <div className="rounded-3xl border border-slate-850 bg-slate-900/20 backdrop-blur-md overflow-hidden relative">
          
          {/* Header Controls */}
          <div className="p-4 sm:p-5 bg-slate-950/60 border-b border-slate-850/80 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/40" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/40" />
              <div className="w-3 h-3 rounded-full bg-green-500/40" />
              <span className="text-xs font-mono text-slate-500 ml-2">resume_viewer.sh</span>
            </div>

            {/* View Mode Toggles */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-950 border border-slate-850">
              <button
                onClick={() => setViewMode('sheet')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all ${
                  viewMode === 'sheet'
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Interactive
              </button>
              <button
                onClick={() => setViewMode('pdf')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold uppercase tracking-wider transition-all ${
                  viewMode === 'pdf'
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                PDF Document
              </button>
            </div>
          </div>

          {/* Content Area */}
          <div className="p-6 sm:p-8 md:p-12 min-h-[450px] flex items-center justify-center relative bg-slate-950/30">
            <AnimatePresence mode="wait">
              {viewMode === 'sheet' ? (
                <motion.div
                  key="sheet"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="w-full max-w-4xl rounded-2xl bg-slate-900/40 border border-slate-850 p-6 sm:p-10 space-y-8 text-left relative overflow-hidden group shadow-2xl"
                >
                  {/* Subtle paper line accents */}
                  <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-600" />
                  
                  {/* Header Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-850 pb-6">
                    <div>
                      <h2 className="text-2xl sm:text-3xl font-sans font-black tracking-tight text-slate-100">
                        Prathamesh Agalave
                      </h2>
                      <p className="text-xs sm:text-sm font-mono text-sky-400 font-bold mt-1">
                        Python AI/ML Intern & Full Stack Developer
                      </p>
                    </div>
                    <div className="text-left sm:text-right text-[11px] font-mono text-slate-400 space-y-1">
                      <div>Nanded, Maharashtra, India</div>
                      <div className="text-slate-300">prathameshagalave38@gmail.com</div>
                      <div className="text-sky-400/80 hover:underline">github.com/prathameshagalave</div>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Left Column (Contact, Expertise) */}
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <h4 className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-extrabold flex items-center gap-1.5">
                          <Bookmark size={11} className="text-sky-400" />
                          <span>Technical Profile</span>
                        </h4>
                        <p className="text-[11px] font-mono text-slate-400 leading-relaxed">
                          Rigorous academic foundation coupled with remote AI development experience, specialized in FastAPI, REST routes, and smart prompt structures.
                        </p>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-extrabold flex items-center gap-1.5">
                          <Terminal size={11} className="text-sky-400" />
                          <span>Core Expertise</span>
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {quickInfo.skills.list.map((skill) => (
                            <span 
                              key={skill} 
                              className="text-[10px] font-mono bg-slate-950 border border-slate-900 px-2.5 py-1 rounded-md text-slate-300"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-extrabold flex items-center gap-1.5">
                          <Globe size={11} className="text-sky-400" />
                          <span>Languages Spoken</span>
                        </h4>
                        <ul className="space-y-1.5 text-xs font-mono text-slate-300">
                          {quickInfo.languages.list.map((lang) => (
                            <li key={lang} className="flex items-center gap-2">
                              <span className="text-sky-500 select-none">•</span>
                              <span>{lang}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Right Column (Experience, Education) */}
                    <div className="md:col-span-2 space-y-6 md:border-l md:border-slate-850/60 md:pl-8">
                      {/* Experience */}
                      <div className="space-y-4">
                        <h4 className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-extrabold flex items-center gap-1.5">
                          <Briefcase size={11} className="text-sky-400" />
                          <span>Recent Internship Experience</span>
                        </h4>
                        {quickInfo.experience.items.map((job, idx) => (
                          <div key={idx} className="space-y-1 p-4 rounded-xl bg-slate-950/40 border border-slate-900">
                            <div className="flex items-center justify-between text-xs sm:text-sm font-sans font-extrabold text-slate-200">
                              <span>{job.role}</span>
                              <span className="text-[10px] font-mono text-slate-500 font-medium">{job.duration}</span>
                            </div>
                            <div className="text-[11px] font-mono text-sky-400/80 font-bold">{job.company}</div>
                            <p className="text-[11px] font-mono text-slate-400 leading-relaxed mt-1">
                              Built REST API endpoints featuring auto-generated API schema structures, prompt rules, and automated collecting routines.
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Education */}
                      <div className="space-y-4">
                        <h4 className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-extrabold flex items-center gap-1.5">
                          <GraduationCap size={11} className="text-sky-400" />
                          <span>Academic Education</span>
                        </h4>
                        {quickInfo.education.items.map((edu, idx) => (
                          <div key={idx} className="space-y-1 p-4 rounded-xl bg-slate-950/40 border border-slate-900">
                            <div className="flex items-center justify-between text-xs sm:text-sm font-sans font-extrabold text-slate-200">
                              <span>{edu.degree}</span>
                              <span className="text-[10px] font-mono text-slate-500 font-medium">{edu.duration}</span>
                            </div>
                            <div className="text-[11px] font-mono text-indigo-400/80 font-bold">{edu.institution}</div>
                            <div className="text-[10px] font-mono text-slate-400">{edu.location}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="pdf"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="w-full max-w-4xl h-[600px] rounded-2xl overflow-hidden border border-slate-850 bg-slate-900/20 relative"
                >
                  {/* PDF Fallback preview if no file exists */}
                  {pdfLoadError ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center space-y-4 bg-slate-950/50">
                      <div className="w-14 h-14 rounded-full bg-slate-900 border border-slate-800 text-slate-500 flex items-center justify-center mx-auto text-xl">
                        📄
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-base sm:text-lg font-sans font-extrabold text-slate-300">
                          Document preview placeholder
                        </h4>
                        <p className="text-xs font-mono text-slate-500 max-w-xs mx-auto leading-relaxed">
                          The actual PDF will later be placed in <code className="bg-slate-900 border border-slate-850 px-1.5 py-0.5 rounded text-sky-400">public/resume/resume.pdf</code>.
                          Use the "Interactive" view on the left or click "Download PDF" below to download.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <iframe
                      src={downloadDetails.filePath}
                      title="Prathamesh Agalave Resume PDF"
                      className="w-full h-full border-none"
                      onError={() => setPdfLoadError(true)}
                      onLoad={(e) => {
                        // Check if the loaded document is empty or 404
                        try {
                          const doc = e.currentTarget.contentDocument || e.currentTarget.contentWindow?.document;
                          if (doc && doc.body && (doc.body.innerText.includes('404') || doc.body.innerText.includes('Not Found'))) {
                            setPdfLoadError(true);
                          }
                        } catch (err) {
                          // Cross-origin restriction can occur in some frames, so let's default to a nice visual fallback anyway
                          // if there is an error
                        }
                      }}
                    />
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 4. PREMIUM DOWNLOAD SECTION AREA */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 w-full max-w-5xl mx-auto z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="p-6 sm:p-8 rounded-3xl border border-slate-850 bg-slate-900/10 backdrop-blur-md relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-48 h-48 bg-sky-500/5 blur-[80px] pointer-events-none" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Download Details Meta left */}
            <div className="space-y-4">
              <span className="text-[10px] font-mono font-bold tracking-widest text-sky-400 uppercase">
                // FILE DISTRIBUTION SPECIFICATIONS
              </span>
              <h3 className="text-xl sm:text-2xl font-sans font-black text-slate-100 tracking-tight">
                Download Professional PDF
              </h3>
              <p className="text-xs sm:text-sm font-mono text-slate-400 leading-relaxed max-w-md">
                Get a clean, printable single-page PDF containing fully verified credentials, technology expertise summaries, and academic modules.
              </p>

              {/* Tag Parameters */}
              <div className="flex flex-wrap gap-4 text-[11px] font-mono text-slate-500 pt-1">
                <div className="flex items-center gap-1.5">
                  <Clock size={12} className="text-sky-500" />
                  <span>Last Updated: <strong className="text-slate-400 font-semibold">{downloadDetails.lastUpdated}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Bookmark size={12} className="text-indigo-500" />
                  <span>Version: <strong className="text-slate-400 font-semibold">{downloadDetails.version}</strong></span>
                </div>
                <div className="flex items-center gap-1.5">
                  <FileText size={12} className="text-emerald-500" />
                  <span>File Size: <strong className="text-slate-400 font-semibold">{downloadDetails.fileSize}</strong></span>
                </div>
              </div>
            </div>

            {/* Downloader Button Area Right */}
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-end">
              <button
                onClick={handlePrint}
                className="w-full sm:w-auto px-6 py-3.5 text-center text-xs font-mono font-bold tracking-widest uppercase bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-xl transition-all"
              >
                Print Resume
              </button>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                href={downloadDetails.filePath}
                download={downloadDetails.fileName}
                className="w-full sm:w-auto px-8 py-3.5 text-center text-xs font-mono font-black tracking-widest uppercase bg-sky-500 hover:bg-sky-400 text-slate-950 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-[0_0_20px_rgba(56,189,248,0.3)]"
              >
                <Download size={13} />
                <span>Download PDF</span>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 5. QUICK INFORMATION CARD DECK */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto z-10 border-t border-slate-900/40">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-mono font-bold tracking-widest text-sky-400 uppercase">// CREDENTIAL AT A GLANCE</span>
          <h3 className="text-2xl sm:text-3xl font-sans font-extrabold text-slate-100">
            Quick Information
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 font-mono">
            Key indicators and parameters driven directly from verified centralized records.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Education Quick block */}
          <div className="p-5 rounded-2xl border border-slate-850 bg-slate-900/15 hover:border-slate-800 transition-colors space-y-3 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-sky-500/5 blur-md pointer-events-none" />
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <GraduationCap size={14} className="text-sky-500" />
              <span>{quickInfo.education.title}</span>
            </h4>
            {quickInfo.education.items.map((edu, idx) => (
              <div key={idx} className="space-y-1 font-mono">
                <span className="text-xs sm:text-sm font-sans font-extrabold text-slate-200 block leading-tight">{edu.degree}</span>
                <span className="text-[11px] text-slate-400 block leading-snug">{edu.institution}</span>
                <span className="text-[10px] text-slate-500 block">{edu.duration}</span>
              </div>
            ))}
          </div>

          {/* Experience Quick block */}
          <div className="p-5 rounded-2xl border border-slate-850 bg-slate-900/15 hover:border-slate-800 transition-colors space-y-3 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-500/5 blur-md pointer-events-none" />
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <Briefcase size={14} className="text-indigo-400" />
              <span>{quickInfo.experience.title}</span>
            </h4>
            {quickInfo.experience.items.map((exp, idx) => (
              <div key={idx} className="space-y-1 font-mono">
                <span className="text-xs sm:text-sm font-sans font-extrabold text-slate-200 block leading-tight">{exp.role}</span>
                <span className="text-[11px] text-indigo-400 block font-bold leading-snug">{exp.company}</span>
                <span className="text-[10px] text-slate-500 block">{exp.duration}</span>
              </div>
            ))}
          </div>

          {/* Skills Quick block */}
          <div className="p-5 rounded-2xl border border-slate-850 bg-slate-900/15 hover:border-slate-800 transition-colors space-y-3 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-teal-500/5 blur-md pointer-events-none" />
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <Code size={14} className="text-teal-400" />
              <span>{quickInfo.skills.title}</span>
            </h4>
            <div className="flex flex-wrap gap-1">
              {quickInfo.skills.list.slice(0, 7).map((skill) => (
                <span key={skill} className="text-[10px] font-mono bg-slate-950 border border-slate-900 px-2.5 py-0.5 rounded text-slate-400 font-semibold">
                  {skill}
                </span>
              ))}
              <span className="text-[10px] font-mono text-slate-500 px-1 py-0.5 font-bold">+{quickInfo.skills.list.length - 7} more</span>
            </div>
          </div>

          {/* Languages Quick block */}
          <div className="p-5 rounded-2xl border border-slate-850 bg-slate-900/15 hover:border-slate-800 transition-colors space-y-3 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-amber-500/5 blur-md pointer-events-none" />
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <Globe size={14} className="text-amber-400" />
              <span>{quickInfo.languages.title}</span>
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {quickInfo.languages.list.map((lang) => (
                <span key={lang} className="text-[10px] font-mono bg-slate-950 border border-slate-900 px-2.5 py-0.5 rounded text-slate-300 font-semibold">
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {/* Availability Quick block */}
          <div className="p-5 rounded-2xl border border-slate-850 bg-slate-900/15 hover:border-slate-800 transition-colors space-y-3 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/5 blur-md pointer-events-none" />
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <UserCheck size={14} className="text-emerald-400" />
              <span>{quickInfo.availability.title}</span>
            </h4>
            <div className="space-y-1 font-mono">
              <span className="text-xs sm:text-sm font-sans font-extrabold text-slate-200 block leading-tight">Current Target</span>
              <span className="text-[11px] text-emerald-400 font-bold block">{quickInfo.availability.status}</span>
            </div>
          </div>

          {/* Projects Quick link block */}
          <div className="p-5 rounded-2xl border border-slate-850 bg-slate-900/15 hover:border-slate-800 transition-colors space-y-3 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-16 h-16 bg-purple-500/5 blur-md pointer-events-none" />
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
              <Layers size={14} className="text-purple-400" />
              <span>Portfolios & Works</span>
            </h4>
            <div className="space-y-2">
              <p className="text-[11px] font-mono text-slate-400 leading-normal">
                Explore custom Python scrapers, generative chat models, and single screen react systems.
              </p>
              <Link 
                to="/projects" 
                className="text-[10px] font-mono font-bold text-sky-400 hover:text-sky-300 flex items-center gap-1.5 uppercase tracking-wider"
              >
                <span>Browse Catalog</span>
                <ArrowRight size={10} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ ACCORDION SECTION */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 w-full max-w-4xl mx-auto z-10 border-t border-slate-900/40">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase">// REQUISITE INQUIRIES</span>
          <h3 className="text-2xl sm:text-3xl font-sans font-extrabold text-slate-100">
            Frequently Asked Questions
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 font-mono">
            Answers to standard collaborative queries regarding engagement types and operational focus areas.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <FAQItem
              key={faq.id}
              item={faq}
              isOpen={openFAQ === idx}
              onToggle={() => setOpenFAQ(openFAQ === idx ? null : idx)}
            />
          ))}
        </div>
      </section>

      {/* 7. CALL TO ACTION */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto overflow-hidden border-t border-slate-900/40">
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
              Let's Work Together
            </h2>
            <p className="text-xs sm:text-[14px] font-mono text-slate-400 leading-relaxed max-w-xl mx-auto">
              Ready to collaborate on robust software integrations? Reach out to schedule a consultation sprint.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
              <Link
                to="/contact"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-sky-500 text-slate-950 font-mono text-xs font-extrabold tracking-widest uppercase transition-shadow shadow-lg w-full"
                aria-label="Navigate to contact interface"
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
              <Link
                to="/projects"
                className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-slate-800 bg-slate-950/40 hover:bg-slate-900/60 hover:border-indigo-500/30 text-slate-200 hover:text-indigo-400 font-mono text-xs font-bold tracking-widest uppercase transition-all duration-300 w-full"
                aria-label="Navigate to projects directory"
              >
                <Layers className="w-4 h-4" />
                <span>View Projects</span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </section>

    </div>
  );
}
