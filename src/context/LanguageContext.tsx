import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Lang = 'el' | 'en';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  isEn: boolean;
}

const STORAGE_KEY = 'arnaia-cern-lang';
const SCROLL_KEY = 'arnaia-cern-scroll';

function getInitialLang(): Lang {
  if (typeof window === 'undefined') return 'el';
  const param = new URLSearchParams(window.location.search).get('lang');
  if (param === 'en' || param === 'el') return param;
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === 'en' ? 'en' : 'el';
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'el',
  setLang: () => {},
  isEn: false,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(getInitialLang);

  const setLang = (next: Lang) => {
    if (next === lang) return;
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      window.sessionStorage.setItem(SCROLL_KEY, String(window.scrollY));
    } catch {
      // Ignore storage errors in private browsing
    }

    // Google Maps JS API locks its tile language at initial script load;
    // reload once while preserving scroll position so map labels switch cleanly.
    const url = new URL(window.location.href);
    url.searchParams.set('lang', next);
    window.location.replace(url.toString());
  };

  useEffect(() => {
    try {
      const savedY = window.sessionStorage.getItem(SCROLL_KEY);
      if (savedY !== null) {
        window.sessionStorage.removeItem(SCROLL_KEY);
        const y = Number(savedY);
        if (!Number.isNaN(y) && y > 0) {
          requestAnimationFrame(() => window.scrollTo({ top: y, behavior: 'instant' }));
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'en'
        ? 'Arnaia High School — CERN & Alps 2027'
        : 'Γυμνάσιο Αρναίας — CERN & Άλπεις 2027';
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, isEn: lang === 'en' }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
