"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Locale = "hi" | "en";

export interface LocalizedString {
  hi: string;
  en: string;
}

interface LanguageContextType {
  locale: Locale;
  setLocale: (lang: Locale) => void;
  toggleLocale: () => void;
  t: (text: LocalizedString) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("hi");

  useEffect(() => {
    const saved = window.localStorage.getItem("nalkheda_lang") as Locale | null;
    if (saved === "hi" || saved === "en") {
      setLocaleState(saved);
      document.documentElement.lang = saved;
    } else {
      document.documentElement.lang = "hi";
    }
  }, []);

  const setLocale = (lang: Locale) => {
    setLocaleState(lang);
    window.localStorage.setItem("nalkheda_lang", lang);
    document.documentElement.lang = lang;
  };

  const toggleLocale = () => {
    setLocale(locale === "hi" ? "en" : "hi");
  };

  const t = (text: LocalizedString) => text[locale];

  return (
    <LanguageContext.Provider value={{ locale, setLocale, toggleLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return ctx;
}