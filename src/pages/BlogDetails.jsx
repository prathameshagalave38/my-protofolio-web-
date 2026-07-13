import { useState, useEffect, useMemo, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'motion/react';
import Markdown from 'react-markdown';
import { toast, Toaster } from 'react-hot-toast';
import { 
  Calendar, Clock, Copy, Check, ArrowLeft, Share2, Twitter, Linkedin, 
  Facebook, Link2, BookOpen, ChevronLeft, ChevronRight, Sliders, Mail,
  List, AlertCircle, RefreshCw, Layers, Sparkles, User, ArrowUpRight,
  Eye, Image, X, Terminal, ArrowUp
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { blogData, authorProfile } from '../data/blog';
import PageContainer from '../components/PageContainer';
import AnimatedContainer from '../components/AnimatedContainer';
import GradientBackground from '../components/GradientBackground';
import Button from '../components/Button';

// Copyable CodeBlock wrapper component inside custom markdown renderer
const CodeBlock = ({ children, className }) => {
  const [copied, setCopied] = useState(false);
  const match = /language-(\w+)/.exec(className || '');
  const lang = match ? match[1] : 'code';
  const codeText = String(children).replace(/\n$/, '');

  const handleCopy = () => {
    navigator.clipboard.writeText(codeText);
    setCopied(true);
    toast.success('Snippet copied to clipboard!', {
      duration: 2000,
      style: { background: '#020617', color: '#f8fafc', border: '1px solid #1e1b4b' }
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = codeText.split('\n');

  return (
    <div className="relative my-6 rounded-2xl border border-slate-850 bg-slate-950 overflow-hidden group select-text">
      {/* Code Header bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-850 text-[10px] sm:text-xs font-mono text-slate-400 select-none">
        <span className="uppercase tracking-widest text-indigo-400 font-extrabold">{lang}</span>
        <button 
          onClick={handleCopy}
          className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer text-[10px] uppercase font-bold"
          aria-label="Copy code block payload"
        >
          {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>

      {/* Code block pre formatted text with gutters */}
      <div className="p-4 overflow-x-auto font-mono text-[11px] sm:text-xs leading-relaxed text-slate-300 select-text">
        <pre className="grid grid-cols-1 select-text">
          {lines.map((line, idx) => (
            <div key={idx} className="flex select-text hover:bg-slate-900/40 px-1 rounded transition-colors">
              <span className="w-8 select-none text-slate-600 text-right pr-3 font-mono text-[10px] sm:text-xs border-r border-slate-900 mr-3">{idx + 1}</span>
              <span className="flex-1 select-text whitespace-pre overflow-x-auto">{line}</span>
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
};

export default function BlogDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { t } = useLanguage();

  // Find targeted article
  const currentPost = useMemo(() => {
    return blogData.find(post => post.slug === slug);
  }, [slug]);

  // Handle newsletter feedback
  const [emailInput, setEmailInput] = useState('');
  const [isSubmittingNewsletter, setIsSubmittingNewsletter] = useState(false);

  // States for Image Gallery modal zoom popup
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(null);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  // Table of Contents Mobile Accordion toggle state
  const [isTocMobileExpanded, setIsTocMobileExpanded] = useState(false);

  // Active heading tracker for scrollspy integration
  const [activeHeadingId, setActiveHeadingId] = useState('');

  // Floating back to top button visibility state
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Extract structured headings list for TOC sidebar from post
  const tocHeadings = useMemo(() => {
    if (!currentPost) return [];
    if (currentPost.headings) return currentPost.headings;

    // Fallback parser if headings list is absent in data schema
    return [];
  }, [currentPost]);

  // Scrollspy observer effect for Table of Contents heading highlighting
  useEffect(() => {
    if (!currentPost || tocHeadings.length === 0) return;

    const headingElements = tocHeadings.map(h => document.getElementById(h.id)).filter(Boolean);
    
    if (headingElements.length === 0) return;

    const observerOptions = {
      root: null,
      rootMargin: '-100px 0px -60% 0px',
      threshold: 0
    };

    const headingObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveHeadingId(entry.target.id);
        }
      });
    }, observerOptions);

    headingElements.forEach(el => headingObserver.observe(el));

    // Monitor scroll for Scroll Top button
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);

    return () => {
      headingElements.forEach(el => headingObserver.unobserve(el));
      window.removeEventListener('scroll', handleScroll);
    };
  }, [currentPost, tocHeadings]);

  // Clipboard sharing link constructor
  const handleShareArticle = (platform) => {
    const url = window.location.href;
    const title = currentPost?.title || 'Check out this technical article';

    if (platform === 'copy') {
      navigator.clipboard.writeText(url);
      toast.success('Share link copied to clipboard!', {
        duration: 2000,
        style: { background: '#020617', color: '#f8fafc', border: '1px solid #1e1b4b' }
      });
    } else if (platform === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`, '_blank');
    } else if (platform === 'linkedin') {
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank');
    } else if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, '_blank');
    }
  };

  // Newsletter submission feedback handler
  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!emailInput.trim()) return;

    setIsSubmittingNewsletter(true);
    setTimeout(() => {
      toast.success(
        <span className="font-mono text-xs">
          📬 Success: <strong className="text-indigo-400">{emailInput}</strong> is registered. Bulletins will be connected soon!
        </span>,
        { duration: 4000, style: { background: '#020617', color: '#f8fafc', border: '1px solid #1e1b4b' } }
      );
      setEmailInput('');
      setIsSubmittingNewsletter(false);
    }, 1000);
  };

  // related articles calculator
  const relatedPosts = useMemo(() => {
    if (!currentPost) return [];
    return blogData
      .filter(post => post.id !== currentPost.id)
      .filter(post => post.category === currentPost.category || post.tags.some(t => currentPost.tags.includes(t)))
      .slice(0, 3);
  }, [currentPost]);

  // Previous and Next chronologic articles selectors
  const currentIndex = blogData.findIndex(p => p.slug === slug);
  const prevPost = currentIndex > 0 ? blogData[currentIndex - 1] : null;
  const nextPost = currentIndex < blogData.length - 1 ? blogData[currentIndex + 1] : null;

  // Custom components mappings to parse standard markdown into modern Tailwind blocks
  const markdownComponents = useMemo(() => {
    return {
      h2: ({ children }) => {
        const text = String(children);
        // Normalize strings to match custom IDs defined in blog dataset
        const normalizedId = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        return (
          <h2 id={normalizedId} className="text-xl sm:text-2xl font-sans font-black text-slate-100 tracking-tight pt-10 pb-4 flex items-center gap-2 group scroll-mt-24">
            <span className="text-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity font-mono text-sm select-none">#</span>
            {children}
          </h2>
        );
      },
      h3: ({ children }) => {
        const text = String(children);
        const normalizedId = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        return (
          <h3 id={normalizedId} className="text-lg sm:text-xl font-sans font-extrabold text-slate-100 tracking-tight pt-6 pb-2 scroll-mt-24">
            {children}
          </h3>
        );
      },
      p: ({ children }) => (
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans mb-6 font-medium">
          {children}
        </p>
      ),
      ul: ({ children }) => (
        <ul className="list-disc pl-5 mb-6 text-xs sm:text-sm text-slate-300 space-y-2 font-medium">
          {children}
        </ul>
      ),
      ol: ({ children }) => (
        <ol className="list-decimal pl-5 mb-6 text-xs sm:text-sm text-slate-300 space-y-2 font-medium">
          {children}
        </ol>
      ),
      li: ({ children }) => (
        <li className="leading-relaxed">{children}</li>
      ),
      blockquote: ({ children }) => (
        <blockquote className="my-6 border-l-4 border-indigo-500 bg-indigo-950/20 p-4 rounded-r-xl italic text-slate-300 text-xs sm:text-sm font-sans font-medium">
          {children}
        </blockquote>
      ),
      table: ({ children }) => (
        <div className="my-6 overflow-x-auto rounded-xl border border-slate-800 bg-slate-950/20">
          <table className="min-w-full divide-y divide-slate-800 text-xs text-left">
            {children}
          </table>
        </div>
      ),
      thead: ({ children }) => (
        <thead className="bg-slate-900/60 font-mono text-slate-400 uppercase tracking-wider text-[10px] select-none">
          {children}
        </thead>
      ),
      tbody: ({ children }) => (
        <tbody className="divide-y divide-slate-900/50">
          {children}
        </tbody>
      ),
      tr: ({ children }) => (
        <tr className="hover:bg-slate-900/20 transition-colors">{children}</tr>
      ),
      th: ({ children }) => (
        <th className="px-4 py-3 font-semibold">{children}</th>
      ),
      td: ({ children }) => (
        <td className="px-4 py-3 font-medium text-slate-300">{children}</td>
      ),
      code: ({ node, inline, className, children, ...props }) => {
        const match = /language-(\w+)/.exec(className || '');
        if (!className && String(children).indexOf('\n') === -1) {
          return (
            <code className="bg-slate-900 px-1.5 py-0.5 rounded border border-slate-850 text-xs font-mono text-indigo-300 select-all">
              {children}
            </code>
          );
        }
        return (
          <CodeBlock className={className} {...props}>
            {children}
          </CodeBlock>
        );
      }
    };
  }, []);

  // Back to Top trigger action
  const scrollBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Modal gallery navigators
  const handlePrevGalleryImage = (e) => {
    e.stopPropagation();
    if (!currentPost || !currentPost.imageGallery) return;
    setActiveGalleryIndex((prev) => 
      prev === 0 ? currentPost.imageGallery.length - 1 : prev - 1
    );
  };

  const handleNextGalleryImage = (e) => {
    e.stopPropagation();
    if (!currentPost || !currentPost.imageGallery) return;
    setActiveGalleryIndex((prev) => 
      prev === currentPost.imageGallery.length - 1 ? 0 : prev + 1
    );
  };

  // Structured Article JSON-LD SEO Generator
  const jsonLdSchema = useMemo(() => {
    if (!currentPost) return null;
    return {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      "headline": currentPost.title,
      "description": currentPost.shortDescription,
      "image": currentPost.thumbnail,
      "datePublished": currentPost.date,
      "dateModified": currentPost.lastUpdated || currentPost.date,
      "author": {
        "@type": "Person",
        "name": authorProfile.name,
        "url": "https://prathameshagalave.vercel.app"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Prathamesh Agalave Portfolio",
        "logo": {
          "@type": "ImageObject",
          "url": authorProfile.avatarUrl
        }
      },
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": `https://prathameshagalave.vercel.app/blog/${currentPost.slug}`
      }
    };
  }, [currentPost]);

  // NotFound state checker
  if (!currentPost) {
    return (
      <div className="relative min-h-screen text-slate-100 flex items-center justify-center overflow-hidden py-24">
        <GradientBackground />
        <Helmet>
          <title>Article Not Found | Technical Blog</title>
          <meta name="robots" content="noindex, follow" />
        </Helmet>

        <PageContainer id="not-found-blog-container" className="max-w-lg text-center space-y-6 px-4">
          <div className="inline-flex p-5 rounded-full bg-slate-950/60 border border-slate-800 text-rose-500 animate-bounce">
            <AlertCircle size={44} />
          </div>
          <div className="space-y-3">
            <h1 className="text-3xl font-sans font-black text-slate-100 tracking-tight">
              Article Not Found
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 font-mono leading-relaxed max-w-md mx-auto">
              The article slug <code className="text-rose-400 bg-slate-950 px-1 py-0.5 rounded border border-slate-900">"{slug}"</code> is missing. It may have been unindexed or relocated.
            </p>
          </div>
          <div className="border-t border-slate-900 pt-5 space-y-3 select-none">
            <p className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">Suggested Actions</p>
            <div className="flex flex-col gap-2">
              <Link to="/blog">
                <Button variant="primary" size="sm" icon={ArrowLeft} className="w-full text-xs font-mono font-bold">
                  Back to Blog
                </Button>
              </Link>
              <Link to="/projects">
                <Button variant="outline" size="sm" icon={Sliders} className="w-full text-xs font-mono text-slate-300">
                  Explore Systems
                </Button>
              </Link>
            </div>
          </div>
        </PageContainer>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen text-slate-800 dark:text-slate-100 overflow-hidden">
      <GradientBackground />
      <Toaster position="bottom-right" reverseOrder={false} />

      {/* Dynamic SEO Tags */}
      <Helmet>
        <title>{currentPost.title} | Technical Blog</title>
        <meta name="description" content={currentPost.shortDescription} />
        <meta name="keywords" content={currentPost.tags.join(', ')} />
        {/* Open Graph Tags */}
        <meta property="og:title" content={`${currentPost.title} | Prathamesh Agalave`} />
        <meta property="og:description" content={currentPost.shortDescription} />
        <meta property="og:image" content={currentPost.thumbnail} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={window.location.href} />
        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={currentPost.title} />
        <meta name="twitter:description" content={currentPost.shortDescription} />
        <meta name="twitter:image" content={currentPost.thumbnail} />
        {/* JSON-LD Schema Script */}
        {jsonLdSchema && (
          <script type="application/ld+json">
            {JSON.stringify(jsonLdSchema)}
          </script>
        )}
      </Helmet>

      {/* FLOATING ACTION SCROLL TO TOP */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={scrollBackToTop}
            className="fixed bottom-6 right-6 p-3 rounded-full bg-slate-950/80 border border-slate-800 text-indigo-400 hover:text-white hover:border-indigo-500/40 shadow-xl z-50 backdrop-blur-md cursor-pointer transition-all"
            aria-label="Scroll back to top of manuscript"
          >
            <ArrowUp size={16} />
          </motion.button>
        )}
      </AnimatePresence>

      <PageContainer id="blog-details-page" className="py-12 max-w-6xl mx-auto space-y-12">
        
        {/* 1. ARTICLE RETURN LINK */}
        <div className="flex items-center justify-between border-b border-slate-900 pb-5 select-none">
          <Link 
            to="/blog" 
            className="inline-flex items-center gap-2 text-xs font-mono font-black uppercase tracking-widest text-slate-400 hover:text-indigo-400 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Return to Listings</span>
          </Link>
          <span className="text-[10px] font-mono text-slate-600 uppercase tracking-widest hidden sm:inline">
            Manuscript Node ID: {currentPost.id}
          </span>
        </div>

        {/* 2. ARTICLE HERO MODULE */}
        <AnimatedContainer delay={0.1} direction="up" className="space-y-6">
          <div className="space-y-4 text-left">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[9px] font-mono font-black uppercase tracking-wider bg-slate-950/90 text-indigo-400 border border-indigo-500/20 px-2.5 py-0.5 rounded-full shadow-inner">
                {currentPost.category}
              </span>
              <span className="text-[9px] font-mono text-slate-500 uppercase">
                {currentPost.readTime}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-sans font-black tracking-tight text-slate-100 leading-tight">
              {currentPost.title}
            </h1>

            {currentPost.subtitle && (
              <p className="text-sm sm:text-base text-slate-400 font-medium font-sans leading-relaxed max-w-4xl">
                {currentPost.subtitle}
              </p>
            )}
          </div>

          {/* Author profile banner card */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 rounded-2xl border border-slate-850 bg-slate-950/40 backdrop-blur-md">
            <div className="flex items-center gap-3 text-left">
              <div className="w-10 h-10 rounded-xl border border-slate-800 bg-slate-900 overflow-hidden shadow">
                <img 
                  src={currentPost.authorAvatar || authorProfile.avatarUrl} 
                  alt={currentPost.author} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-left">
                <p className="text-xs sm:text-sm font-sans font-black text-slate-200">{currentPost.author}</p>
                <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-500">
                  <Calendar size={10} />
                  <span>Published: {currentPost.date}</span>
                  {currentPost.lastUpdated && currentPost.lastUpdated !== currentPost.date && (
                    <>
                      <span>•</span>
                      <span>Updated: {currentPost.lastUpdated}</span>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Inline Social bookmarks */}
            <div className="flex items-center gap-2 select-none">
              <button 
                onClick={() => handleShareArticle('twitter')}
                className="p-2 rounded-lg bg-slate-950 border border-slate-900 hover:border-indigo-500/25 hover:text-indigo-400 transition-all text-slate-400 cursor-pointer"
                title="Share on Twitter / X"
              >
                <Twitter size={13} />
              </button>
              <button 
                onClick={() => handleShareArticle('linkedin')}
                className="p-2 rounded-lg bg-slate-950 border border-slate-900 hover:border-indigo-500/25 hover:text-indigo-400 transition-all text-slate-400 cursor-pointer"
                title="Share on LinkedIn"
              >
                <Linkedin size={13} />
              </button>
              <button 
                onClick={() => handleShareArticle('facebook')}
                className="p-2 rounded-lg bg-slate-950 border border-slate-900 hover:border-indigo-500/25 hover:text-indigo-400 transition-all text-slate-400 cursor-pointer"
                title="Share on Facebook"
              >
                <Facebook size={13} />
              </button>
              <button 
                onClick={() => handleShareArticle('copy')}
                className="p-2 rounded-lg bg-slate-950 border border-slate-900 hover:border-indigo-500/25 hover:text-indigo-400 transition-all text-slate-400 cursor-pointer"
                title="Copy Article Link"
              >
                <Link2 size={13} />
              </button>
            </div>
          </div>

          {/* Large cover banner cover image placeholder */}
          <div className="w-full aspect-video md:max-h-[440px] rounded-3xl overflow-hidden bg-slate-950 border border-slate-900 shadow-2xl relative select-none">
            <img 
              src={currentPost.thumbnail} 
              alt={`Banner layout for: ${currentPost.title}`}
              className="w-full h-full object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent pointer-events-none" />
          </div>
        </AnimatedContainer>

        {/* 3. DUAL COLUMN WORKSPACE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* A. MANUSCRIPT CONTENTS COLUMN */}
          <div className="lg:col-span-8 space-y-8 text-left">
            
            {/* MOBILE TABLE OF CONTENTS COMPONENT */}
            {tocHeadings.length > 0 && (
              <div className="lg:hidden p-4 rounded-2xl bg-slate-950/60 border border-slate-850 select-none">
                <button 
                  onClick={() => setIsTocMobileExpanded(!isTocMobileExpanded)}
                  className="w-full flex items-center justify-between text-xs font-mono font-black uppercase tracking-wider text-slate-300"
                >
                  <span className="flex items-center gap-2">
                    <List size={14} className="text-indigo-400" />
                    Table of Contents
                  </span>
                  <span className="text-[10px] text-indigo-400">
                    {isTocMobileExpanded ? '[ Hide ]' : '[ Expand ]'}
                  </span>
                </button>
                
                <AnimatePresence>
                  {isTocMobileExpanded && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden pt-3 mt-2 border-t border-slate-900 space-y-2 text-left"
                    >
                      {tocHeadings.map((h) => (
                        <a
                          key={h.id}
                          href={`#${h.id}`}
                          onClick={() => setIsTocMobileExpanded(false)}
                          className={`block text-xs font-mono py-1 pl-3 border-l-2 transition-all ${
                            activeHeadingId === h.id 
                              ? 'border-indigo-400 text-indigo-400 font-bold' 
                              : 'border-slate-900 text-slate-500 hover:text-slate-300'
                          }`}
                        >
                          {h.text}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* PARSED MARKDOWN LAYOUT BOX */}
            <article className="prose prose-invert max-w-none text-slate-300 select-text">
              <div className="markdown-body">
                <Markdown components={markdownComponents}>
                  {currentPost.content}
                </Markdown>
              </div>
            </article>

            {/* B. ACCOMPANYING IMAGE GALLERY */}
            {currentPost.imageGallery && currentPost.imageGallery.length > 0 && (
              <div className="space-y-4 pt-8 border-t border-slate-900 select-none">
                <h4 className="text-xs font-mono font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                  <Image size={13} className="text-indigo-400" />
                  Accompanying Technical Exhibits ({currentPost.imageGallery.length})
                </h4>
                
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {currentPost.imageGallery.map((img, idx) => (
                    <div 
                      key={idx}
                      onClick={() => {
                        setActiveGalleryIndex(idx);
                        setIsGalleryOpen(true);
                      }}
                      className="group aspect-video rounded-xl overflow-hidden border border-slate-900 bg-slate-950 relative cursor-zoom-in"
                    >
                      <img 
                        src={img} 
                        alt={`Accompanying schema exhibit ${idx + 1}`}
                        className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-102 transition-all duration-500"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2.5">
                        <span className="text-[9px] font-mono font-bold uppercase text-white flex items-center gap-1">
                          <Eye size={10} />
                          Expand Exhibit
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAGS FOOTER BLOCK */}
            {currentPost.tags && currentPost.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-6 border-t border-slate-900 select-none">
                {currentPost.tags.map((tag) => (
                  <span 
                    key={tag}
                    className="text-[10px] font-mono tracking-wider bg-slate-950 border border-slate-900 text-slate-400 hover:text-indigo-400 hover:border-indigo-500/20 px-3 py-1 rounded-lg transition-all"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* DETAILED AUTHOR BIOGRAPHY CARD */}
            <div className="p-6 rounded-3xl border border-slate-850 bg-gradient-to-br from-slate-950 to-slate-950/30 backdrop-blur-sm flex flex-col sm:flex-row gap-5 items-start text-left mt-10 shadow-lg">
              <div className="w-16 h-16 rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 flex-shrink-0">
                <img 
                  src={authorProfile.avatarUrl} 
                  alt={authorProfile.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-2 flex-1">
                <span className="text-[9px] font-mono tracking-[0.2em] font-black uppercase text-indigo-400">Written By</span>
                <h4 className="text-base font-sans font-black text-slate-100">{authorProfile.name}</h4>
                <p className="text-xs text-slate-400 leading-relaxed font-sans font-medium">
                  {authorProfile.bio}
                </p>
                <div className="flex items-center gap-3 pt-1 text-[10px] font-mono text-slate-500 select-none">
                  <a href={authorProfile.socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition-colors">GitHub</a>
                  <span>•</span>
                  <a href={authorProfile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition-colors">LinkedIn</a>
                  <span>•</span>
                  <a href={authorProfile.socials.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition-colors">Twitter</a>
                </div>
              </div>
            </div>

          </div>

          {/* B. STICKY DESKTOP TABLE OF CONTENTS COLUMN */}
          <div className="hidden lg:block lg:col-span-4 sticky top-24 space-y-6 text-left select-none">
            
            {tocHeadings.length > 0 && (
              <div className="p-5 rounded-2xl bg-slate-950/40 border border-slate-850 space-y-4">
                <h4 className="text-[10px] font-mono font-black uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                  <List size={12} />
                  Table of Contents
                </h4>
                
                <div className="space-y-3">
                  {tocHeadings.map((h) => {
                    const isSelected = activeHeadingId === h.id;
                    return (
                      <a
                        key={h.id}
                        href={`#${h.id}`}
                        className={`block text-[11px] font-mono border-l-2 transition-all leading-relaxed ${
                          isSelected 
                            ? 'border-indigo-400 text-indigo-400 font-extrabold pl-3' 
                            : 'border-slate-900 text-slate-500 hover:text-slate-300 hover:border-slate-700 pl-3'
                        }`}
                      >
                        {h.text}
                      </a>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quick action buttons block */}
            <div className="p-5 rounded-2xl bg-slate-950/40 border border-slate-850 space-y-4 text-center">
              <h5 className="text-[10px] font-mono uppercase text-slate-500 tracking-wider">Share Manuscript</h5>
              <div className="flex items-center justify-center gap-2">
                <button 
                  onClick={() => handleShareArticle('twitter')}
                  className="flex-1 py-2 rounded-xl bg-slate-950 border border-slate-900 text-xs text-slate-400 hover:text-white hover:border-indigo-500/20 transition-all flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Twitter size={12} />
                  <span className="font-mono text-[10px] font-bold">X</span>
                </button>
                <button 
                  onClick={() => handleShareArticle('linkedin')}
                  className="flex-1 py-2 rounded-xl bg-slate-950 border border-slate-900 text-xs text-slate-400 hover:text-white hover:border-indigo-500/20 transition-all flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Linkedin size={12} />
                  <span className="font-mono text-[10px] font-bold">In</span>
                </button>
                <button 
                  onClick={() => handleShareArticle('copy')}
                  className="flex-1 py-2 rounded-xl bg-slate-950 border border-slate-900 text-xs text-slate-400 hover:text-white hover:border-indigo-500/20 transition-all flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Link2 size={12} />
                  <span className="font-mono text-[10px] font-bold">Link</span>
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* 4. PREVIOUS / NEXT ARTICLE FLIP LINKS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-10 border-t border-slate-900 select-none">
          
          {/* A. Left prev link */}
          {prevPost ? (
            <Link 
              to={`/blog/${prevPost.slug}`}
              className="group p-5 rounded-2xl bg-slate-950/40 border border-slate-850 hover:border-indigo-500/30 text-left space-y-2 hover:shadow-lg transition-all duration-300"
            >
              <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-slate-500 group-hover:text-indigo-400 flex items-center gap-1 transition-colors">
                <ChevronLeft size={12} />
                Previous Manuscript
              </span>
              <h5 className="text-xs sm:text-sm font-sans font-black text-slate-200 line-clamp-1 group-hover:text-white transition-colors">
                {prevPost.title}
              </h5>
            </Link>
          ) : (
            <div className="p-5 rounded-2xl border border-slate-900 bg-slate-950/10 text-left text-slate-600 font-mono text-[10px] uppercase tracking-wider flex items-center justify-start">
              Start of Archives
            </div>
          )}

          {/* B. Right next link */}
          {nextPost ? (
            <Link 
              to={`/blog/${nextPost.slug}`}
              className="group p-5 rounded-2xl bg-slate-950/40 border border-slate-850 hover:border-indigo-500/30 text-right space-y-2 hover:shadow-lg transition-all duration-300"
            >
              <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-slate-500 group-hover:text-indigo-400 flex items-center gap-1 justify-end transition-colors">
                Next Manuscript
                <ChevronRight size={12} />
              </span>
              <h5 className="text-xs sm:text-sm font-sans font-black text-slate-200 line-clamp-1 group-hover:text-white transition-colors">
                {nextPost.title}
              </h5>
            </Link>
          ) : (
            <div className="p-5 rounded-2xl border border-slate-900 bg-slate-950/10 text-right text-slate-600 font-mono text-[10px] uppercase tracking-wider flex items-center justify-end">
              End of Archives
            </div>
          )}

        </div>

        {/* 5. RELATED ARTICLES LISTINGS */}
        {relatedPosts.length > 0 && (
          <div className="space-y-6 pt-10 border-t border-slate-900 text-left select-none">
            <h4 className="text-xs font-mono font-black uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
              <Layers size={13} className="text-indigo-400" />
              Related Articles
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((post) => (
                <Link 
                  key={post.id}
                  to={`/blog/${post.slug}`}
                  className="group flex flex-col justify-between h-full p-5 rounded-2xl bg-slate-950/40 border border-slate-850 hover:border-indigo-500/25 hover:shadow-md transition-all duration-300"
                >
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-indigo-400 bg-slate-950 border border-slate-900 px-2 py-0.5 rounded">
                      {post.category}
                    </span>
                    <h5 className="text-xs sm:text-sm font-sans font-black text-slate-100 group-hover:text-indigo-400 transition-colors line-clamp-2 leading-tight">
                      {post.title}
                    </h5>
                    <p className="text-[11px] text-slate-400 font-mono line-clamp-3 leading-relaxed">
                      {post.shortDescription}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold uppercase text-slate-500 hover:text-indigo-400 group-hover:translate-x-1 transition-all mt-4">
                    Read Article →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* 6. MANUSCRIPT NEWSLETTER SIGNUP */}
        <AnimatedContainer delay={0.2} direction="up" className="pt-6">
          <div className="relative rounded-3xl p-6 sm:p-8 md:p-12 overflow-hidden border border-slate-850 bg-slate-950/30 backdrop-blur-sm text-left shadow-xl flex flex-col md:flex-row gap-6 md:items-center justify-between">
            <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/5 blur-[40px] pointer-events-none" />
            
            <div className="space-y-2 max-w-md">
              <h3 className="text-lg sm:text-xl font-sans font-black text-slate-100 tracking-tight flex items-center gap-2 select-none">
                <Mail size={18} className="text-indigo-400" />
                Enjoyed this writeup?
              </h3>
              <p className="text-xs sm:text-[13px] text-slate-400 font-mono leading-relaxed">
                Sign up to my newsletter loop to automatically receive future deep dives, FastAPI script templates and web developer checklists.
              </p>
            </div>

            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2 w-full md:w-auto md:min-w-[320px]">
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="developer@gmail.com"
                className="flex-grow px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-xs sm:text-sm font-mono text-slate-100 placeholder-slate-500 focus:border-indigo-500/50 focus:outline-none transition-all shadow-inner"
              />
              <button
                type="submit"
                disabled={isSubmittingNewsletter}
                className="px-5 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-slate-950 text-xs sm:text-sm font-mono font-bold uppercase tracking-wider transition-all disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                {isSubmittingNewsletter ? (
                  <RefreshCw size={14} className="animate-spin" />
                ) : (
                  <>
                    <span>Subscribe</span>
                    <ChevronRight size={14} />
                  </>
                )}
              </button>
            </form>
          </div>
        </AnimatedContainer>

        {/* 7. PORTFOLIOcta ACTIONS */}
        <AnimatedContainer delay={0.25} direction="up" className="max-w-4xl mx-auto">
          <div className="relative rounded-3xl p-6 sm:p-10 border border-slate-800 bg-slate-950/20 backdrop-blur-sm text-center shadow-lg">
            <div className="space-y-4">
              <h4 className="text-lg sm:text-xl font-sans font-black text-slate-100">Let's connect & build</h4>
              <p className="text-xs sm:text-sm text-slate-400 font-mono max-w-lg mx-auto">
                Check out my repository portfolio or contact me directly to review code implementations and computer system designs.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2 select-none">
                <a href={authorProfile.socials.linkedin} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                  <Button variant="primary" size="sm" icon={ArrowUpRight} className="w-full text-xs font-mono font-bold">
                    Connect on LinkedIn
                  </Button>
                </a>
                <Link to="/github" className="w-full sm:w-auto">
                  <Button variant="outline" size="sm" icon={Terminal} className="w-full text-xs font-mono text-slate-300">
                    GitHub Repositories
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </AnimatedContainer>

      </PageContainer>

      {/* ==================== EXHIBITS ZOOM POPUP MODAL ==================== */}
      <AnimatePresence>
        {isGalleryOpen && activeGalleryIndex !== null && currentPost.imageGallery && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsGalleryOpen(false)}
            className="fixed inset-0 bg-slate-950/95 backdrop-blur-lg z-[9999] flex flex-col items-center justify-center p-4 md:p-8 select-none"
          >
            {/* Header / Controls row */}
            <div className="absolute top-4 inset-x-4 flex items-center justify-between text-slate-400 font-mono text-xs max-w-5xl mx-auto">
              <span>Exhibit {activeGalleryIndex + 1} of {currentPost.imageGallery.length}</span>
              <button 
                onClick={() => setIsGalleryOpen(false)}
                className="p-2 bg-slate-900 border border-slate-800 hover:border-white text-white rounded-lg transition-all cursor-pointer flex items-center gap-1.5"
                aria-label="Close zoom overlay"
              >
                <X size={14} />
                <span>[ Close ]</span>
              </button>
            </div>

            {/* Slider frame */}
            <div className="relative max-w-4xl max-h-[75vh] w-full flex items-center justify-center p-2">
              
              {/* Left trigger */}
              {currentPost.imageGallery.length > 1 && (
                <button 
                  onClick={handlePrevGalleryImage}
                  className="absolute left-2 md:-left-16 p-3 rounded-full bg-slate-900/80 border border-slate-800 text-white hover:text-indigo-400 hover:border-indigo-500/30 transition-all z-10 cursor-pointer"
                  aria-label="Previous technical exhibit"
                >
                  <ChevronLeft size={20} />
                </button>
              )}

              {/* Exhibit image */}
              <motion.img 
                key={activeGalleryIndex}
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.3 }}
                src={currentPost.imageGallery[activeGalleryIndex]} 
                alt={`Zoomed exhibit ${activeGalleryIndex + 1}`}
                className="max-w-full max-h-[70vh] object-contain rounded-2xl border border-slate-800 shadow-2xl"
                onClick={(e) => e.stopPropagation()}
                referrerPolicy="no-referrer"
              />

              {/* Right trigger */}
              {currentPost.imageGallery.length > 1 && (
                <button 
                  onClick={handleNextGalleryImage}
                  className="absolute right-2 md:-right-16 p-3 rounded-full bg-slate-900/80 border border-slate-800 text-white hover:text-indigo-400 hover:border-indigo-500/30 transition-all z-10 cursor-pointer"
                  aria-label="Next technical exhibit"
                >
                  <ChevronRight size={20} />
                </button>
              )}

            </div>

            {/* Bottom Caption bar */}
            <div className="absolute bottom-4 text-center space-y-1 font-sans text-xs max-w-xl text-slate-400 px-4">
              <p className="font-mono text-[10px] text-indigo-400 font-bold uppercase tracking-wider">Accompanying Article Exhibit Details</p>
              <p className="font-medium leading-relaxed">
                Exhibit representation from {currentPost.title}. Zoom mode enabled. Use arrow triggers to flip adjacent schemas.
              </p>
            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
