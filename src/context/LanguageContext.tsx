import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, translations, TranslationSchema } from '../data/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: TranslationSchema;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const storedLang = localStorage.getItem('campusconnect_lang');
    if (storedLang === 'ka' || storedLang === 'en') {
      setLanguageState(storedLang as Language);
    } else {
      // Default to Georgian if browser language or location suggests, or standard English
      const browserLang = navigator.language;
      if (browserLang.startsWith('ka')) {
        setLanguageState('ka');
      }
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('campusconnect_lang', lang);
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
