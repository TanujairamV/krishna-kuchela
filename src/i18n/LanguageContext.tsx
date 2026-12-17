import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { translations } from './translations';
import type { TranslationKey } from './translations';

export type Language = 'en' | 'ta';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: TranslationKey, values?: Record<string, string | number>) => string;
}

const LANGUAGE_STORAGE_KEY = 'kkk_language';
const LanguageContext = createContext<LanguageContextValue | null>(null);

function getStoredLanguage(): Language {
  try {
    return window.localStorage.getItem(LANGUAGE_STORAGE_KEY) === 'ta' ? 'ta' : 'en';
  } catch {
    return 'en';
  }
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(getStoredLanguage);

  const setLang = useCallback((nextLang: Language) => {
    setLangState(nextLang);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLang);
    } catch {
      // Language switching still works when storage is unavailable.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = translations.pageTitle[lang];
  }, [lang]);

  const t = useCallback(
    (key: TranslationKey, values: Record<string, string | number> = {}) => {
      const localized = translations[key][lang];
      return localized.replace(/\{\{(\w+)\}\}/g, (_, name: string) =>
        String(values[name] ?? '')
      );
    },
    [lang]
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
