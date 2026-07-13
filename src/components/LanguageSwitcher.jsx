import { useLanguage } from '../context/LanguageContext';

export default function LanguageSwitcher() {
  const { language, changeLanguage } = useLanguage();

  return (
    <div className="flex rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-0.5" role="group" aria-label="Language selection">
      <button
        onClick={() => changeLanguage('en')}
        className={`px-2 py-1 text-[10px] font-mono font-bold rounded transition-all cursor-pointer ${
          language === 'en' 
            ? 'bg-sky-500 text-slate-950' 
            : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => changeLanguage('mr')}
        className={`px-2 py-1 text-[10px] font-mono font-bold rounded transition-all cursor-pointer ${
          language === 'mr' 
            ? 'bg-sky-500 text-slate-950' 
            : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
        }`}
      >
        मरा
      </button>
    </div>
  );
}
