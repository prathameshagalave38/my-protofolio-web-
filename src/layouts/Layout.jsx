import { Toaster } from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Cursor from '../components/Cursor';
import ParticleBackground from '../components/ParticleBackground';
import GradientBackground from '../components/GradientBackground';
import ScrollToTop from '../components/ScrollToTop';
import Breadcrumbs from '../components/Breadcrumbs';
import ScrollProgress from '../components/ScrollProgress';
import BackToTop from '../components/BackToTop';
import Chatbot from '../components/Chatbot';

export default function Layout({ children }) {
  return (
    <div className="relative min-h-screen flex flex-col bg-transparent text-slate-800 dark:text-slate-100 transition-colors duration-300">
      {/* Scroll Progress Indicator */}
      <ScrollProgress />

      {/* Scroll Management */}
      <ScrollToTop />

      {/* Dynamic Background elements */}
      <GradientBackground />
      <ParticleBackground />

      {/* Custom Cursor Followers (desktop only) */}
      <Cursor />

      {/* Global Toast notifications */}
      <Toaster 
        position="bottom-right"
        toastOptions={{
          className: 'bg-slate-900 border border-slate-800 text-slate-100 font-mono text-xs rounded-xl shadow-2xl backdrop-blur-md',
          duration: 4000,
        }}
      />

      {/* Navigation Layer */}
      <Navbar />

      {/* Content Layer (margin padding offset to avoid fixed navbar overlapping) */}
      <main className="flex-grow pt-24 pb-8 flex flex-col relative z-10 w-full max-w-7xl mx-auto">
        {/* Dynamic Breadcrumbs (Hidden automatically on home page) */}
        <Breadcrumbs />
        
        {children}
      </main>

      {/* Floating AI Chatbot Widget */}
      <Chatbot />

      {/* Back To Top Button */}
      <BackToTop />

      {/* Footer Layer */}
      <Footer />
    </div>
  );
}


