import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../context/LanguageContext';

export default function GitHub() {
  const { t } = useLanguage();

  // Mock data setup for easy API replacement
  const githubProfile = {
    avatarUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=150&auto=format&fit=crop&q=60', // Placeholder
    username: 'prathameshagalave',
    bio: 'Computer Engineering Diploma Student | Full Stack Web Developer & Python AI Enthusiast',
    followers: '0+',
    following: '0+',
    repositoriesCount: '15+',
    location: 'Nanded, Maharashtra, India',
    pinnedRepos: [
      { name: 'python-ai-chatbot', description: 'Intelligent context-driven chatbot integrating FastAPI and Gemini LLM tools.', language: 'Python', stars: 5, forks: 2 },
      { name: 'shopsphere-e-commerce', description: 'Fully secure RESTful API constructed with robust Node.js and JWT session validation.', language: 'JavaScript', stars: 8, forks: 4 },
      { name: 'developer-portfolio', description: 'Sleek premium website made in React, Tailwind, and local localization engines.', language: 'JavaScript', stars: 4, forks: 1 }
    ]
  };

  return (
    <div className="min-h-screen py-20 px-4 md:px-8">
      <Helmet>
        <title>{t('nav.github')} | Prathamesh Agalave</title>
        <meta name="description" content="GitHub developer activity analytics, repository lists, and contribution graphs." />
      </Helmet>

      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-slate-100">
            {t('github.title')}
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            Direct sync with open source activity and project repositories.
          </p>
        </div>

        {/* Profile Card Info */}
        <div className="p-8 rounded-2xl bg-slate-900/40 border border-slate-800 backdrop-blur-md flex flex-col md:flex-row items-center gap-6">
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-sky-500">
            <img src={githubProfile.avatarUrl} alt="GitHub avatar" className="w-full h-full object-cover" />
          </div>
          <div className="text-center md:text-left space-y-2 flex-1">
            <h2 className="text-2xl font-bold text-slate-100">@{githubProfile.username}</h2>
            <p className="text-slate-300 text-sm">{githubProfile.bio}</p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-xs text-slate-500 font-mono">
              <div>📍 {githubProfile.location}</div>
              <div>👥 {githubProfile.followers} Followers • {githubProfile.following} Following</div>
              <div>📁 {githubProfile.repositoriesCount} Repositories</div>
            </div>
          </div>
        </div>

        {/* Pinned Repos Grid */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-slate-100">Pinned Repositories</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {githubProfile.pinnedRepos.map(repo => (
              <div key={repo.name} className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800 flex flex-col justify-between hover:border-sky-500/30 transition-all">
                <div className="space-y-3">
                  <h4 className="text-base font-bold text-sky-400 font-mono hover:underline cursor-pointer">
                    {repo.name}
                  </h4>
                  <p className="text-sm text-slate-400 leading-relaxed">{repo.description}</p>
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-500 font-mono pt-4 mt-4 border-t border-slate-850">
                  <span className="flex items-center gap-1">
                    <span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block" /> {repo.language}
                  </span>
                  <span>⭐ {repo.stars}</span>
                  <span>🍴 {repo.forks}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
