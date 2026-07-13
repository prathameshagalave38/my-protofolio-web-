export default function CertificateCard({ certificate }) {
  return (
    <div className="p-6 rounded-2xl bg-slate-900/30 border border-slate-800 hover:border-sky-500/25 transition-all flex flex-col justify-between h-full">
      <div className="space-y-4">
        {certificate.thumbnailPlaceholder && (
          <div className="rounded-xl overflow-hidden aspect-video bg-slate-950 border border-slate-850">
            <img 
              src={certificate.thumbnailPlaceholder} 
              alt={certificate.title} 
              loading="lazy" 
              className="w-full h-full object-cover opacity-70"
            />
          </div>
        )}
        <div className="space-y-1">
          <h3 className="text-base font-bold text-slate-100">{certificate.title}</h3>
          <p className="text-sm text-sky-400 font-medium">{certificate.issuer}</p>
          <div className="text-[10px] text-slate-500 font-mono pt-1">
            Credential ID: {certificate.credentialId}
          </div>
        </div>
      </div>

      <div className="pt-4 border-t border-slate-850 mt-6 flex gap-4">
        <a 
          href={certificate.verifyURL} 
          target="_blank" 
          rel="noreferrer" 
          className="text-xs font-semibold text-sky-400 hover:underline"
        >
          Verify Credential
        </a>
      </div>
    </div>
  );
}
