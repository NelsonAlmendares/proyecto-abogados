import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import translations from './translations';

const STORAGE_KEY = 'vp-lang';
const LanguageContext = createContext(null);

function initialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && translations[saved]) return saved;
  } catch {
    // storage unavailable (private mode) — fall through
  }
  return 'es';
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  // t('hero.title') → string (or array/object) for the current language
  const t = useCallback(
    (path) => path.split('.').reduce((node, key) => node?.[key], translations[lang]) ?? path,
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useI18n must be used inside <LanguageProvider>');
  return ctx;
}
