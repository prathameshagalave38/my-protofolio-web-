import { lazy, Suspense, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import Layout from './layouts/Layout';
import Loader from './components/Loader';
import PageTransition from './components/PageTransition';

// Lazy loading all page components for high-performance chunking
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Skills = lazy(() => import('./pages/Skills'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetails = lazy(() => import('./pages/ProjectDetails'));
const Experience = lazy(() => import('./pages/Experience'));
const Education = lazy(() => import('./pages/Education'));
const Certificates = lazy(() => import('./pages/Certificates'));
const Resume = lazy(() => import('./pages/Resume'));
const GitHub = lazy(() => import('./pages/GitHub'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogDetails = lazy(() => import('./pages/BlogDetails'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

// Simple inline micro-loader for lazy-loading chunks
function ChunkLoader() {
  return (
    <div className="flex-grow flex items-center justify-center min-h-[50vh]">
      <div className="w-6 h-6 border-2 border-slate-800 border-t-sky-500 rounded-full animate-spin" />
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  if (loading) {
    return (
      <LanguageProvider>
        <Loader onFinish={() => setLoading(false)} />
      </LanguageProvider>
    );
  }

  return (
    <HelmetProvider>
      <ThemeProvider>
        <LanguageProvider>
          <Router>
            <Layout>
              <Suspense fallback={<ChunkLoader />}>
                <Routes>
                  <Route path="/" element={<PageTransition><Home /></PageTransition>} />
                  <Route path="/about" element={<PageTransition><About /></PageTransition>} />
                  <Route path="/skills" element={<PageTransition><Skills /></PageTransition>} />
                  <Route path="/projects" element={<PageTransition><Projects /></PageTransition>} />
                  <Route path="/projects/:slug" element={<PageTransition><ProjectDetails /></PageTransition>} />
                  <Route path="/experience" element={<PageTransition><Experience /></PageTransition>} />
                  <Route path="/education" element={<PageTransition><Education /></PageTransition>} />
                  <Route path="/certificates" element={<PageTransition><Certificates /></PageTransition>} />
                  <Route path="/resume" element={<PageTransition><Resume /></PageTransition>} />
                  <Route path="/github" element={<PageTransition><GitHub /></PageTransition>} />
                  <Route path="/blog" element={<PageTransition><Blog /></PageTransition>} />
                  <Route path="/blog/:slug" element={<PageTransition><BlogDetails /></PageTransition>} />
                  <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
                  <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
                </Routes>
              </Suspense>
            </Layout>
          </Router>
        </LanguageProvider>
      </ThemeProvider>
    </HelmetProvider>
  );
}
