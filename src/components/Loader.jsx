import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function Loader({ onFinish }) {
  const { t } = useLanguage();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((old) => {
        if (old >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            if (onFinish) onFinish();
          }, 400); // Small pause for smooth completion
          return 100;
        }
        return old + 4; // Increments to finish within ~1-2 seconds
      });
    }, 50);

    return () => clearInterval(interval);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 px-4">
      <div className="max-w-sm w-full space-y-6 text-center">
        
        {/* Animated logo badge */}
        <div className="relative w-16 h-16 mx-auto flex items-center justify-center bg-slate-900 border border-slate-800 rounded-2xl shadow-xl animate-bounce">
          <span className="w-4 h-4 bg-sky-500 rounded-full animate-ping absolute" />
          <span className="text-xl font-bold text-sky-400">P</span>
        </div>

        {/* Loading text */}
        <div className="space-y-2">
          <p className="text-sm font-mono text-slate-400">
            {t('global.loading')}
          </p>
          <div className="text-xs text-sky-500 font-mono tracking-widest uppercase">
            {progress}%
          </div>
        </div>

        {/* Progress bar container */}
        <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden border border-slate-850">
          <div 
            className="h-full bg-gradient-to-r from-sky-500 to-blue-600 transition-all duration-300 ease-out" 
            style={{ width: `${progress}%` }}
          />
        </div>

      </div>
    </div>
  );
}
