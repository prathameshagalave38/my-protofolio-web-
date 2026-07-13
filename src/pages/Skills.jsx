import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../context/LanguageContext';
import { skillsData } from '../data/skills';

export default function Skills() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen py-20 px-4 md:px-8">
      <Helmet>
        <title>{t('nav.skills')} | Prathamesh Agalave</title>
        <meta name="description" content="Technical skills profile of Prathamesh Agalave, specializing in Python, React, and FastAPI." />
      </Helmet>

      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-slate-100">
            {t('skills.title')}
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            Categorized technical stack and expertise levels.
          </p>
        </div>

        {/* Dynamic skills layout template */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {Object.entries(skillsData).map(([category, list]) => {
            if (category === 'currentlyLearning') return null;
            return (
              <div key={category} className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 backdrop-blur-md space-y-4">
                <h3 className="text-lg font-semibold text-sky-400 capitalize">{category.replace(/([A-Z])/g, ' $1')}</h3>
                <div className="flex flex-wrap gap-2">
                  {list.map((item, index) => (
                    <span key={index} className="px-3 py-1 text-xs rounded-full bg-slate-800 text-slate-300 border border-slate-700 hover:border-sky-500 hover:text-sky-400 transition-all cursor-default">
                      {item.name} • <span className="text-slate-500">{item.level}</span>
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
