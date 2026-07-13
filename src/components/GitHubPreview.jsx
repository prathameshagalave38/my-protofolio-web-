import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  GitBranch, 
  Star, 
  Users, 
  UserPlus, 
  GitCommit, 
  Flame, 
  MapPin, 
  Link as LinkIcon, 
  Github, 
  ExternalLink,
  ChevronRight,
  Code
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { githubProfile } from '../data/github';

export default function GitHubPreview() {
  const { t } = useLanguage();
  const profile = githubProfile;

  // Render a mini-counter for stats animation effect
  const AnimatedNumber = ({ value, labelKey, icon: Icon, colorClass }) => {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        whileHover={{ y: -4 }}
        className="relative overflow-hidden p-4 rounded-xl border border-slate-800/80 bg-slate-950/40 backdrop-blur-sm hover:border-sky-500/30 transition-all duration-300 group flex items-center gap-4 select-none"
      >
        <div className={`p-2.5 rounded-lg ${colorClass} bg-opacity-10 border border-current border-opacity-20`}>
          <Icon size={18} className={colorClass} />
        </div>
        <div className="space-y-0.5">
          <p className="text-sm font-mono text-slate-500 font-bold uppercase tracking-wider">
            {t(labelKey)}
          </p>
          <div className="flex items-baseline gap-1">
            <span className="text-xl sm:text-2xl font-sans font-extrabold text-slate-100 group-hover:text-white transition-colors">
              {value}
            </span>
            <span className="text-sky-500/80 text-xs font-bold font-mono">+</span>
          </div>
        </div>
      </motion.div>
    );
  };

  // Grid level colors matching elegant dark themes
  const getLevelColor = (level) => {
    switch (level) {
      case 1: return 'bg-emerald-500/20';
      case 2: return 'bg-emerald-500/40';
      case 3: return 'bg-emerald-500/70';
      case 4: return 'bg-emerald-500';
      case 0:
      default:
        return 'bg-slate-900 border-slate-950';
    }
  };

  // Month labels for the top of contribution graph
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <section 
      id="github-preview" 
      className="relative py-24 px-4 sm:px-6 lg:px-8 w-full max-w-7xl mx-auto overflow-hidden border-t border-slate-900/60"
    >
      {/* Decorative ambient visual effects */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-sky-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Section Header */}
      <div className="relative text-center max-w-3xl mx-auto mb-16 space-y-3 z-10">
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-xs sm:text-sm font-mono font-bold tracking-widest text-sky-400 uppercase"
        >
          // OPEN SOURCE CONTRIBUTIONS
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-sky-300 pb-1"
        >
          {t('home.github.title')}
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ delay: 0.2 }}
          className="text-xs sm:text-sm text-slate-400 font-mono leading-relaxed max-w-2xl mx-auto"
        >
          {t('home.github.subtitle')}
        </motion.p>
      </div>

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
        {/* LEFT COLUMN: Premium Profile Card (lg: 5 cols) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 rounded-2xl border border-slate-800/80 bg-slate-900/35 backdrop-blur-md p-6 sm:p-8 hover:border-sky-500/30 transition-all duration-500 group relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-sky-500/5 blur-2xl pointer-events-none" />

          {/* Profile Header: Avatar, Name, Handle */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 border-b border-slate-800/50 pb-6">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-sky-400 to-indigo-500 animate-pulse blur-[3px] opacity-40 group-hover:opacity-75 transition-opacity duration-500" />
              <img
                src={profile.avatarUrl}
                alt={profile.name}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-slate-950 object-cover relative z-10"
              />
              <div className="absolute bottom-0 right-0 bg-slate-950 border border-slate-800 p-1.5 rounded-full z-20 shadow-md">
                <Github size={12} className="text-sky-400" />
              </div>
            </div>

            <div className="space-y-1 text-center sm:text-left">
              <h3 className="text-lg sm:text-xl font-sans font-extrabold text-slate-100 group-hover:text-white transition-colors">
                {profile.name}
              </h3>
              <a
                href={`https://github.com/${profile.username}`}
                target="_blank"
                rel="noreferrer"
                className="text-xs sm:text-sm font-mono text-sky-400 hover:underline inline-flex items-center gap-1"
              >
                @{profile.username}
                <ExternalLink size={11} />
              </a>
              <div className="pt-2 flex items-center justify-center sm:justify-start gap-4 text-xs font-mono text-slate-500">
                <span className="flex items-center gap-1">
                  <strong className="text-slate-300">{profile.followersCount}</strong> followers
                </span>
                <span className="flex items-center gap-1">
                  <strong className="text-slate-300">{profile.followingCount}</strong> following
                </span>
              </div>
            </div>
          </div>

          {/* Bio Description */}
          <div className="py-5">
            <p className="text-xs sm:text-[13px] font-mono text-slate-400 leading-relaxed">
              {profile.bio}
            </p>
          </div>

          {/* Profile Footer Details: Location, Website */}
          <div className="border-t border-slate-800/50 pt-5 space-y-3 text-xs font-mono text-slate-400">
            <div className="flex items-center gap-2.5">
              <MapPin size={14} className="text-slate-600" />
              <span>{profile.location}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <LinkIcon size={14} className="text-slate-600" />
              <a
                href={`https://${profile.website}`}
                target="_blank"
                rel="noreferrer"
                className="hover:text-sky-400 transition-colors inline-flex items-center gap-1"
              >
                {profile.website}
                <ExternalLink size={10} className="opacity-60" />
              </a>
            </div>
          </div>

          {/* Top Languages breakdown preview */}
          <div className="mt-6 pt-5 border-t border-slate-800/40 space-y-3">
            <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-slate-500 font-bold">
              <Code size={12} className="text-sky-500" />
              <span>Primary Tech Profile</span>
            </div>
            
            <div className="space-y-2">
              {profile.topLanguages.slice(0, 3).map((lang) => (
                <div key={lang.name} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>{lang.name}</span>
                    <span className="text-slate-500">{lang.percentage}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${lang.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      style={{ backgroundColor: lang.color }}
                      className="h-full rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* RIGHT COLUMN: Statistics Grid (lg: 7 cols) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch h-full">
          <AnimatedNumber 
            value={profile.repositoriesCount} 
            labelKey="home.github.stats.repos" 
            icon={GitBranch} 
            colorClass="text-sky-400" 
          />
          <AnimatedNumber 
            value={profile.starsCount} 
            labelKey="home.github.stats.stars" 
            icon={Star} 
            colorClass="text-amber-400" 
          />
          <AnimatedNumber 
            value={profile.followersCount} 
            labelKey="home.github.stats.followers" 
            icon={Users} 
            colorClass="text-indigo-400" 
          />
          <AnimatedNumber 
            value={profile.followingCount} 
            labelKey="home.github.stats.following" 
            icon={UserPlus} 
            colorClass="text-teal-400" 
          />
          <AnimatedNumber 
            value={profile.commitsCount} 
            labelKey="home.github.stats.commits" 
            icon={GitCommit} 
            colorClass="text-emerald-400" 
          />
          <AnimatedNumber 
            value={profile.contributionsCount} 
            labelKey="home.github.stats.contributions" 
            icon={Flame} 
            colorClass="text-rose-400" 
          />
        </div>
      </div>

      {/* FULL WIDTH: Beautiful Contribution Graph Placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6 }}
        className="relative rounded-2xl border border-slate-800/80 bg-slate-900/35 backdrop-blur-md p-6 overflow-hidden z-10"
      >
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800/50 pb-4 mb-6">
          <div className="space-y-1">
            <h4 className="text-sm font-sans font-extrabold text-slate-100 flex items-center gap-2">
              <Flame size={15} className="text-emerald-400 animate-pulse" />
              Annual Contribution Graph
            </h4>
            <p className="text-xs font-mono text-slate-500">
              {profile.contributionsCount} contributions in the last year
            </p>
          </div>

          <div className="flex items-center gap-3 text-[10px] font-mono text-slate-500 uppercase tracking-widest border border-slate-800 bg-slate-950/40 px-3 py-1.5 rounded-lg">
            <span>READY FOR LIVE API INTERACTION</span>
          </div>
        </div>

        {/* Scalable, horizontal scrollable scroll container for graph */}
        <div className="overflow-x-auto pb-2 scrollbar-thin scrollbar-track-slate-900 scrollbar-thumb-slate-800 select-none">
          <div className="min-w-[720px] flex flex-col space-y-1.5">
            {/* Months row */}
            <div className="flex pl-8 text-[9px] font-mono text-slate-500 mb-1">
              {months.map((m, idx) => (
                <div key={idx} className="flex-1 text-left">
                  {m}
                </div>
              ))}
            </div>

            {/* Grid structure (7 rows of days) */}
            <div className="flex">
              {/* Day names column */}
              <div className="w-8 flex flex-col justify-between text-[9px] font-mono text-slate-600 pr-2 select-none">
                <span>Mon</span>
                <span>Wed</span>
                <span>Fri</span>
              </div>

              {/* 53 Columns representing Weeks */}
              <div className="flex-1 grid grid-flow-col auto-cols-max gap-1">
                {profile.activityWeeks.map((week, wIdx) => (
                  <div key={wIdx} className="grid grid-rows-7 gap-1">
                    {week.map((day, dIdx) => (
                      <div
                        key={dIdx}
                        className={`w-2.5 h-2.5 rounded-sm transition-all duration-300 hover:scale-[1.3] hover:ring-1 hover:ring-emerald-400 cursor-pointer ${getLevelColor(day.level)}`}
                        title={`${day.count} contributions`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Legend container */}
        <div className="mt-5 flex items-center justify-between text-[10px] font-mono text-slate-500 pt-3 border-t border-slate-800/40">
          <span>Learn more about how contribution graphs are tracked</span>
          <div className="flex items-center gap-1.5">
            <span>Less</span>
            <div className="w-2.5 h-2.5 rounded-sm bg-slate-900 border border-slate-950" />
            <div className="w-2.5 h-2.5 rounded-sm bg-emerald-500/20" />
            <div className="w-2.5 h-2.5 rounded-sm bg-emerald-500/40" />
            <div className="w-2.5 h-2.5 rounded-sm bg-emerald-500/70" />
            <div className="w-2.5 h-2.5 rounded-sm bg-emerald-500" />
            <span>More</span>
          </div>
        </div>
      </motion.div>

      {/* GitHub Section CTA button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="flex justify-center mt-14 z-20 relative"
      >
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link
            to="/github"
            className="flex items-center gap-2.5 px-8 py-4 rounded-xl border border-slate-800 bg-slate-900/50 hover:bg-slate-900/90 hover:border-sky-500/45 text-slate-200 hover:text-sky-400 font-mono text-[11px] sm:text-xs font-bold tracking-widest uppercase transition-all duration-300 shadow-lg shadow-sky-500/5 hover:shadow-sky-500/15 cursor-pointer focus:outline-none"
            aria-label="View complete GitHub insight data"
          >
            <Github size={14} />
            <span>{t('home.github.viewAll')}</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
