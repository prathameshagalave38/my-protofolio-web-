import { createContext, useContext, useState, useEffect } from 'react';
import { translations } from '../data/translations';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    const savedLang = localStorage.getItem('prathamesh-portfolio-lang');
    if (savedLang === 'en' || savedLang === 'mr') {
      return savedLang;
    }
    // Check browser language or default to 'en'
    const browserLang = navigator.language || navigator.userLanguage;
    if (browserLang && browserLang.startsWith('mr')) {
      return 'mr';
    }
    return 'en';
  });

  useEffect(() => {
    localStorage.setItem('prathamesh-portfolio-lang', language);
  }, [language]);

  // Translate helper function t()
  const t = (key) => {
    const section = translations[language];
    if (!section) return key;
    return section[key] || translations['en'][key] || key;
  };

  const changeLanguage = (lang) => {
    if (lang === 'en' || lang === 'mr') {
      setLanguage(lang);
    }
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
