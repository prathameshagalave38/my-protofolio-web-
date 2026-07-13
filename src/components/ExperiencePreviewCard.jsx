import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, Calendar, MapPin, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/**
 * Premium Two-Column Experience Preview Card.
 * Desktop: Left column has a prominent company logo placeholder/branding;
 * Right column has role details, responsibilities, skills learned, and navigation button.
 */
export default function ExperiencePreviewCard({ experience, index = 0 }) {
  const { t } = useLanguage();

  return (
    <motion.div
      id={`experience-preview-card-${experience.id || index}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative rounded-2xl border border-slate-800/80 bg-slate-900/35 dark:bg-slate-950/35 backdrop-blur-md p-6 sm:p-8 lg:p-10 hover:border-sky-500/40 hover:shadow-[0_20px_45px_-15px_rgba(56,189,248,0.2)] transition-all duration-500 overflow-hidden group select-none"
    >
      {/* Absolute Decorative elements */}
      <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-sky-500 opacity-0 group-hover:opacity-[0.05] blur-3xl transition-opacity duration-700 pointer-events-none" />
      <div className="absolute -bottom-5 -left-5 w-40 h-40 rounded-full bg-indigo-500 opacity-0 group-hover:opacity-[0.05] blur-3xl transition-opacity duration-700 pointer-events-none" />

      {/* Main Grid: 2-Columns on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        
        {/* LEFT COLUMN: Company Logo & Branding block (Lg: 3 columns) */}
        <div className="lg:col-span-3 flex flex-col items-center lg:items-start justify-center border-b lg:border-b-0 lg:border-r border-slate-800/60 pb-6 lg:pb-0 lg:pr-8">
          <motion.div 
            whileHover={{ scale: 1.05, rotate: 2 }}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-br from-sky-400/10 via-sky-500/5 to-indigo-500/10 text-sky-400 font-sans font-extrabold flex items-center justify-center text-2xl sm:text-3xl border border-sky-500/20 shadow-inner group-hover:shadow-[0_0_20px_rgba(56,189,248,0.25)] group-hover:border-sky-500/40 transition-all duration-500 relative"
          >
            {/* Soft pulsing inner aura */}
            <span className="absolute inset-0 rounded-2xl bg-sky-500/5 animate-pulse pointer-events-none" />
            {experience.logoPlaceholder || 'DW'}
          </motion.div>
          
          <div className="mt-4 text-center lg:text-left space-y-1">
            <h4 className="text-sm font-sans font-extrabold text-slate-100 group-hover:text-white transition-colors duration-300">
              {experience.company}
            </h4>
            <p className="text-xs font-mono text-slate-500 flex items-center justify-center lg:justify-start gap-1">
              <MapPin size={11} className="text-slate-600" />
              {experience.location || 'Pune, India'}
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN: Position Details, Responsibilities, and Skills Learned (Lg: 9 columns) */}
        <div className="lg:col-span-9 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            
            {/* Header: Role Title & Duration */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-800/40 pb-3">
              <div className="space-y-0.5">
                <span className="text-[10px] font-mono uppercase tracking-widest text-sky-400 font-bold flex items-center gap-1.5">
                  <Briefcase size={12} />
                  INTERNSHIP ROLE
                </span>
                <h3 className="text-lg sm:text-xl font-sans font-extrabold text-slate-100 group-hover:text-white transition-colors duration-300">
                  {experience.role}
                </h3>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/60 border border-slate-800 text-slate-400 group-hover:text-sky-300 group-hover:border-sky-500/20 transition-all duration-500 text-xs font-mono">
                <Calendar size={12} className="text-slate-500 group-hover:text-sky-400" />
                <span>{experience.duration}</span>
              </div>
            </div>

            {/* Role Description */}
            <p className="text-xs sm:text-sm font-mono text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors duration-300">
              {experience.description || 'Developed Python-driven automation scripts and integrated intelligent AI models into real-world client prototypes.'}
            </p>

            {/* High-fidelity checklist summary of highlights */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-slate-400">
              {experience.responsibilities?.slice(0, 4).map((resp, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="text-sky-400/80 mt-0.5 select-none">&rarr;</span>
                  <span className="line-clamp-2">{resp}</span>
                </li>
              ))}
            </ul>

            {/* Skills Learned Badges */}
            <div className="space-y-2 pt-2">
              <h5 className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold flex items-center gap-1">
                <Sparkles size={11} className="text-sky-500/70" />
                {t('home.experience.skillsLearned')}
              </h5>
              <div className="flex flex-wrap gap-1.5">
                {experience.technologies?.map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] font-mono px-2.5 py-1 rounded bg-slate-950 border border-slate-850 text-slate-400 hover:text-sky-400 hover:border-sky-500/25 transition-all duration-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>

          {/* Action CTA Button inside Card */}
          <div className="pt-4 flex justify-end">
            <Link
              to="/experience"
              className="group/btn inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-800 bg-slate-950/40 hover:bg-slate-900/60 hover:border-sky-500/30 text-slate-300 hover:text-sky-400 font-mono text-xs font-bold uppercase tracking-wider transition-all duration-300"
              aria-label="View experience details page"
            >
              <span>{t('home.experience.viewAll')}</span>
              <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
            </Link>
          </div>

        </div>

      </div>

    </motion.div>
  );
}
