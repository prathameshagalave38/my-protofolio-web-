import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 space-y-6">
      <Helmet>
        <title>404 - Page Not Found | Prathamesh Agalave</title>
      </Helmet>

      <span className="text-sky-500 font-mono text-6xl md:text-8xl font-black tracking-widest block animate-pulse">
        404
      </span>
      <div className="space-y-2">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-100">Page Not Found</h1>
        <p className="text-slate-400 max-w-sm mx-auto text-sm md:text-base">
          The page you are looking for has been moved, removed, or never existed in the first place.
        </p>
      </div>

      <div className="pt-4">
        <Link 
          to="/" 
          className="px-6 py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-900 font-semibold rounded-lg transition-colors inline-block text-sm"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
