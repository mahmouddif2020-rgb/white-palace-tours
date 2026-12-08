import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'ar' | 'en';

interface LanguageContextValue {
  lang: Language;
  isRtl: boolean;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
}

const LANG_STORAGE_KEY = 'whitepalace_lang';

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    // An /en URL always wins, so a shared English link opens in English.
    try {
      const path = window.location.pathname.replace(/\/+$/, '');
      if (path === '/en' || path.endsWith('/en')) return 'en';
      if (path === '/ar' || path.endsWith('/ar')) return 'ar';
    } catch {
      // Ignore location access errors
    }
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'ar') {
        return saved;
      }
    } catch {
      // Ignore storage access errors
    }
    return 'ar';
  });

  const isRtl = lang === 'ar';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    let onFlights = false;
    try {
      onFlights = /^\/flights(\/|$)/.test(window.location.pathname);
    } catch {
      onFlights = false;
    }
    if (onFlights) {
      document.title = isRtl
        ? 'تذاكر طيران من القاهرة | وايت بالاس للسياحة'
        : 'Flight tickets from Cairo | White Palace Tours';
    } else {
      document.title = isRtl
        ? 'وايت بالاس للسياحة | حج وعمرة وتذاكر طيران وتأشيرات'
        : 'White Palace Tours | Hajj, Umrah, flight tickets and visas';
    }
  }, [lang, isRtl]);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, newLang);
    } catch {
      // Ignore storage write errors
    }
    try {
      // The flights page has its own path, so only the home page carries the /en/ segment.
      if (!/^\/flights(\/|$)/.test(window.location.pathname)) {
        const base = window.location.pathname.replace(/\/en\/?$/, '/').replace(/\/ar\/?$/, '/');
        const nextPath = newLang === 'en' ? `${base.replace(/\/$/, '')}/en/` : base;
        window.history.replaceState(
          null,
          '',
          nextPath + window.location.search + window.location.hash,
        );
      }
    } catch {
      // Ignore history errors
    }
  };

  const toggleLang = () => {
    setLang(lang === 'ar' ? 'en' : 'ar');
  };

  return (
    <LanguageContext.Provider value={{ lang, isRtl, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextValue => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
