import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type React from "react";
import type { ReactNode } from "react";

import { en, type Dict } from "./en";
import { gu } from "./gu";
import { hi } from "./hi";

export type Lang = "en" | "hi" | "gu";

export const LANGUAGES: { code: Lang; label: string; speech: string }[] = [
  { code: "en", label: "English", speech: "en-IN" },
  { code: "hi", label: "हिन्दी", speech: "hi-IN" },
  { code: "gu", label: "ગુજરાતી", speech: "gu-IN" },
];

const DICTS: Record<Lang, Dict> = { en, hi, gu };
const STORAGE_KEY = "sahkar-saathi-language";

function isLang(value: unknown): value is Lang {
  return value === "en" || value === "hi" || value === "gu";
}

interface LanguageValue {
  lang: Lang;
  speechLang: string;
  setLang: (lang: Lang) => void;
  t: Dict;
}

// Kept on globalThis so a live code update reuses the same context instead of
// creating a second one that the already-mounted provider does not feed.
const store = globalThis as { __sahkarLanguageContext?: React.Context<LanguageValue | null> };
const LanguageContext = (store.__sahkarLanguageContext ??= createContext<LanguageValue | null>(null));

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  // Restore the saved language after the page has loaded in the browser.
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLang(saved)) setLangState(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  }, []);

  const value = useMemo<LanguageValue>(
    () => ({
      lang,
      setLang,
      t: DICTS[lang],
      speechLang: LANGUAGES.find((l) => l.code === lang)?.speech ?? "en-IN",
    }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageValue {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage must be used inside LanguageProvider");
  return value;
}
