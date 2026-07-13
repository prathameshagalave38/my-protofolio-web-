import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../context/LanguageContext';
import { experienceData } from '../data/experience';

export default function Experience() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen py-20 px-4 md:px-8">
      <Helmet>
        <title>{t('nav.experience')} | Prathamesh Agalave</title>
        <meta name="description" content="Professional software engineering experience and internships of Prathamesh Agalave." />
      </Helmet>

      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-slate-100">
            {t('experience.title')}
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            My professional development path through structured roles and internship initiatives.
          </p>
        </div>

        {/* Timeline representation */}
        <div className="space-y-8 relative before:absolute before:inset-0 before:right-auto before:left-4 before:w-0.5 before:bg-slate-800">
          {experienceData.map(exp => (
            <div key={exp.id} className="relative pl-12 space-y-4 group">
              {/* Point Indicator */}
              <div className="absolute left-1.5 top-1.5 w-5 h-5 rounded-full bg-slate-950 border-2 border-sky-500 group-hover:scale-125 transition-transform" />

              <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 backdrop-blur-md space-y-4">
                <div className="flex flex-wrap justify-between items-start gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-slate-100">{exp.role}</h3>
                    <p className="text-sky-400 font-medium">{exp.company}</p>
                  </div>
                  <span className="text-xs font-mono px-3 py-1 bg-slate-950 rounded border border-slate-800 text-slate-400">
                    {exp.duration}
                  </span>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">
                  {exp.description}
                </p>

                <div className="space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500">Key Responsibilities</h4>
                  <ul className="list-disc pl-5 text-sm text-slate-400 space-y-1">
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i}>{resp}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {exp.technologies.map(tech => (
                    <span key={tech} className="text-[10px] font-mono bg-slate-950 px-2 py-0.5 rounded text-slate-400 border border-slate-800">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
