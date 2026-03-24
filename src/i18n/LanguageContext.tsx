import React, { createContext, useContext, useState, useCallback } from 'react';
import { Language, translations, TranslationKeys } from './translations';

type DeepStringRecord = { [key: string]: string | DeepStringRecord };

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations.en;
  langPrefix: string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const stored = localStorage.getItem('preferred-language');
    if (stored && ['en', 'bg', 'ru', 'it', 'de', 'es'].includes(stored)) {
      return stored as Language;
    }
    return 'en';
  });

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('preferred-language', lang);
    document.documentElement.lang = lang;
  }, []);

  const t = translations[language];
  const langPrefix = language === 'en' ? '' : `/${language}`;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, langPrefix }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
