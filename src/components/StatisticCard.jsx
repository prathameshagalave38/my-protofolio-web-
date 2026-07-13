import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import * as Icons from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/**
 * Lightweight, high-performance viewport-triggered count-up component.
 */
function AnimatedCounter({ value, duration = 1.5 }) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (!isInView) return;

    let startTime = null;
    const startValue = 0;
    const endValue = Number(value) || 0;

    const runAnimation = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      // Easing outQuad
      const easeProgress = progress * (2 - progress);
      const current = Math.floor(easeProgress * (endValue - startValue) + startValue);
      
      setDisplayValue(current);

      if (progress < 1) {
        requestAnimationFrame(runAnimation);
      }
    };

    requestAnimationFrame(runAnimation);
  }, [isInView, value, duration]);

  return <span ref={ref}>{displayValue}</span>;
}

/**
 * Reusable StatisticCard component with glassmorphism, gradient borders, 
 * viewport animation, and high-fidelity interaction design.
 */
export default function StatisticCard({ stat, index }) {
  const { t } = useLanguage();
  const IconComponent = Icons[stat.iconName] || Icons.HelpCircle;

  return (
    <motion.div
      id={`stat-card-${stat.id}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ 
        y: -6, 
        scale: 1.02,
        transition: { duration: 0.3, ease: 'easeOut' }
      }}
      className="relative flex flex-col justify-between h-full p-6 sm:p-7 rounded-2xl bg-slate-900/35 dark:bg-slate-950/35 backdrop-blur-md border border-slate-800/80 hover:border-sky-500/45 hover:shadow-[0_12px_30px_-10px_rgba(56,189,248,0.22)] transition-all duration-500 group select-none"
    >
      {/* Premium Outer Gradient Border Hover Glow */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-sky-500/0 via-sky-500/0 to-indigo-500/0 group-hover:from-sky-500/10 group-hover:via-transparent group-hover:to-indigo-500/15 pointer-events-none transition-all duration-700" />

      {/* Decorative Blur Dot Behind Card */}
      <div className="absolute -top-3 -right-3 w-12 h-12 rounded-full bg-gradient-to-tr from-sky-400 to-indigo-500 opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-700 pointer-events-none" />

      <div className="space-y-4">
        {/* Top Icon Block */}
        <div className="inline-flex p-3 rounded-xl bg-slate-950/50 border border-slate-800/80 group-hover:border-sky-500/30 text-slate-400 group-hover:text-sky-400 group-hover:shadow-[0_0_15px_rgba(56,189,248,0.15)] transition-all duration-500">
          <IconComponent size={22} className="transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500" />
        </div>

        {/* Value + Animated Counter Block */}
        <div className="space-y-1">
          <h3 className="text-3xl sm:text-4xl font-mono font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-sky-100 to-sky-300 leading-none">
            <AnimatedCounter value={stat.value} />
            <span className="text-sky-400">{stat.suffix}</span>
          </h3>
          <p className="text-[13px] sm:text-sm font-mono font-semibold tracking-wide text-slate-300 group-hover:text-sky-300 transition-colors duration-300">
            {t(stat.labelKey)}
          </p>
        </div>
      </div>

      {/* Description Block */}
      {stat.descKey && (
        <p className="mt-4 text-xs font-mono text-slate-500 leading-relaxed border-t border-slate-800/60 pt-3 group-hover:border-slate-800/85 transition-colors duration-500">
          {t(stat.descKey)}
        </p>
      )}
    </motion.div>
  );
}
