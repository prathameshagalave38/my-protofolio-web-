import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../context/LanguageContext';

export default function Resume() {
  const { t } = useLanguage();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen py-20 px-4 md:px-8">
      <Helmet>
        <title>{t('nav.resume')} | Prathamesh Agalave</title>
        <meta name="description" content="View or download Prathamesh Agalave's professional software engineering resume." />
      </Helmet>

      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <h1 className="text-3xl font-sans font-bold text-slate-100">Curriculum Vitae</h1>
            <p className="text-slate-400 text-sm mt-1">Prathamesh Agalave — Computer Engineer & Full Stack Developer</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={handlePrint}
              className="px-4 py-2 text-xs bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 font-medium rounded-lg transition-all"
            >
              Print Resume
            </button>
            <a 
              href="/resume/resume.pdf" 
              download 
              className="px-4 py-2 text-xs bg-sky-500 hover:bg-sky-400 text-slate-900 font-semibold rounded-lg transition-all"
            >
              Download PDF
            </a>
          </div>
        </div>

        {/* Paper style container for resume info */}
        <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800 backdrop-blur-md space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1 space-y-6">
              <div className="space-y-2">
                <h3 className="text-sm font-mono uppercase tracking-wider text-sky-400">Contact</h3>
                <p className="text-sm text-slate-300">Nanded, Maharashtra, India</p>
                <p className="text-sm text-slate-300">prathameshagalave38@gmail.com</p>
                <p className="text-sm text-sky-400 underline cursor-pointer">github.com/prathameshagalave</p>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-mono uppercase tracking-wider text-sky-400">Core Expertise</h3>
                <div className="flex flex-wrap gap-1">
                  {['Python', 'React', 'FastAPI', 'Node.js', 'Express', 'MongoDB', 'MySQL'].map(skill => (
                    <span key={skill} className="text-xs px-2 py-0.5 bg-slate-950 rounded text-slate-400 border border-slate-850">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="md:col-span-2 space-y-6 border-t md:border-t-0 md:border-l border-slate-800 pt-6 md:pt-0 md:pl-6">
              <div className="space-y-2">
                <h3 className="text-sm font-mono uppercase tracking-wider text-sky-400">Objective</h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Detail-oriented Computer Engineering Diploma student seeking to apply robust full-stack programming, 
                  Python-based automation frameworks, and modern AI model integrations within an agile engineering ecosystem.
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-mono uppercase tracking-wider text-sky-400">Recent Experience</h3>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-200">Python AI/ML Intern</h4>
                  <p className="text-xs text-slate-400">Dream Webies Private Limited • Pune (Remote)</p>
                  <p className="text-xs text-slate-400">Built REST API pipelines with FastAPI, connected Google Gemini system prompt parameters, and automated collection scraping workflows.</p>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-sm font-mono uppercase tracking-wider text-sky-400">Education</h3>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-200">Diploma in Computer Engineering</h4>
                  <p className="text-xs text-slate-400">Gramin Technical and Management Campus, Nanded</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
