import { useForm } from 'react-hook-form';
import { Helmet } from 'react-helmet-async';
import toast from 'react-hot-toast';
import { useLanguage } from '../context/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = (data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Form submission payload:', data);
        toast.success('Message sent successfully! Prathamesh will respond shortly.');
        reset();
        resolve();
      }, 1000);
    });
  };

  const faqItems = [
    { q: 'Are you available for an internship?', a: 'Yes! I am actively looking for Python, Full Stack, or AI-focused internship roles.' },
    { q: 'What are your preferred technology stacks?', a: 'I specialize in Python (FastAPI/Flask) and JavaScript (React, Node/Express, MongoDB).' },
    { q: 'What is your average response time?', a: 'I usually respond to email and professional network messages within 12-24 hours.' }
  ];

  return (
    <div className="min-h-screen py-20 px-4 md:px-8">
      <Helmet>
        <title>{t('nav.contact')} | Prathamesh Agalave</title>
        <meta name="description" content="Get in touch with Prathamesh Agalave for full-stack engineering, internship offers, or freelancing." />
      </Helmet>

      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-slate-100">
            {t('contact.title')}
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            Drop a message or reach out through professional handles.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Information Cards & FAQs */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-4">
              <h3 className="text-lg font-bold text-slate-100">Contact Details</h3>
              <div className="space-y-3 text-sm text-slate-300">
                <div>📧 <strong className="text-slate-400">Email:</strong> prathameshagalave38@gmail.com</div>
                <div>📍 <strong className="text-slate-400">Location:</strong> Nanded, Maharashtra, India</div>
                <div>⚡ <strong className="text-slate-400">Availability:</strong> Open for opportunities</div>
              </div>
            </div>

            {/* FAQs */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-100">Frequently Asked Questions</h3>
              <div className="space-y-3">
                {faqItems.map((item, i) => (
                  <details key={i} className="group p-4 rounded-xl bg-slate-900/20 border border-slate-800 cursor-pointer">
                    <summary className="text-sm font-semibold text-slate-300 group-hover:text-sky-400 list-none flex justify-between items-center">
                      {item.q}
                      <span className="transition-transform group-open:rotate-180 text-xs text-slate-500">▼</span>
                    </summary>
                    <p className="text-xs text-slate-400 pt-2 leading-relaxed">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 backdrop-blur-md">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="text-xs font-mono uppercase text-slate-400 block mb-1">Full Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  {...register('name', { required: 'Name is required' })}
                  className="w-full px-4 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-600 focus:border-sky-500 focus:outline-none transition-colors text-sm"
                />
                {errors.name && <span className="text-xs text-red-500 font-mono mt-1 block">{errors.name.message}</span>}
              </div>

              <div>
                <label className="text-xs font-mono uppercase text-slate-400 block mb-1">Email Address</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  {...register('email', { 
                    required: 'Email is required',
                    pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                  })}
                  className="w-full px-4 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-600 focus:border-sky-500 focus:outline-none transition-colors text-sm"
                />
                {errors.email && <span className="text-xs text-red-500 font-mono mt-1 block">{errors.email.message}</span>}
              </div>

              <div>
                <label className="text-xs font-mono uppercase text-slate-400 block mb-1">Subject</label>
                <input 
                  type="text" 
                  placeholder="Collaboration Proposal"
                  {...register('subject', { required: 'Subject is required' })}
                  className="w-full px-4 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-600 focus:border-sky-500 focus:outline-none transition-colors text-sm"
                />
                {errors.subject && <span className="text-xs text-red-500 font-mono mt-1 block">{errors.subject.message}</span>}
              </div>

              <div>
                <label className="text-xs font-mono uppercase text-slate-400 block mb-1">Message</label>
                <textarea 
                  rows="4"
                  placeholder="Tell me about your project..."
                  {...register('message', { required: 'Message body is required' })}
                  className="w-full px-4 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-600 focus:border-sky-500 focus:outline-none transition-colors text-sm resize-none"
                />
                {errors.message && <span className="text-xs text-red-500 font-mono mt-1 block">{errors.message.message}</span>}
              </div>

              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 bg-sky-500 hover:bg-sky-400 disabled:bg-slate-800 text-slate-900 font-bold rounded-lg transition-colors cursor-pointer text-sm"
              >
                {isSubmitting ? 'Sending Message...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
