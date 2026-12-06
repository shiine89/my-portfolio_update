'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'so';
/** A piece of copy in both languages. */
export type T = { en: string; so: string };

const STORAGE_KEY = 'lang';

type LangContext = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (copy: T) => string;
};

const Ctx = createContext<LangContext>({
  lang: 'en',
  setLang: () => {},
  t: (copy) => copy.en,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Starts as English so the server render and first client render match;
  // the saved choice is applied right after mount.
  const [lang, setLangState] = useState<Lang>('en');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'so') setLangState(saved);
    } catch {
      // Storage can be blocked (private mode); English is a fine fallback.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      // Ignore: the choice still applies for this visit.
    }
  }, []);

  const value = useMemo<LangContext>(() => ({ lang, setLang, t: (copy) => copy[lang] }), [lang, setLang]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);

export function LanguageToggle({ className = '' }: { className?: string }) {
  const { lang, setLang } = useLang();
  const options: Array<{ id: Lang; label: string; name: string }> = [
    { id: 'so', label: 'SO', name: 'Soomaali' },
    { id: 'en', label: 'EN', name: 'English' },
  ];
  return (
    <div
      role='group'
      aria-label='Language / Luqadda'
      className={`flex items-center rounded-full border border-cream/15 bg-cream/5 p-1 ${className}`}
    >
      {options.map((o) => (
        <button
          key={o.id}
          type='button'
          onClick={() => setLang(o.id)}
          aria-pressed={lang === o.id}
          title={o.name}
          className={`min-h-[32px] min-w-[40px] rounded-full px-3 text-xs font-bold tracking-wider transition-colors duration-200 ${
            lang === o.id ? 'bg-cream text-forest-900' : 'text-cream/70 hover:bg-cream/10 hover:text-cream'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
