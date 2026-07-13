import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../context/LanguageContext';
import { projectsData } from '../data/projects';

export default function Projects() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Web Development', 'AI', 'Python', 'Frontend', 'Backend', 'Full Stack'];

  const filteredProjects = selectedCategory === 'All' 
    ? projectsData 
    : projectsData.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen py-20 px-4 md:px-8">
      <Helmet>
        <title>{t('nav.projects')} | Prathamesh Agalave</title>
        <meta name="description" content="View software engineering projects completed by Prathamesh Agalave." />
      </Helmet>

      <div className="max-w-6xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-slate-100">
            {t('projects.title')}
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            A curated showcase of applications leveraging Python, AI reasoning, and full-stack engineering.
          </p>
        </div>

        {/* Categories list */}
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-sm rounded-full transition-all border ${
                selectedCategory === cat 
                  ? 'bg-sky-500 text-slate-900 border-sky-400 font-medium' 
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Simple Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map(proj => (
            <div key={proj.id} className="group p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-sky-500/50 hover:shadow-lg hover:shadow-sky-500/10 transition-all duration-300 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="text-[10px] font-mono tracking-wider uppercase px-2 py-1 rounded bg-slate-800 text-sky-400 border border-slate-700">
                  {proj.category}
                </span>
                <h3 className="text-lg font-semibold text-slate-100 group-hover:text-sky-400 transition-colors">
                  {proj.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {proj.description}
                </p>
                <div className="flex flex-wrap gap-1 pt-2">
                  {proj.technologies.map(tech => (
                    <span key={tech} className="text-[10px] font-mono bg-slate-950 px-2 py-0.5 rounded text-slate-500">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 flex gap-4 border-t border-slate-800 mt-6">
                <a 
                  href={`/projects/${proj.slug}`} 
                  className="text-xs text-sky-400 hover:underline font-medium"
                >
                  Details →
                </a>
                <a 
                  href={proj.githubURL} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-xs text-slate-500 hover:text-slate-300 font-medium"
                >
                  GitHub
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
