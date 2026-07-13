import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

/**
 * Reusable dynamic Breadcrumbs component
 * Provides structural navigation, keyboard accessible focus states, and localization.
 * Automatically hidden on the Home page.
 */
export default function Breadcrumbs() {
  const { pathname } = useLocation();
  const { t } = useLanguage();

  // If we are on the Home page, do not render breadcrumbs
  if (pathname === '/') {
    return null;
  }

  // Split paths into active segments
  const pathnames = pathname.split('/').filter((x) => x);

  // Translate specific path segments if possible, fallback to capitalized path name
  const getSegmentLabel = (segment, index) => {
    const translationKey = `nav.${segment.toLowerCase()}`;
    // If we have translations for it, use it
    const translated = t(translationKey);
    if (translated !== translationKey) {
      return translated;
    }
    
    // Check if it's a dynamic slug or ID (like for project details), clean it up
    return segment
      .replace(/[-_]/g, ' ')
      .replace(/\b\w/g, (char) => char.toUpperCase());
  };

  return (
    <nav 
      aria-label="Breadcrumb" 
      id="global-breadcrumb"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 mb-2 flex items-center text-xs font-mono text-slate-500 border-b border-slate-900/40 relative z-10"
    >
      <ol className="flex items-center space-x-2">
        {/* Home Base */}
        <li className="flex items-center">
          <Link 
            to="/" 
            className="flex items-center gap-1 hover:text-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-500 rounded px-1 transition-colors"
            aria-label="Navigate to Home Page"
          >
            <Home className="w-3.5 h-3.5" />
            <span className="hidden sm:inline font-medium">{t('nav.home')}</span>
          </Link>
        </li>

        {pathnames.map((value, index) => {
          const to = `/${pathnames.slice(0, index + 1).join('/')}`;
          const isLast = index === pathnames.length - 1;
          const label = getSegmentLabel(value, index);

          return (
            <li key={to} className="flex items-center space-x-2">
              <ChevronRight className="w-3 h-3 text-slate-600 flex-shrink-0" />
              {isLast ? (
                <span 
                  className="font-medium text-sky-400 select-none px-1" 
                  aria-current="page"
                >
                  {label}
                </span>
              ) : (
                <Link 
                  to={to} 
                  className="hover:text-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-500 rounded px-1 transition-colors"
                >
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
