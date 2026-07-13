import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'motion/react';
import toast from 'react-hot-toast';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { 
  GraduationCap, 
  Users, 
  Briefcase, 
  Clock, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  Instagram, 
  Globe, 
  BookOpen, 
  Twitter, 
  Youtube,
  Copy,
  Check,
  ExternalLink,
  ChevronDown,
  Sparkles,
  Map,
  Download,
  AlertCircle,
  CheckCircle2,
  Send,
  Building2,
  Layers,
  HelpCircle
} from 'lucide-react';

import {
  contactBanner,
  contactOverview,
  contactInfo,
  socialMediaCards,
  availabilityStatus,
  locationDetails,
  contactFaqs,
  contactCTA
} from '../data/contact';

import { submitContactForm } from '../services/contactService';
import PageContainer from '../components/PageContainer';
import GradientBackground from '../components/GradientBackground';

const iconMap = {
  GraduationCap, 
  Users, 
  Briefcase, 
  Clock, 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  Instagram, 
  Globe, 
  BookOpen, 
  Twitter, 
  Youtube,
  Map,
  Download
};

export default function Contact() {
  const { t } = useLanguage();
  const { theme } = useTheme();

  return (
    <div className="relative min-h-screen text-slate-800 dark:text-slate-100 select-none overflow-hidden pb-20">
        <Helmet>
          <title>{t('nav.contact') || 'Contact'} | Prathamesh Agalave</title>
          <meta name="description" content="Get in touch with Prathamesh Agalave for full-stack engineering, FastAPI architectures, React modules, and internship offers." />
          <link rel="canonical" href="https://prathamesh.dev/contact" />
          <meta property="og:title" content="Contact Prathamesh Agalave | Full-Stack Developer" />
          <meta property="og:description" content="Let's build something amazing together. Reach out via email, phone, or secure online form routing." />
          <meta property="og:url" content="https://prathamesh.dev/contact" />
        </Helmet>

        {/* Global Ambient Mesh / Glows */}
        <GradientBackground />

        <PageContainer size="default" className="relative z-10 pt-24 md:pt-28">
          {/* 1. Page Banner */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative py-16 md:py-24 overflow-hidden rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-950/40 via-slate-900/30 to-slate-950/40 backdrop-blur-md mb-16 shadow-2xl"
          >
            {/* Ambient Background Spotlights */}
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-72 h-72 rounded-full bg-sky-500/10 blur-[80px] pointer-events-none animate-pulse" />
            <div className="absolute bottom-10 right-1/4 w-80 h-80 rounded-full bg-indigo-500/10 blur-[90px] pointer-events-none" />
            
            <div className="relative z-10 max-w-3xl mx-auto text-center px-6 space-y-6">
              <motion.span 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-sky-500/20 bg-sky-500/5 text-[10px] font-mono font-medium tracking-widest text-sky-400 uppercase"
              >
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                Establish Link
              </motion.span>
              
              <motion.h1 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-4xl md:text-6xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-sky-300"
              >
                {t('contact.title') || contactBanner.title}
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed font-mono"
              >
                {contactBanner.subtitle}
              </motion.p>
            </div>
          </motion.div>

          {/* 2. Contact Overview Grid */}
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
            variants={{
              hidden: { opacity: 0 },
              show: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.1
                }
              }
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          >
            {contactOverview.map((item) => {
              const IconComponent = iconMap[item.iconName] || Globe;
              return (
                <motion.div
                  key={item.id}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
                  }}
                  className="relative group p-6 rounded-2xl border border-slate-800/80 bg-slate-900/10 backdrop-blur-sm hover:border-sky-500/25 transition-all duration-300 shadow-lg"
                >
                  <div className="flex flex-col h-full space-y-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${item.colorClass} transition-transform duration-500 group-hover:scale-110`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="text-sm font-sans font-bold text-slate-200 group-hover:text-sky-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* 3. Core Split: Contact Info & Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
            
            {/* Left Column (Information, Availability, Location) */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-5 space-y-8 flex flex-col justify-start"
            >
              {/* Contact Information Cards */}
              <div className="space-y-4">
                <h2 className="text-xs font-mono tracking-widest text-sky-400 uppercase mb-4 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-sky-400" />
                  Direct Channels
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                  {contactInfo.map((info) => {
                    const IconComponent = iconMap[info.iconName] || Globe;
                    return (
                      <ContactInfoCard key={info.id} info={info} IconComponent={IconComponent} />
                    );
                  })}
                </div>
              </div>

              {/* Availability Status Card */}
              <AvailabilityCard />

              {/* Location Map Placeholder */}
              <LocationCard />
            </motion.div>

            {/* Right Column (Form & FAQs) */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 space-y-8"
            >
              {/* Contact Form */}
              <div className="relative p-8 rounded-2xl border border-slate-800/80 bg-slate-900/10 backdrop-blur-md shadow-2xl overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-sky-500/5 blur-3xl pointer-events-none" />
                <h2 className="text-lg font-sans font-bold text-slate-100 mb-2 flex items-center gap-2.5">
                  <Send className="w-5 h-5 text-sky-400" />
                  Send Message
                </h2>
                <p className="text-xs text-slate-400 mb-6 font-mono">
                  Fill out the secure form below to initiate an instant encrypted routing pipeline.
                </p>

                <ContactForm />
              </div>

              {/* FAQ Accordion */}
              <FaqAccordion />
            </motion.div>
          </div>

          {/* 4. Social Media Section */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="w-1.5 h-8 bg-sky-500 rounded-full flex-shrink-0 animate-pulse" />
              <h2 className="text-xl md:text-2xl font-sans font-bold tracking-tight text-slate-100 uppercase">
                Social Ecosystem
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {socialMediaCards.map((social) => {
                const IconComponent = iconMap[social.iconName] || Globe;
                return (
                  <div 
                    key={social.id}
                    className="p-6 rounded-2xl border border-slate-800/80 bg-slate-900/10 backdrop-blur-sm hover:border-sky-500/25 transition-all duration-300 flex flex-col justify-between gap-6 group relative overflow-hidden"
                  >
                    {/* Subtle lighting overlay */}
                    <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-sky-500/[0.01] blur-xl pointer-events-none" />

                    <div className="space-y-4">
                      <div className="flex justify-between items-center gap-4">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center border border-slate-800/60 bg-slate-900/30 text-slate-400 group-hover:text-sky-400 group-hover:border-sky-500/20 transition-all duration-300">
                          <IconComponent className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 px-2.5 py-0.5 rounded-full border border-slate-800 bg-slate-950/40">
                          {social.badgeText}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="text-sm font-sans font-bold text-slate-200">
                          {social.platform}
                        </h3>
                        <p className="text-xs text-slate-400 leading-relaxed font-sans">
                          {social.description}
                        </p>
                      </div>
                    </div>

                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 px-4 rounded-lg border border-slate-800 hover:border-sky-500/30 bg-slate-950/20 hover:bg-sky-500/5 text-slate-300 hover:text-sky-400 text-xs font-mono font-bold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 group cursor-pointer focus:outline-none focus:ring-1 focus:ring-sky-500"
                    >
                      Visit Profile
                      <ExternalLink className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* 5. Contact Call To Action */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7 }}
          >
            <div className="relative overflow-hidden rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-950/35 via-slate-900/20 to-slate-950/35 backdrop-blur-md p-8 sm:p-12 lg:p-16 text-center shadow-2xl hover:border-sky-500/20 transition-all duration-500">
              {/* Ambient background glows */}
              <div className="absolute top-0 left-10 w-72 h-72 rounded-full bg-sky-500/5 blur-[80px] pointer-events-none animate-pulse" />
              <div className="absolute bottom-0 right-10 w-72 h-72 rounded-full bg-indigo-500/5 blur-[80px] pointer-events-none" />

              <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.1)] mx-auto">
                  <Sparkles className="w-5 h-5" />
                </div>

                <h2 className="text-2xl sm:text-4xl font-sans font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-slate-50 via-slate-100 to-sky-300">
                  {contactCTA.heading}
                </h2>
                <p className="text-xs sm:text-sm font-mono text-slate-400 leading-relaxed max-w-xl mx-auto">
                  {contactCTA.description}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 max-w-md mx-auto">
                  {/* Button: Download Resume */}
                  <a
                    href="/resume/resume-placeholder.pdf"
                    download="Prathamesh_Agalave_Resume.pdf"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono text-xs font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer shadow-lg shadow-sky-500/10 focus:outline-none focus:ring-2 focus:ring-sky-500"
                    aria-label="Download Prathamesh Agalave's Resume PDF"
                  >
                    <Download className="w-4 h-4" />
                    Download Resume
                  </a>

                  {/* Button: View Projects */}
                  <a
                    href={contactCTA.projectsUrl}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-slate-800 bg-slate-950/40 hover:bg-slate-900/60 hover:border-sky-500/30 text-slate-200 hover:text-sky-400 font-mono text-xs font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-500"
                    aria-label="Navigate to Projects Listing Page"
                  >
                    View Projects
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

        </PageContainer>
      </div>
  );
}

/**
 * Sub-Component: Contact Information Card
 */
function ContactInfoCard({ info, IconComponent }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(info.value);
      setCopied(true);
      toast.success(`${info.label} copied to clipboard!`);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error('Failed to copy text.');
    }
  };

  return (
    <div className="p-4 rounded-xl border border-slate-800/60 bg-slate-950/20 hover:border-slate-700/40 transition-colors flex items-center justify-between gap-4 group">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center border border-slate-800/60 bg-slate-900/30 text-slate-400 group-hover:text-sky-400 group-hover:border-sky-500/20 transition-all">
          <IconComponent className="w-4 h-4" />
        </div>
        <div className="min-w-0">
          <div className="text-[10px] font-mono tracking-wider text-slate-500 uppercase">{info.label}</div>
          <div className="text-xs font-mono text-slate-300 truncate font-semibold" title={info.value}>
            {info.placeholder}
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-2 flex-shrink-0">
        {info.isCopyable ? (
          <button
            onClick={handleCopy}
            className="p-2 rounded-lg border border-slate-800 hover:border-sky-500/30 hover:bg-sky-500/5 text-slate-400 hover:text-sky-400 transition-all focus:outline-none focus:ring-1 focus:ring-sky-500 cursor-pointer"
            title={`Copy ${info.label}`}
            aria-label={`Copy ${info.label}`}
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        ) : (
          <a
            href={info.url}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg border border-slate-800 hover:border-sky-500/30 hover:bg-sky-500/5 text-slate-400 hover:text-sky-400 transition-all focus:outline-none focus:ring-1 focus:ring-sky-500 cursor-pointer"
            title={`Visit ${info.label}`}
            aria-label={`Visit ${info.label}`}
          >
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}

/**
 * Sub-Component: Availability Details Card
 */
function AvailabilityCard() {
  return (
    <div className="p-6 rounded-2xl border border-slate-800/80 bg-slate-900/10 backdrop-blur-sm space-y-4">
      <h3 className="text-sm font-sans font-bold text-slate-200 flex items-center gap-2 border-b border-slate-800 pb-3">
        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
        Availability Status
      </h3>
      <div className="space-y-3 font-mono text-xs">
        <div className="flex justify-between items-start gap-4">
          <span className="text-slate-500">Current Status:</span>
          <span className="text-slate-300 text-right font-medium">{availabilityStatus.currentStatus}</span>
        </div>
        <div className="flex justify-between items-start gap-4">
          <span className="text-slate-500">Preferences:</span>
          <span className="text-sky-400 text-right font-medium">{availabilityStatus.preferredOpportunities}</span>
        </div>
        <div className="flex justify-between items-start gap-4">
          <span className="text-slate-500">Working Hours:</span>
          <span className="text-slate-300 text-right font-medium">{availabilityStatus.workingHours}</span>
        </div>
        <div className="flex justify-between items-start gap-4">
          <span className="text-slate-500">Response Speed:</span>
          <span className="text-emerald-400 text-right font-medium">{availabilityStatus.responseTime}</span>
        </div>
        <div className="flex justify-between items-start gap-4">
          <span className="text-slate-500">Time Zone:</span>
          <span className="text-slate-400 text-right font-medium">{availabilityStatus.timeZone}</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Sub-Component: Geographic Map Placeholder Card
 */
function LocationCard() {
  return (
    <div className="p-6 rounded-2xl border border-slate-800/80 bg-slate-900/10 backdrop-blur-sm space-y-4 overflow-hidden relative group">
      <div className="absolute -bottom-20 -right-20 w-48 h-48 rounded-full bg-sky-500/[0.03] blur-2xl group-hover:bg-sky-500/[0.05] transition-all pointer-events-none" />
      
      <h3 className="text-sm font-sans font-bold text-slate-200 flex items-center gap-2">
        <Map className="w-4 h-4 text-sky-400" />
        Geographic Location
      </h3>
      
      <p className="text-xs text-slate-400 leading-relaxed font-sans">
        {locationDetails.description}
      </p>

      {/* Futuristic Map Grid Graphic */}
      <div className="h-44 rounded-xl border border-slate-800/80 bg-slate-950/40 relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
        
        <div className="relative flex items-center justify-center">
          <span className="absolute inline-flex h-12 w-12 rounded-full bg-sky-500/10 animate-ping" />
          <span className="absolute inline-flex h-6 w-6 rounded-full bg-sky-500/25 animate-ping" />
          <div className="w-3 h-3 rounded-full bg-sky-500 border border-slate-950 relative z-10 shadow-lg shadow-sky-500/50" />
        </div>

        <div className="absolute bottom-3 left-3 px-2 py-1 rounded bg-slate-950/80 border border-slate-800 text-[9px] font-mono text-slate-500 tracking-wider">
          LAT: {locationDetails.coordinates.lat} / LNG: {locationDetails.coordinates.lng}
        </div>

        <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full border border-sky-500/10 bg-sky-500/5 text-[9px] font-mono text-sky-400 tracking-wider uppercase animate-pulse">
          Interactive Map Placeholder
        </div>
      </div>
    </div>
  );
}

/**
 * Sub-Component: Contact Form
 */
function ContactForm() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [errorDetails, setErrorDetails] = useState({ type: 'unexpected', message: '' });

  const onSubmit = async (data) => {
    setStatus('submitting');
    try {
      const response = await submitContactForm(data);
      if (response.success) {
        setStatus('success');
        reset();
      } else {
        throw new Error('Submission returned false success status.');
      }
    } catch (error) {
      console.error('[ContactForm] Submission failed:', error);
      setStatus('error');
      setErrorDetails({
        type: error.type || 'unexpected',
        message: error.message || 'An unexpected error occurred while sending your message. Please try again.'
      });
    }
  };

  const handleRetry = () => {
    setStatus('idle');
  };

  if (status === 'success') {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center text-center py-12 space-y-6"
      >
        <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.15)]">
          <CheckCircle2 className="w-8 h-8 animate-bounce" />
        </div>
        <div className="space-y-2 max-w-sm">
          <h3 className="text-lg font-sans font-bold text-slate-100">Message Delivered</h3>
          <p className="text-xs font-mono text-slate-400 leading-relaxed">
            Your inquiry was compiled, routed, and safely landed in Prathamesh's inbox. Expect a response within 12-24 hours.
          </p>
        </div>
        <button
          onClick={handleRetry}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg border border-slate-800 bg-slate-950/40 hover:bg-slate-900 hover:border-sky-500/30 text-sky-400 font-mono text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-500"
        >
          Send Another Message
        </button>
      </motion.div>
    );
  }

  if (status === 'error') {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center justify-center text-center py-12 space-y-6"
      >
        <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.15)]" role="alert">
          <AlertCircle className="w-8 h-8" />
        </div>
        <div className="space-y-2 max-w-md">
          <h3 className="text-lg font-sans font-bold text-slate-100">
            {errorDetails.type === 'network' ? 'Network Transmission Error' : 
             errorDetails.type === 'validation' ? 'Form Validation Refused' : 
             'Unexpected System Error'}
          </h3>
          <p className="text-xs font-mono text-slate-400 leading-relaxed">
            {errorDetails.message}
          </p>
        </div>
        <button
          onClick={handleRetry}
          className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-mono text-xs font-bold tracking-wider uppercase transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-500"
        >
          Retry Submission
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Full Name */}
        <div>
          <label className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-1">
            Full Name <span className="text-sky-500">*</span>
          </label>
          <input 
            type="text" 
            placeholder="John Doe"
            aria-required="true"
            aria-invalid={errors.name ? 'true' : 'false'}
            {...register('name', { 
              required: 'Full Name is required',
              validate: value => value.trim().length > 0 || 'Name cannot consist solely of spaces'
            })}
            className={`w-full px-4 py-2.5 rounded-lg bg-slate-950 border ${errors.name ? 'border-rose-500/50' : 'border-slate-800'} text-slate-100 placeholder-slate-600 focus:border-sky-500 focus:outline-none transition-colors text-xs font-mono focus:ring-1 focus:ring-sky-500`}
          />
          {errors.name && (
            <span className="text-[10px] text-rose-400 font-mono mt-1 block flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.name.message}
            </span>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-1">
            Email Address <span className="text-sky-500">*</span>
          </label>
          <input 
            type="email" 
            placeholder="john@example.com"
            aria-required="true"
            aria-invalid={errors.email ? 'true' : 'false'}
            {...register('email', { 
              required: 'Email address is required',
              pattern: { 
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, 
                message: 'Invalid email format' 
              }
            })}
            className={`w-full px-4 py-2.5 rounded-lg bg-slate-950 border ${errors.email ? 'border-rose-500/50' : 'border-slate-800'} text-slate-100 placeholder-slate-600 focus:border-sky-500 focus:outline-none transition-colors text-xs font-mono focus:ring-1 focus:ring-sky-500`}
          />
          {errors.email && (
            <span className="text-[10px] text-rose-400 font-mono mt-1 block flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.email.message}
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Company Name */}
        <div>
          <label className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-1">
            Company Name <span className="text-slate-600">(Optional)</span>
          </label>
          <div className="relative">
            <Building2 className="absolute right-3 top-3 w-4 h-4 text-slate-600 pointer-events-none" />
            <input 
              type="text" 
              placeholder="Acme Corp"
              {...register('company')}
              className="w-full pl-4 pr-10 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-600 focus:border-sky-500 focus:outline-none transition-colors text-xs font-mono focus:ring-1 focus:ring-sky-500"
            />
          </div>
        </div>

        {/* Project Type Dropdown */}
        <div>
          <label className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-1">
            Project Type <span className="text-slate-600">(Optional)</span>
          </label>
          <div className="relative">
            <Layers className="absolute right-3 top-3 w-4 h-4 text-slate-600 pointer-events-none" />
            <select
              {...register('projectType')}
              className="w-full pl-4 pr-10 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-600 focus:border-sky-500 focus:outline-none transition-colors text-xs font-mono appearance-none cursor-pointer focus:ring-1 focus:ring-sky-500"
            >
              <option value="General Inquiry">General Inquiry</option>
              <option value="Internship Offer">Internship Offer</option>
              <option value="Freelance Project">Freelance Project</option>
              <option value="Collaboration Partnership">Collaboration Partnership</option>
              <option value="Open Source Discussion">Open Source Discussion</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
      </div>

      {/* Subject */}
      <div>
        <label className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-1">
          Subject <span className="text-sky-500">*</span>
        </label>
        <input 
          type="text" 
          placeholder="FastAPI Microservices Collaboration"
          aria-required="true"
          aria-invalid={errors.subject ? 'true' : 'false'}
          {...register('subject', { 
            required: 'Subject line is required',
            validate: value => value.trim().length > 0 || 'Subject cannot consist solely of spaces'
          })}
          className={`w-full px-4 py-2.5 rounded-lg bg-slate-950 border ${errors.subject ? 'border-rose-500/50' : 'border-slate-800'} text-slate-100 placeholder-slate-600 focus:border-sky-500 focus:outline-none transition-colors text-xs font-mono focus:ring-1 focus:ring-sky-500`}
        />
        {errors.subject && (
          <span className="text-[10px] text-rose-400 font-mono mt-1 block flex items-center gap-1">
            <AlertCircle className="w-3 h-3" /> {errors.subject.message}
          </span>
        )}
      </div>

      {/* Message Textarea */}
      <div>
        <label className="text-[10px] font-mono uppercase tracking-wider text-slate-500 block mb-1">
          Message <span className="text-sky-500">*</span>
        </label>
        <textarea 
          rows="4"
          placeholder="Hi Prathamesh, let's build an advanced LLM framework..."
          aria-required="true"
          aria-invalid={errors.message ? 'true' : 'false'}
          {...register('message', { 
            required: 'Message content is required',
            validate: value => value.trim().length >= 10 || 'Message must be at least 10 characters long',
            maxLength: { value: 1000, message: 'Message cannot exceed 1000 characters' }
          })}
          className={`w-full px-4 py-2.5 rounded-lg bg-slate-950 border ${errors.message ? 'border-rose-500/50' : 'border-slate-800'} text-slate-100 placeholder-slate-600 focus:border-sky-500 focus:outline-none transition-colors text-xs font-mono resize-none focus:ring-1 focus:ring-sky-500`}
        />
        {errors.message && (
          <span className="text-[10px] text-rose-400 font-mono mt-1 block flex items-center gap-1">
            <AlertCircle className="w-3 h-3" /> {errors.message.message}
          </span>
        )}
      </div>

      <button 
        type="submit"
        disabled={status === 'submitting'}
        className="w-full py-3.5 bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-400 hover:to-sky-500 disabled:from-slate-900 disabled:to-slate-950 disabled:border-slate-800 border border-transparent disabled:text-slate-600 text-slate-950 font-mono text-xs font-bold uppercase tracking-widest rounded-lg transition-all duration-300 shadow-lg shadow-sky-500/10 cursor-pointer flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
      >
        {status === 'submitting' ? (
          <>
            <svg className="animate-spin h-4.5 w-4.5 text-slate-600" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Routing Secure Message...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Establish Contact Link
          </>
        )}
      </button>
    </form>
  );
}

/**
 * Sub-Component: FAQ Accordion
 */
function FaqAccordion() {
  const [openId, setOpenId] = useState(null);

  return (
    <div className="space-y-4">
      <h2 className="text-xs font-mono tracking-widest text-sky-400 uppercase mb-4 flex items-center gap-2">
        <HelpCircle className="w-4 h-4 text-sky-400" />
        Pre-routed Answers (FAQ)
      </h2>
      <div className="space-y-3">
        {contactFaqs.map((faq) => {
          const isOpen = openId === faq.id;
          return (
            <div 
              key={faq.id} 
              className="rounded-xl border border-slate-800/60 bg-slate-900/5 backdrop-blur-sm overflow-hidden"
            >
              <button
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                className="w-full px-5 py-4 text-left flex justify-between items-center gap-4 text-slate-200 hover:text-sky-400 transition-colors focus:outline-none font-sans font-semibold text-sm cursor-pointer focus:ring-1 focus:ring-sky-500"
                aria-expanded={isOpen}
              >
                <span>{faq.question}</span>
                <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-sky-400' : ''}`} />
              </button>
              
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-5 pb-4 text-xs font-mono text-slate-400 leading-relaxed border-t border-slate-900/60 pt-3">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}

