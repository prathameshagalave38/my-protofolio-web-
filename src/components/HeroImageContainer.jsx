import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import ThreeHeroObject from './ThreeHeroObject';

// Technology configuration with specialized positioning, speeds, icons, and colors
const FLOATING_TECHS = [
  {
    name: 'Python',
    icon: 'Terminal',
    color: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/30 shadow-yellow-500/10',
    top: '10%',
    left: '-5%',
    duration: 5,
    delay: 0,
    parallaxFactor: 1.5,
  },
  {
    name: 'React',
    icon: 'Atom',
    color: 'text-cyan-400 bg-cyan-400/10 border-cyan-400/30 shadow-cyan-500/10 animate-spin-slow',
    top: '5%',
    right: '-8%',
    duration: 6,
    delay: 0.5,
    parallaxFactor: 2,
  },
  {
    name: 'FastAPI',
    icon: 'Zap',
    color: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/30 shadow-emerald-500/10',
    bottom: '15%',
    left: '-10%',
    duration: 5.5,
    delay: 1,
    parallaxFactor: 1.2,
  },
  {
    name: 'MongoDB',
    icon: 'Database',
    color: 'text-green-500 bg-green-500/10 border-green-500/30 shadow-green-500/10',
    bottom: '8%',
    right: '-5%',
    duration: 7,
    delay: 1.5,
    parallaxFactor: 1.8,
  },
  {
    name: 'JavaScript',
    icon: 'Code2',
    color: 'text-yellow-500 bg-yellow-500/10 border-yellow-500/30 shadow-yellow-500/10',
    top: '-15%',
    left: '30%',
    duration: 4.8,
    delay: 0.2,
    parallaxFactor: 2.2,
  },
  {
    name: 'Git',
    icon: 'GitBranch',
    color: 'text-red-400 bg-red-400/10 border-red-400/30 shadow-red-500/10',
    bottom: '-12%',
    left: '35%',
    duration: 6.2,
    delay: 0.8,
    parallaxFactor: 1.4,
  },
  {
    name: 'Vercel',
    icon: 'Triangle',
    color: 'text-slate-100 bg-slate-100/10 border-slate-100/30 shadow-slate-100/10 rotate-180',
    top: '45%',
    right: '-16%',
    duration: 5.8,
    delay: 1.2,
    parallaxFactor: 1.6,
  },
  {
    name: 'Google Gemini',
    icon: 'Sparkles',
    color: 'text-indigo-400 bg-indigo-400/15 border-indigo-400/40 shadow-indigo-500/20',
    top: '40%',
    left: '-18%',
    duration: 6.5,
    delay: 0.4,
    parallaxFactor: 2.4,
  },
];

export default function HeroImageContainer({ mousePosition }) {
  // Developer photo placeholder URL
  const devPhotoUrl = 'https://picsum.photos/seed/prathamesh/600/600';

  return (
    <div 
      id="hero-image-container-wrapper"
      className="relative w-full max-w-[320px] sm:max-w-[420px] aspect-square flex items-center justify-center mx-auto"
    >
      {/* 1. Subtle Three.js 3D Constellation Object directly behind the image */}
      <ThreeHeroObject />

      {/* 2. Layered Premium Background Glows */}
      <div className="absolute inset-0 bg-gradient-to-tr from-sky-500/10 to-indigo-500/10 rounded-full blur-2xl animate-pulse -z-10" />
      <div className="absolute w-[110%] h-[110%] bg-sky-500/5 rounded-full blur-3xl -z-10" />

      {/* 3. Main Glassmorphic Photo Container */}
      <motion.div
        id="hero-main-card"
        style={{
          x: mousePosition.x * 20,
          y: mousePosition.y * 20,
          rotateX: mousePosition.y * -15,
          rotateY: mousePosition.x * 15,
          transformStyle: 'preserve-3d',
        }}
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full h-full p-4 rounded-3xl bg-slate-900/40 dark:bg-slate-950/40 backdrop-blur-md border border-slate-800/80 shadow-2xl flex items-center justify-center overflow-visible group"
      >
        {/* Inner Glowing Gradient Ring */}
        <div className="absolute inset-2 rounded-2xl bg-gradient-to-tr from-sky-500/20 via-transparent to-indigo-500/20 pointer-events-none z-10 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Actual Image Container */}
        <div className="relative w-full h-full rounded-2xl overflow-hidden border border-slate-700/50 shadow-inner">
          <img
            src={devPhotoUrl}
            alt="Prathamesh Agalave Portfolio Hero Developer Portrait"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          
          {/* Subtle Overlay Shadow Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-80" />
          
          {/* Holographic Quick Tag */}
          <div className="absolute bottom-4 left-4 right-4 py-2 px-3 bg-slate-950/80 backdrop-blur-md border border-slate-800/80 rounded-xl flex items-center justify-between z-10 font-mono text-[10px] tracking-wider text-slate-300">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
              <span>ACTIVE LEARNING</span>
            </span>
            <span className="text-sky-400 font-bold">PUNE, IN</span>
          </div>
        </div>

        {/* 4. Softly Animated Floating Technology Icons */}
        {FLOATING_TECHS.map((tech) => {
          const IconComponent = Icons[tech.icon];
          return (
            <motion.div
              key={tech.name}
              style={{
                x: mousePosition.x * tech.parallaxFactor * 12,
                y: mousePosition.y * tech.parallaxFactor * 12,
                top: tech.top,
                bottom: tech.bottom,
                left: tech.left,
                right: tech.right,
              }}
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: tech.duration,
                repeat: Infinity,
                ease: 'easeInOut',
                delay: tech.delay,
              }}
              className={`absolute p-2.5 rounded-2xl border backdrop-blur-md shadow-lg flex items-center justify-center z-20 group/icon hover:scale-115 transition-transform duration-300 cursor-pointer ${tech.color}`}
              title={tech.name}
              aria-label={`Technology node: ${tech.name}`}
            >
              {IconComponent && (
                <IconComponent 
                  size={16} 
                  className="transform group-hover/icon:rotate-12 transition-transform" 
                />
              )}
              {/* Tooltip */}
              <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-950 text-slate-100 text-[9px] font-mono tracking-wider py-1 px-2 rounded border border-slate-800 opacity-0 group-hover/icon:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap">
                {tech.name}
              </span>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
