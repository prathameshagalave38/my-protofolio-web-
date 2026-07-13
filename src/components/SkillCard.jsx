import { motion } from 'motion/react';
import { 
  Terminal, 
  Coffee, 
  Cpu, 
  Code, 
  Code2, 
  Layers, 
  FileCode, 
  Sliders, 
  Wind, 
  Zap, 
  Shuffle, 
  Server, 
  Globe, 
  Database, 
  Flame, 
  Sparkles, 
  BrainCircuit, 
  Compass, 
  Cloud, 
  CloudLightning, 
  AppWindow, 
  GitBranch, 
  Github, 
  PenTool, 
  Send,
  HelpCircle,
  MessageCircle,
  Users,
  BookOpen,
  ArrowUpRight
} from 'lucide-react';

// Dictionary of custom SVG paths for high-fidelity official logos
const customLogos = {
  python: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2c5.522 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2zm1.65 4.545h-3.3c-.902 0-1.637.735-1.637 1.636v1.09h4.937V9.78c0-.603-.49-1.091-1.092-1.091h-2.115V9.78h4.302c.302 0 .546-.244.546-.546V7.596c0-.858-.735-1.506-1.642-1.506zm-3.3 10.91h3.3c.902 0 1.637-.735 1.637-1.636v-1.09H10.35v-.511c0-.603.49-1.091 1.092-1.091h2.115v-1.092H9.255c-.302 0-.546.244-.546.546v1.637c0 .858.735 1.506 1.642 1.506z"/>
    </svg>
  ),
  react: (
    <svg className="w-5 h-5 animate-spin-slow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <ellipse rx="10" ry="4.5" cx="12" cy="12" transform="rotate(0 12 12)" />
      <ellipse rx="10" ry="4.5" cx="12" cy="12" transform="rotate(60 12 12)" />
      <ellipse rx="10" ry="4.5" cx="12" cy="12" transform="rotate(120 12 12)" />
      <circle cx="12" cy="12" r="2" fill="currentColor" />
    </svg>
  ),
  javascript: (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 3h18v18H3V3zm14.53 11.23c-.56-.35-1.15-.6-1.87-.79-.58-.15-1.02-.27-1.3-.4-.27-.12-.4-.3-.4-.56 0-.25.13-.44.4-.58.28-.13.63-.19 1.07-.19.46 0 .85.1 1.17.31.31.21.5.54.55.99h1.75c-.06-.85-.45-1.53-1.18-2.03-.73-.5-1.67-.75-2.82-.75-1.22 0-2.18.29-2.88.88-.7.59-1.05 1.39-1.05 2.4 0 .86.31 1.53.94 2 .63.47 1.53.79 2.7.97.63.1 1.1.2 1.4.32.3.11.45.31.45.59 0 .27-.16.48-.47.63-.31.15-.75.22-1.31.22-.64 0-1.16-.13-1.55-.38-.4-.26-.64-.69-.74-1.29H9.41c.09 1.08.57 1.9 1.45 2.47.88.56 2.05.84 3.53.84 1.34 0 2.42-.31 3.22-.92.8-.61 1.2-1.47 1.2-2.58 0-.91-.31-1.61-.92-2.11z"/>
    </svg>
  )
};

const IconRenderer = ({ name, size = 18, className = '' }) => {
  const normalized = name.toLowerCase();
  if (customLogos[normalized]) {
    return <span className={className}>{customLogos[normalized]}</span>;
  }

  const iconMap = {
    Terminal, Coffee, Cpu, Code, Code2, Layers, FileCode, Sliders, Wind, Zap,
    Shuffle, Server, Globe, Database, Flame, Sparkles, BrainCircuit, Compass,
    Cloud, CloudLightning, AppWindow, GitBranch, Github, PenTool, Send,
    HelpCircle, MessageCircle, Users, BookOpen
  };
  const IconComponent = iconMap[name] || Code;
  return <IconComponent size={size} className={className} />;
};

export default function SkillCard({ skill, categoryLabel, index }) {
  // Map level styles
  const getLevelStyles = (level) => {
    switch (level?.toLowerCase()) {
      case 'expert':
        return {
          bg: 'bg-rose-500/10 border-rose-500/20 text-rose-400',
          indicator: 'bg-rose-500',
          width: 'w-full'
        };
      case 'advanced':
        return {
          bg: 'bg-sky-500/10 border-sky-500/20 text-sky-400',
          indicator: 'bg-sky-500',
          width: 'w-[85%]'
        };
      case 'intermediate':
        return {
          bg: 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400',
          indicator: 'bg-indigo-500',
          width: 'w-[65%]'
        };
      case 'beginner':
      case 'learning':
      default:
        return {
          bg: 'bg-teal-500/10 border-teal-500/20 text-teal-400',
          indicator: 'bg-teal-500',
          width: 'w-[40%]'
        };
    }
  };

  const levelStyles = getLevelStyles(skill.level || 'learning');

  return (
    <motion.div
      id={`skill-card-${skill.name.replace(/\s+/g, '-').toLowerCase()}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -5 }}
      className="p-5 sm:p-6 rounded-2xl border border-slate-800/80 bg-slate-900/35 backdrop-blur-md hover:border-sky-500/35 hover:shadow-[0_15px_30px_-15px_rgba(56,189,248,0.2)] transition-all duration-500 flex flex-col justify-between group relative overflow-hidden select-none"
    >
      {/* Dynamic ambient highlight orb */}
      <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-sky-500/5 blur-xl pointer-events-none group-hover:bg-sky-500/10 transition-colors" />

      <div className="space-y-4">
        {/* Header Block */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-center text-sky-400 group-hover:text-sky-300 group-hover:border-sky-500/20 transition-all duration-300">
              <IconRenderer name={skill.icon} />
            </div>
            <div>
              <h4 className="text-sm sm:text-base font-sans font-extrabold text-slate-100 group-hover:text-white transition-colors">
                {skill.name}
              </h4>
              <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 font-bold">
                {categoryLabel}
              </span>
            </div>
          </div>

          {/* Level Badge */}
          <span className={`text-[9px] font-mono uppercase tracking-widest font-extrabold px-2.5 py-1 rounded-full border ${levelStyles.bg}`}>
            {skill.level}
          </span>
        </div>

        {/* Short Description */}
        <p className="text-xs sm:text-[13px] font-mono text-slate-400 leading-relaxed min-h-[44px]">
          {skill.description}
        </p>
      </div>

      <div className="space-y-3 pt-4 border-t border-slate-800/40 mt-4">
        {/* Visual Level indicator bar */}
        <div className="space-y-1">
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
            <span>Skill Mastery</span>
            <span className="font-bold text-slate-400">{skill.level}</span>
          </div>
          <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden p-[1px] border border-slate-900">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: levelStyles.width.replace('w-[', '').replace(']', '') }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className={`h-full rounded-full ${levelStyles.indicator}`}
            />
          </div>
        </div>

        {/* Project Count Anchor or Status */}
        {skill.projectsCount > 0 ? (
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
              Used in {skill.projectsCount} projects
            </span>
            <span className="text-[9px] uppercase tracking-widest text-slate-600 font-extrabold flex items-center gap-1 group-hover:text-sky-400 transition-colors">
              Verify
              <ArrowUpRight size={10} />
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-1 text-[10px] font-mono text-slate-500">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
            Core Theoretical Mastery
          </div>
        )}
      </div>
    </motion.div>
  );
}
