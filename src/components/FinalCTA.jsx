import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Mail, Download, ArrowRight, Sparkles, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function FinalCTA() {
  const { t } = useLanguage();

  return (
    <section 
      id="final-cta" 
      className="relative py-24 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto overflow-hidden border-t border-slate-900/40 select-none"
    >
      {/* Visual background wrapper with soft radial dark mask */}
      <div className="absolute inset-0 bg-radial-gradient(ellipse_at_center,transparent_40%,rgba(2,6,23,0.95)_100%) pointer-events-none" />

      {/* AMBIENT GLOWS & ORBS (Levitating) */}
      <motion.div
        animate={{
          y: [0, -15, 0],
          x: [0, 10, 0],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -top-10 left-10 w-[280px] h-[280px] rounded-full bg-sky-500/10 blur-[80px] pointer-events-none"
      />
      <motion.div
        animate={{
          y: [0, 15, 0],
          x: [0, -10, 0],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute -bottom-10 right-10 w-[320px] h-[320px] rounded-full bg-indigo-500/10 blur-[90px] pointer-events-none"
      />

      {/* Wide Premium Glass Container */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-900/35 via-slate-950/20 to-slate-900/35 backdrop-blur-md p-8 sm:p-12 lg:p-16 text-center shadow-2xl hover:border-sky-500/30 hover:shadow-[0_25px_60px_-25px_rgba(56,189,248,0.25)] transition-all duration-700 overflow-hidden group"
      >
        {/* Soft diagonal light streak decoration */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-sky-500/[0.03] to-transparent transform -skew-y-12 translate-y-[-50%] group-hover:translate-y-[100%] transition-transform duration-[2000ms] ease-out pointer-events-none" />

        {/* Floating miniature diamond shapes */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="absolute top-8 right-12 text-sky-500/20 pointer-events-none select-none"
        >
          <Sparkles size={24} />
        </motion.div>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute bottom-8 left-12 text-indigo-500/20 pointer-events-none select-none"
        >
          <Sparkles size={20} />
        </motion.div>

        {/* Sparkle Header Emblem */}
        <div className="flex justify-center mb-6">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 10 }}
            className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.15)] group-hover:shadow-[0_0_25px_rgba(56,189,248,0.3)] transition-all duration-500"
          >
            <Send size={18} className="transform rotate-[-15deg]" />
          </motion.div>
        </div>

        {/* Banner Texts */}
        <div className="max-w-2xl mx-auto space-y-4 mb-10">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-sky-300">
            {t('home.cta.title')}
          </h2>
          <p className="text-xs sm:text-[14px] font-mono text-slate-400 leading-relaxed max-w-xl mx-auto">
            {t('home.cta.desc')}
          </p>
        </div>

        {/* Two Actions Grid/Flex */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          {/* Button 1: Contact Me */}
          <motion.div 
            whileHover={{ scale: 1.05 }} 
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto"
          >
            <Link
              to="/contact"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-slate-950 font-mono text-xs font-extrabold tracking-widest uppercase transition-shadow shadow-lg shadow-sky-500/15 hover:shadow-sky-400/25 cursor-pointer relative overflow-hidden group focus:outline-none focus:ring-2 focus:ring-sky-500 w-full"
              aria-label="Navigate to contact page to send a message"
            >
              <Mail className="w-4 h-4" />
              <span>{t('home.cta.btnContact')}</span>
              <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </Link>
          </motion.div>

          {/* Button 2: Download Resume */}
          <motion.a
            href="/resume/resume-placeholder.pdf"
            download="Prathamesh_Agalave_Resume.pdf"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl border border-slate-800 bg-slate-950/40 hover:bg-slate-900/60 hover:border-sky-500/30 text-slate-200 hover:text-sky-400 font-mono text-xs font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-500 w-full sm:w-auto"
            aria-label="Download Prathamesh Agalave's Resume PDF"
          >
            <Download className="w-4 h-4" />
            <span>{t('home.cta.btnResume')}</span>
          </motion.a>
        </div>

      </motion.div>
    </section>
  );
}
