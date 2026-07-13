import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../context/LanguageContext';
import { certificatesData } from '../data/certificates';

export default function Certificates() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen py-20 px-4 md:px-8">
      <Helmet>
        <title>{t('nav.certificates')} | Prathamesh Agalave</title>
        <meta name="description" content="View verified credentials and professional development achievements of Prathamesh Agalave." />
      </Helmet>

      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-slate-100">
            {t('certificates.title')}
          </h1>
          <p className="text-slate-400 max-w-xl mx-auto">
            Academic achievements and professional course completion badges.
          </p>
        </div>

        {/* Scalable empty state implementation conforming to PRD Section 67 */}
        {!certificatesData.hasCertificates ? (
          <div className="p-12 text-center rounded-2xl border border-dashed border-slate-800 bg-slate-900/10 space-y-4">
            <div className="mx-auto w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-slate-500 border border-slate-800">
              📜
            </div>
            <h3 className="text-lg font-semibold text-slate-300">Certificates will be added soon.</h3>
            <p className="text-sm text-slate-500 max-w-sm mx-auto">
              Currently compiling certifications for Python core automation and advanced database standards.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {certificatesData.items.map(cert => (
              <div key={cert.id} className="p-6 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-4">
                <h3 className="text-lg font-bold text-slate-100">{cert.title}</h3>
                <p className="text-sky-400 text-sm">{cert.issuer}</p>
                <div className="text-xs text-slate-500 font-mono space-y-1">
                  <div>Cred ID: {cert.credentialId}</div>
                  <div>Issued: {cert.issueDate}</div>
                </div>
                <div className="pt-4 flex gap-4">
                  <a href={cert.verifyURL} target="_blank" rel="noreferrer" className="text-xs font-semibold text-sky-400 hover:underline">
                    Verify Credential →
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
