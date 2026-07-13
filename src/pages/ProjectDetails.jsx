import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../context/LanguageContext';
import { projectsData } from '../data/projects';

export default function ProjectDetails() {
  const { slug } = useParams();
  const { t } = useLanguage();

  const project = projectsData.find(p => p.slug === slug);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-4 text-center">
        <h1 className="text-2xl font-bold text-slate-100">Project Not Found</h1>
        <p className="text-slate-400">The project you are looking for does not exist.</p>
        <Link to="/projects" className="px-4 py-2 bg-sky-500 text-slate-900 rounded-lg font-medium hover:bg-sky-400 transition-colors">
          Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 px-4 md:px-8">
      <Helmet>
        <title>{project.title} | Projects</title>
        <meta name="description" content={project.description} />
      </Helmet>

      <div className="max-w-4xl mx-auto space-y-12">
        <Link to="/projects" className="text-sm text-sky-400 hover:underline">
          ← Back to Projects
        </Link>

        <div className="space-y-4">
          <span className="text-xs font-mono tracking-wider uppercase px-2 py-1 rounded bg-slate-800 text-sky-400 border border-slate-700">
            {project.category} • {project.projectStatus}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-100">
            {project.title}
          </h1>
          <p className="text-lg text-slate-400 leading-relaxed pt-2">
            {project.longDescription}
          </p>
        </div>

        {/* Gallery Placeholder */}
        <div className="rounded-2xl overflow-hidden border border-slate-800 aspect-video bg-slate-900 relative flex items-center justify-center">
          <img 
            src={project.screenshots[0]} 
            alt={project.title} 
            className="object-cover w-full h-full opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
          <span className="absolute bottom-4 left-4 text-xs font-mono text-slate-400 bg-slate-900/80 px-2 py-1 rounded">
            Interactive Screenshot / Gallery Placeholder
          </span>
        </div>

        {/* Dynamic features layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-4">
            <h3 className="text-lg font-semibold text-sky-400">Core Features</h3>
            <ul className="space-y-3">
              {project.features.map((feat, i) => (
                <li key={i} className="flex gap-2 text-sm text-slate-300">
                  <span className="text-sky-500">•</span>
                  <div>
                    <strong className="text-slate-100">{feat.title}:</strong> {feat.description}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-4">
            <h3 className="text-lg font-semibold text-sky-400">Tech Stack Used</h3>
            <div className="flex flex-wrap gap-2 pt-2">
              {project.technologies.map(tech => (
                <span key={tech} className="px-3 py-1.5 text-xs font-mono rounded bg-slate-950 border border-slate-800 text-slate-400">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Challenges and learnings */}
        <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-4">
          <h3 className="text-lg font-semibold text-sky-400">Challenges & Solutions</h3>
          {project.challenges.map((chal, i) => (
            <div key={i} className="space-y-2 text-sm text-slate-300">
              <p><strong>Problem:</strong> {chal.problem}</p>
              <p><strong>Solution:</strong> {chal.solution}</p>
              <p className="text-slate-500"><em>Learning: {chal.learning}</em></p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
