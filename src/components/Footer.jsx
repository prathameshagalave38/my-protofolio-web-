import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { navigationLinks } from '../data/navigation';
import SocialIcons from './SocialIcons';
import VisitorCounter from './VisitorCounter';

/**
 * Reusable layout Footer component
 * Styled using high-contrast design containing dynamic social handles, dynamic links, and localized labels.
 */
export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  // Divide links logically using centralized navigation configuration
  const quickLinks = navigationLinks.filter(link => 
    ['/about', '/projects', '/skills', '/contact'].includes(link.path)
  );

  const resourcesLinks = navigationLinks.filter(link => 
    ['/github', '/blog', '/resume', '/certificates'].includes(link.path)
  );

  return (
    <footer 
      id="global-footer"
      className="bg-slate-950/90 border-t border-slate-900/80 py-12 md:py-16 relative z-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 pb-10 border-b border-slate-900/80">
          
          {/* Brand Presentation Column */}
          <div className="md:col-span-1 space-y-4">
            <Link 
              to="/" 
              className="text-md font-bold tracking-wider text-slate-100 flex items-center gap-1.5 focus:outline-none focus:text-sky-400"
              aria-label="Navigate to Home Page"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-sky-500 shadow-[0_0_8px_rgba(56,189,248,0.4)]" />
              <span className="font-sans">PRATHAMESH</span>
            </Link>
            <p className="text-xs text-slate-500 font-mono leading-relaxed max-w-sm">
              {t('home.heroDesc') || 'A software engineering showcase focusing on full stack web applications, AI implementation, and highly polished experiences.'}
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-mono font-bold tracking-widest text-sky-400 uppercase">
              {t('nav.projects') || 'Quick Links'}
            </h4>
            <ul className="space-y-2 text-xs font-mono" role="list">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link 
                    to={link.path} 
                    className="text-slate-400 hover:text-sky-400 transition-colors focus:outline-none focus:text-sky-400"
                  >
                    {t(link.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Column */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-mono font-bold tracking-widest text-sky-400 uppercase">
              {t('nav.blog') || 'Resources'}
            </h4>
            <ul className="space-y-2 text-xs font-mono" role="list">
              {resourcesLinks.map((link) => (
                <li key={link.path}>
                  {link.path === '/resume' ? (
                    <a 
                      href="/resume/resume-placeholder.pdf"
                      download="Prathamesh_Agalave_Resume.pdf"
                      className="text-slate-400 hover:text-sky-400 transition-colors focus:outline-none focus:text-sky-400"
                    >
                      {t('nav.resume')} ({t('nav.downloadResume')})
                    </a>
                  ) : (
                    <Link 
                      to={link.path} 
                      className="text-slate-400 hover:text-sky-400 transition-colors focus:outline-none focus:text-sky-400"
                    >
                      {t(link.label)}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links & Tool Stack Column */}
          <div className="space-y-4 md:items-end">
            <h4 className="text-[11px] font-mono font-bold tracking-widest text-sky-400 uppercase">
              {t('nav.contact') || 'Social Channels'}
            </h4>
            <SocialIcons size={16} className="gap-3.5" />
            <div className="pt-2">
              <span className="text-[10px] text-slate-600 font-mono block">
                {t('global.builtWith') || 'Built with React • Vite • Tailwind CSS'}
              </span>
            </div>
          </div>

        </div>

        {/* Footer Bottom Note */}
        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-slate-600 gap-4">
          <div className="space-y-1">
            <div>
              &copy; {currentYear} <span className="text-slate-500 font-medium">Prathamesh Agalave</span>. All rights reserved.
            </div>
            <div className="flex items-center gap-1.5 text-center sm:text-left">
              <span>{t('global.footerText') || 'Designed & Developed by Prathamesh Agalave'}</span>
            </div>
          </div>
          <VisitorCounter />
        </div>

      </div>
    </footer>
  );
}
