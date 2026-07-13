import { motion } from 'motion/react';
import { Award, Calendar, ExternalLink, ShieldCheck } from 'lucide-react';

export default function CertificateCard({ certificate, onViewDetails }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="p-5 rounded-2xl bg-slate-900/40 border border-slate-850 hover:border-sky-500/30 transition-all flex flex-col justify-between h-full group relative overflow-hidden"
    >
      {/* Background glow orb */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 blur-[40px] pointer-events-none group-hover:bg-sky-500/10 transition-colors" />

      <div className="space-y-4">
        {/* Certificate Image Frame */}
        {certificate.thumbnailPlaceholder && (
          <div className="rounded-xl overflow-hidden aspect-video bg-slate-950 border border-slate-850 relative group-hover:border-sky-500/20 transition-all">
            <img 
              src={certificate.thumbnailPlaceholder} 
              alt={certificate.title} 
              loading="lazy" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-60 group-hover:opacity-85 group-hover:scale-105 transition-all duration-500"
            />
            
            {/* Overlay Category and Status badge inside image */}
            <div className="absolute top-2 left-2 flex gap-1.5 flex-wrap">
              <span className="text-[9px] font-mono font-bold uppercase tracking-wider bg-slate-950/80 backdrop-blur-md text-sky-400 border border-sky-500/20 px-2 py-0.5 rounded-full">
                {certificate.category}
              </span>
            </div>

            <div className="absolute top-2 right-2">
              <span className="text-[9px] font-mono font-bold uppercase tracking-wider bg-emerald-950/90 backdrop-blur-md text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full flex items-center gap-1">
                <ShieldCheck size={9} />
                {certificate.status}
              </span>
            </div>
          </div>
        )}

        <div className="space-y-2">
          {/* Issuer / Dates */}
          <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span className="text-sky-400 font-extrabold tracking-wider">{certificate.issuer}</span>
            <span className="flex items-center gap-1">
              <Calendar size={10} />
              {certificate.issueDate}
            </span>
          </div>

          {/* Certificate Title */}
          <h3 className="text-sm sm:text-base font-sans font-extrabold text-slate-100 group-hover:text-white leading-snug tracking-tight">
            {certificate.title}
          </h3>

          <p className="text-[11px] font-mono text-slate-400 line-clamp-2 leading-relaxed">
            {certificate.description}
          </p>
        </div>
      </div>

      {/* Footer Action Buttons */}
      <div className="pt-4 border-t border-slate-850/60 mt-5 flex items-center gap-2">
        <button
          onClick={() => onViewDetails(certificate)}
          className="flex-1 px-3 py-2 text-center text-[10px] font-mono font-bold tracking-widest uppercase bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-sky-500/30 text-slate-300 hover:text-sky-400 rounded-lg transition-all"
        >
          View Details
        </button>
        <a 
          href={certificate.verifyURL}
          target="_blank"
          rel="noreferrer"
          className="px-3 py-2 text-center text-[10px] font-mono font-bold tracking-widest uppercase bg-sky-500 hover:bg-sky-400 text-slate-950 rounded-lg transition-all flex items-center justify-center gap-1 group-hover:shadow-[0_0_15px_rgba(56,189,248,0.25)]"
        >
          <span>Verify</span>
          <ExternalLink size={10} />
        </a>
      </div>
    </motion.div>
  );
}
