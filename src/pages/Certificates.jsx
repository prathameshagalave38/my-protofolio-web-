import { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  Award, 
  Compass, 
  CheckCircle2, 
  Sparkles, 
  Layout, 
  Terminal, 
  BrainCircuit, 
  X, 
  ExternalLink, 
  ShieldCheck, 
  Layers, 
  Mail, 
  BookOpen, 
  ArrowRight,
  ChevronRight,
  Database,
  Cloud,
  Wrench,
  FolderDot
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { certificatesData } from '../data/certificates';
import CertificateCard from '../components/CertificateCard';

// Icon Resolver for Overview Stats & Achievements
const IconResolver = ({ name, className = '', size = 18 }) => {
  const iconMap = {
    Award, Compass, CheckCircle2, Sparkles, Layout, Terminal, BrainCircuit, Database, Cloud, Wrench, FolderDot
  };
  const IconComponent = iconMap[name] || Award;
  return <IconComponent size={size} className={className} />;
};

// Animated Counter Component
const AnimatedCounter = ({ value, duration = 1000 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value, 10);
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 15);
    
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{count}</span>;
};

export default function Certificates() {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedCert, setSelectedCert] = useState(null);
  const modalRef = useRef(null);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Close modal when clicking outside
  const handleOutsideClick = (e) => {
    if (modalRef.current && !modalRef.current.contains(e.target)) {
      setSelectedCert(null);
    }
  };

  // Filter logic
  const filteredCertificates = activeCategory === 'all' 
    ? certificatesData.items 
    : certificatesData.items.filter(cert => cert.category === activeCategory);

  // Layout animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 }
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-sky-500/30 selection:text-sky-300 pb-20">
      <Helmet>
        <title>{t('nav.certificates')} | Prathamesh Agalave</title>
        <meta name="description" content="Explore verified technology course completions, learning milestones, and cloud certifications of Prathamesh Agalave." />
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
            // CERTIFICATIONS & CREDENTIALS
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-sky-300"
          >
            My Certificates
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xs sm:text-sm md:text-base text-slate-400 font-mono max-w-2xl mx-auto leading-relaxed"
          >
            A collection of certifications, achievements and continuous learning milestones throughout my development journey.
          </motion.p>
        </div>
      </section>

      {/* 2. CERTIFICATES OVERVIEW (ANIME COUNTERS) */}
      <section className="relative py-12 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {certificatesData.stats.map((stat) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-5 rounded-2xl border border-slate-850 bg-slate-900/15 backdrop-blur-sm relative overflow-hidden group hover:border-slate-800 hover:bg-slate-900/25 transition-all duration-300"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-slate-500/5 blur-md rounded-full pointer-events-none" />
              <div className="flex items-center gap-3">
                <div className={`p-2.5 rounded-xl bg-slate-950 border border-slate-800 ${stat.color}`}>
                  <IconResolver name={stat.iconName} size={16} />
                </div>
                <div className="space-y-0.5">
                  <span className="text-[10px] font-mono text-slate-500 font-bold uppercase tracking-wider block">
                    {stat.label}
                  </span>
                  <div className="text-xl sm:text-2xl font-sans font-black text-slate-100">
                    <AnimatedCounter value={stat.value} />
                    <span className="text-sky-400/80 ml-0.5 text-lg font-bold">+</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. CATEGORY FILTER CHIPS */}
      <section className="relative py-4 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto z-10">
        <div className="flex flex-wrap items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 scrollbar-none">
          {certificatesData.categories.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider rounded-xl transition-all duration-300 border flex items-center gap-1.5 whitespace-nowrap ${
                  isSelected 
                    ? 'bg-sky-500 text-slate-950 border-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.25)]' 
                    : 'bg-slate-900/30 text-slate-400 border-slate-850 hover:border-slate-800 hover:text-slate-200'
                }`}
                aria-label={`Filter by ${cat.label}`}
              >
                {cat.id !== 'all' && (
                  <span className={`w-1 h-1 rounded-full ${isSelected ? 'bg-slate-950' : 'bg-slate-600'}`} />
                )}
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. CERTIFICATES GRID */}
      <section className="relative py-8 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto z-10">
        <AnimatePresence mode="popLayout">
          {filteredCertificates.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="p-16 text-center rounded-3xl border-2 border-dashed border-slate-900 bg-slate-900/5 backdrop-blur-sm max-w-lg mx-auto space-y-4 mt-6"
            >
              <div className="w-14 h-14 rounded-full bg-slate-950 border border-slate-850 text-slate-500 flex items-center justify-center mx-auto text-xl">
                📜
              </div>
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-sans font-extrabold text-slate-300">
                  No certifications found
                </h3>
                <p className="text-xs font-mono text-slate-500 max-w-xs mx-auto leading-relaxed">
                  Currently preparing advanced courses for this specific pipeline standard. Explore others above!
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredCertificates.map((cert) => (
                <CertificateCard
                  key={cert.id}
                  certificate={cert}
                  onViewDetails={setSelectedCert}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 5. ACHIEVEMENTS SUMMARY */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto z-10 border-t border-slate-900/40 mt-12">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-mono font-bold tracking-widest text-indigo-400 uppercase">// STUDY ENGAGEMENTS</span>
          <h3 className="text-2xl sm:text-3xl font-sans font-extrabold text-slate-100">
            Achievements Summary
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 font-mono">
            Key indicators reflecting the focus areas and knowledge benchmarks I have hit.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificatesData.achievements.map((item, idx) => (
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
                <IconResolver name={item.iconName} size={18} />
              </div>

              <h4 className="text-sm font-sans font-extrabold text-slate-200">
                {item.title}
              </h4>
              <p className="text-xs font-mono text-slate-400 mt-2 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. CALL TO ACTION */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto overflow-hidden border-t border-slate-900/40">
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
              Want to see my practical work?
            </h2>
            <p className="text-xs sm:text-[14px] font-mono text-slate-400 leading-relaxed max-w-xl mx-auto">
              Match my knowledge credentials against actual functional code deployments, backend servers, and API structures.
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

      {/* 7. PREMIUM PREVIEW MODAL */}
      <AnimatePresence>
        {selectedCert && (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              ref={modalRef}
              className="relative w-full max-w-3xl rounded-3xl border border-slate-850 bg-slate-900/90 backdrop-blur-xl p-6 sm:p-8 shadow-2xl z-10 overflow-hidden flex flex-col md:flex-row gap-6 max-h-[90vh] md:max-h-none overflow-y-auto"
            >
              {/* Top corner close button for mobile convenience */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white transition-all z-20"
                aria-label="Close details modal"
              >
                <X size={16} />
              </button>

              {/* Left Column: Large Image Placeholder */}
              <div className="w-full md:w-1/2 space-y-4">
                <div className="rounded-2xl overflow-hidden aspect-video bg-slate-950 border border-slate-850 relative group shadow-inner">
                  <img
                    src={selectedCert.thumbnailPlaceholder}
                    alt={selectedCert.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-75"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 to-transparent pointer-events-none" />
                </div>
                
                {/* Embedded Verify Action for quick lookup */}
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-900 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                    <ShieldCheck size={14} className="text-emerald-400" />
                    <span>Cryptographic Verification Link</span>
                  </div>
                  <a
                    href={selectedCert.verifyURL}
                    target="_blank"
                    rel="noreferrer"
                    className="text-xs font-mono text-sky-400 hover:underline flex items-center gap-1.5 break-all font-semibold"
                  >
                    <span>{selectedCert.verifyURL}</span>
                    <ExternalLink size={11} className="flex-shrink-0" />
                  </a>
                </div>
              </div>

              {/* Right Column: Descriptions & Metadata */}
              <div className="w-full md:w-1/2 flex flex-col justify-between space-y-5 pr-2">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-bold tracking-widest text-sky-400 uppercase">
                      {selectedCert.issuer}
                    </span>
                    <h2 id="modal-title" className="text-lg sm:text-xl font-sans font-extrabold text-slate-100 leading-snug">
                      {selectedCert.title}
                    </h2>
                  </div>

                  {/* Metadata Row */}
                  <div className="grid grid-cols-2 gap-3 p-3 rounded-xl bg-slate-950 border border-slate-900 text-xs font-mono">
                    <div>
                      <span className="text-[9px] text-slate-500 uppercase block font-bold">Issue Date</span>
                      <span className="text-slate-300 font-semibold">{selectedCert.issueDate}</span>
                    </div>
                    <div>
                      <span className="text-[9px] text-slate-500 uppercase block font-bold">Credential ID</span>
                      <span className="text-slate-300 break-all font-semibold">{selectedCert.credentialId}</span>
                    </div>
                  </div>

                  {/* Course Description */}
                  <div className="space-y-1">
                    <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">Course Scope Summary</h4>
                    <p className="text-xs font-mono text-slate-400 leading-relaxed">
                      {selectedCert.description}
                    </p>
                  </div>

                  {/* Skills Tag Cloud */}
                  <div className="space-y-2 pt-1">
                    <h4 className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">Skills Acquired</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedCert.skills.map((skill) => (
                        <span 
                          key={skill} 
                          className="text-[10px] font-mono bg-slate-950 border border-slate-900 px-2 py-0.5 rounded text-slate-300 hover:text-sky-400 hover:border-sky-500/20 transition-all select-none font-semibold"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Trigger Buttons */}
                <div className="pt-4 border-t border-slate-850/60 flex items-center justify-end gap-3 mt-4 md:mt-0">
                  <button
                    onClick={() => setSelectedCert(null)}
                    className="px-4 py-2 text-xs font-mono font-bold uppercase tracking-wider bg-slate-950 hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-white rounded-xl transition-all"
                  >
                    Close
                  </button>
                  <a
                    href={selectedCert.verifyURL}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 text-xs font-mono font-black uppercase tracking-wider bg-gradient-to-r from-sky-500 to-blue-600 hover:opacity-90 text-slate-950 rounded-xl transition-all flex items-center gap-1.5"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
