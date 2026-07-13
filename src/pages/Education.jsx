import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../context/LanguageContext';
import { educationData } from '../data/education';

export default function Education() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen py-20 px-4 md:px-8">
      <Helmet>
        <title>{t('nav.education')} | Prathamesh Agalave</title>
        <meta name="description" content="Academic profile of Prathamesh Agalave, studying Computer Engineering at Gramin Technical and Management Campus." />
      </Helmet>

      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-slate-100">
            {t('education.title')}
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            My educational roadmap and subject streams.
          </p>
        </div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:right-auto before:left-4 before:w-0.5 before:bg-slate-800">
          {educationData.map(edu => (
            <div key={edu.id} className="relative pl-12 space-y-4 group">
              <div className="absolute left-1.5 top-1.5 w-5 h-5 rounded-full bg-slate-950 border-2 border-sky-500" />
              
              <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 backdrop-blur-md space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-100">{edu.degree}</h3>
                  <p className="text-sky-400">{edu.institution}</p>
                  <span className="text-xs font-mono text-slate-500 block pt-1">
                    {edu.location} • {edu.duration}
                  </span>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500">Key Subjects Studied</h4>
                  <div className="flex flex-wrap gap-2">
                    {edu.relevantSubjects.map((sub, i) => (
                      <span key={i} className="text-xs px-2.5 py-1 bg-slate-950 border border-slate-800 text-slate-300 rounded">
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
