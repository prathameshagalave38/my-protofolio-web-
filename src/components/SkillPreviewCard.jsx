import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SkillLogos } from './SkillLogos';

/**
 * Reusable SkillPreviewCard component with hover scale, high contrast glassmorphism,
 * dynamic SVG rendering, and smooth click navigation to the main Skills page.
 */
export default function SkillPreviewCard({ skill, index }) {
  const SvgIcon = SkillLogos[skill.name];

  return (
    <motion.div
      id={`skill-preview-${skill.name.toLowerCase().replace(/\s+/g, '-')}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{
        y: -6,
        scale: 1.02,
        transition: { duration: 0.3, ease: 'easeOut' }
      }}
      className="group relative h-full rounded-2xl border border-slate-800/80 bg-slate-900/35 dark:bg-slate-950/35 backdrop-blur-md p-6 flex flex-col justify-between hover:border-sky-500/40 hover:shadow-[0_12px_30px_-10px_rgba(56,189,248,0.22)] transition-all duration-500 select-none"
    >
      <Link to="/skills" className="absolute inset-0 z-10" aria-label={`View details about ${skill.name} on skills page`} />

      {/* Decorative Blur Background Glow */}
      <div className="absolute -bottom-2 -left-2 w-14 h-14 rounded-full bg-sky-500 opacity-0 group-hover:opacity-[0.08] blur-xl transition-all duration-700 pointer-events-none" />

      {/* Card Content */}
      <div className="space-y-5">
        
        {/* Top Header Row with Logo and Category / Level */}
        <div className="flex items-start justify-between">
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 group-hover:border-sky-500/30 group-hover:shadow-[0_0_15px_rgba(56,189,248,0.15)] text-sky-400/90 group-hover:text-sky-400 transition-all duration-500">
            {SvgIcon ? (
              <SvgIcon className="w-6 h-6 transform group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500" />
            ) : (
              <div className="w-6 h-6 font-bold font-mono text-center flex items-center justify-center text-[10px]">
                {skill.name.substring(0, 2).toUpperCase()}
              </div>
            )}
          </div>

          {/* Action icon & level badge */}
          <div className="flex items-center gap-2">
            <span className="text-[10px] sm:text-[11px] font-mono px-2.5 py-1 rounded-full bg-slate-950/50 border border-slate-800 text-slate-400 group-hover:text-sky-400 group-hover:border-sky-500/20 transition-all duration-500">
              {skill.level}
            </span>
            <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
          </div>
        </div>

        {/* Name and description */}
        <div className="space-y-1.5">
          <h3 className="text-lg font-sans font-bold text-slate-100 group-hover:text-white transition-colors duration-300 flex items-center gap-2">
            {skill.name}
          </h3>
          <p className="text-[11px] font-mono tracking-widest text-sky-500/70 uppercase">
            // {skill.category || 'Tech Stack'}
          </p>
          <p className="text-xs font-mono text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors duration-300 pt-1">
            {skill.description}
          </p>
        </div>

      </div>

      {/* Bottom info section */}
      <div className="mt-4 border-t border-slate-800/60 pt-3 flex items-center justify-between">
        <span className="text-[10px] font-mono text-slate-500">
          PROJECTS: {skill.projectsCount || 0}
        </span>
        <span className="text-[9px] font-mono text-slate-400 opacity-0 group-hover:opacity-100 group-hover:text-sky-400 transition-all duration-300 uppercase tracking-widest">
          EXPLORE &rarr;
        </span>
      </div>

    </motion.div>
  );
}
