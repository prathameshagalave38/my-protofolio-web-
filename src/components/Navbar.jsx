import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { navigationLinks } from '../data/navigation';
import { useLanguage } from '../context/LanguageContext';
import ThemeToggle from './ThemeToggle';
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar() {
  const { t } = useLanguage();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef(null);

  // Detect scroll to apply backdrop effects dynamically
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    if (mobileOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  // Click outside to close drawer
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target)) {
        // Only trigger close if the click was not on the toggle button
        const isToggleButton = event.target.closest('[aria-label="Toggle mobile menu"]');
        if (!isToggleButton) {
          setMobileOpen(false);
        }
      }
    };

    if (mobileOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [mobileOpen]);

  return (
    <nav 
      id="global-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-900/80 shadow-lg py-3' 
          : 'bg-transparent border-b border-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-12 items-center">
          
          {/* Logo - clickable text with animated glowing dot */}
          <Link 
            to="/" 
            id="navbar-logo"
            className="group text-md sm:text-lg font-bold tracking-wider text-slate-800 dark:text-slate-100 flex items-center gap-1.5 focus:outline-none focus:ring-1 focus:ring-sky-500 rounded-md px-1 transition-colors"
            aria-label="Navigate to Home Page"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-sky-500 group-hover:bg-sky-400 group-hover:scale-115 transition-all duration-300 shadow-[0_0_10px_rgba(56,189,248,0.5)]" />
            <span className="font-sans group-hover:text-sky-400 transition-colors duration-300">
              PRATHAMESH AGALAVE
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            <div className="flex gap-1 relative">
              {navigationLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative px-3 py-2 text-[11px] font-mono font-medium tracking-wider uppercase transition-all duration-200 focus:outline-none focus:text-sky-500 dark:focus:text-sky-400 hover:-translate-y-0.5 ${
                      isActive ? 'text-sky-500 dark:text-sky-400' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                    }`}
                  >
                    <span>{t(link.label)}</span>
                    
                    {/* Animated underline indicator */}
                    {isActive && (
                      <motion.span
                        layoutId="activeUnderline"
                        className="absolute bottom-0 left-2.5 right-2.5 h-0.5 bg-sky-500 rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Actions Panel */}
            <div className="flex items-center gap-4 pl-4 border-l border-slate-200 dark:border-slate-900">
              <ThemeToggle />
              <LanguageSwitcher />
              
              {/* Premium Download Resume Button */}
              <a
                href="/resume/resume-placeholder.pdf"
                download="Prathamesh_Agalave_Resume.pdf"
                className="flex items-center gap-1.5 px-3 py-1.5 bg-sky-500 text-slate-950 hover:bg-sky-400 font-mono text-[11px] font-bold tracking-wider uppercase rounded-lg transition-all duration-200 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2 focus:ring-offset-slate-950 cursor-pointer shadow-lg shadow-sky-500/10"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{t('global.downloadResume')}</span>
              </a>
            </div>
          </div>

          {/* Mobile Actions Container */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <LanguageSwitcher />
            
            {/* Hamburger Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-900/50 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
              aria-expanded={mobileOpen}
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer menu (with glassmorphism slide transition) */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-40 lg:hidden"
            />

            {/* Slide-in drawer container */}
            <motion.div
              ref={drawerRef}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', ease: 'easeInOut', duration: 0.3 }}
              className="fixed top-0 right-0 h-full w-full max-w-xs sm:max-w-sm bg-white dark:bg-slate-950/95 backdrop-blur-md border-l border-slate-200 dark:border-slate-900/80 shadow-2xl z-50 lg:hidden flex flex-col justify-between"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-slate-200 dark:border-slate-900/80 flex items-center justify-between">
                <span className="text-sm font-bold tracking-widest text-slate-800 dark:text-slate-100 flex items-center gap-1.5 font-mono">
                  <span className="w-2 h-2 rounded-full bg-sky-500" />
                  NAVIGATION
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-1.5 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-900/50 rounded-lg focus:outline-none focus:ring-1 focus:ring-sky-500 cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer Links */}
              <div className="flex-grow overflow-y-auto px-4 py-4 space-y-1">
                {navigationLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between px-4 py-3 rounded-lg text-xs font-mono font-medium uppercase tracking-wider transition-all duration-150 ${
                        isActive 
                          ? 'bg-sky-500/10 text-sky-500 dark:text-sky-400 border-l-2 border-sky-500' 
                          : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/50 hover:text-slate-900 dark:hover:text-slate-100'
                      }`}
                    >
                      <span>{t(link.label)}</span>
                      {isActive && <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />}
                    </Link>
                  );
                })}
              </div>

              {/* Drawer Footer Actions */}
              <div className="p-6 border-t border-slate-200 dark:border-slate-900/80 space-y-4">
                <a
                  href="/resume/resume-placeholder.pdf"
                  download="Prathamesh_Agalave_Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono text-xs font-bold uppercase rounded-lg transition-all duration-200 cursor-pointer shadow-lg shadow-sky-500/10"
                >
                  <Download className="w-4 h-4" />
                  <span>{t('global.downloadResume')}</span>
                </a>
                
                <p className="text-[10px] text-center text-slate-500 dark:text-slate-600 font-mono uppercase tracking-wider">
                  © {new Date().getFullYear()} PRATHAMESH AGALAVE
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
