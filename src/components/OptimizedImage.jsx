import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Image as ImageIcon, AlertCircle } from 'lucide-react';

export default function OptimizedImage({ 
  src, 
  alt, 
  className = '', 
  aspectRatio = 'aspect-video',
  placeholderText = 'Image Loading...' 
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState(false);

  // Reset states when source URL changes
  useEffect(() => {
    setIsLoaded(false);
    setError(false);
  }, [src]);

  return (
    <div className={`relative overflow-hidden bg-slate-950 border border-slate-900/40 rounded-xl ${aspectRatio} ${className}`}>
      
      {/* 1. Shimmer Skeleton Loading State */}
      <AnimatePresence>
        {!isLoaded && !error && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 text-slate-600"
            aria-hidden="true"
          >
            {/* Soft pulsing linear shimmer gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-slate-900/60 to-transparent -translate-x-full animate-shimmer" 
                 style={{ animation: 'shimmer 1.8s infinite' }} 
            />
            <ImageIcon size={24} className="opacity-30 animate-pulse text-sky-400" />
            <span className="text-[10px] font-mono tracking-wider text-slate-500 mt-2 select-none animate-pulse">
              {placeholderText}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Graceful Error Fallback UI */}
      {error ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 text-slate-600 p-4 text-center select-none">
          <div className="p-2 rounded-full bg-red-950/40 text-red-400 border border-red-500/10 mb-2">
            <AlertCircle size={18} />
          </div>
          <span className="text-[11px] font-sans font-extrabold text-slate-300">
            Image Unresolved
          </span>
          <span className="text-[9px] font-mono text-slate-500 max-w-[180px] mt-1 leading-normal truncate">
            {src ? src.split('/').pop() : 'Null URL'}
          </span>
        </div>
      ) : (
        /* 3. Real Image Source Loading with Event Interceptors */
        <img
          src={src || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=60'}
          alt={alt || 'Image Visual'}
          loading="lazy"
          referrerPolicy="no-referrer"
          onLoad={() => setIsLoaded(true)}
          onError={() => setError(true)}
          className={`w-full h-full object-cover transition-all duration-700 ${
            isLoaded ? 'opacity-65 scale-100' : 'opacity-0 scale-95'
          }`}
        />
      )}

      {/* Custom keyframes injection for robust Tailwind-friendly shimmer background animations */}
      <style>{`
        @keyframes shimmer {
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  );
}
