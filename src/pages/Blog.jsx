import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../context/LanguageContext';
import { blogData, blogCategories } from '../data/blog';

export default function Blog() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredBlogs = selectedCategory === 'All' 
    ? blogData 
    : blogData.filter(b => b.category === selectedCategory);

  return (
    <div className="min-h-screen py-20 px-4 md:px-8">
      <Helmet>
        <title>{t('nav.blog')} | Prathamesh Agalave</title>
        <meta name="description" content="Read articles, software development insights, tutorials, and computer engineering learnings by Prathamesh." />
      </Helmet>

      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-slate-100">
            {t('blog.title')}
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            Thoughts on code, Python script design, and engineering school projects.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2">
          {blogCategories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs rounded-full border transition-all ${
                selectedCategory === cat 
                  ? 'bg-sky-500 text-slate-900 border-sky-400' 
                  : 'bg-slate-900 text-slate-400 border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles list */}
        <div className="space-y-6">
          {filteredBlogs.map(blog => (
            <article key={blog.id} className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 flex flex-col md:flex-row gap-6 hover:border-sky-500/20 transition-all">
              <div className="w-full md:w-48 aspect-video rounded-xl overflow-hidden bg-slate-950 border border-slate-850">
                <img src={blog.thumbnail} alt={blog.title} className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" />
              </div>
              <div className="flex-1 space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                    <span>{blog.date}</span>
                    <span>•</span>
                    <span>{blog.readTime}</span>
                    <span>•</span>
                    <span className="text-sky-400 font-semibold">{blog.category}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-100 hover:text-sky-400 cursor-pointer pt-1 transition-colors">
                    {blog.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed pt-2">{blog.shortDescription}</p>
                </div>
                <div className="pt-2">
                  <span className="text-xs text-sky-400 font-semibold hover:underline cursor-pointer">
                    {t('global.readMore')} →
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
