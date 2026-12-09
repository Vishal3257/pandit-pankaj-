"use client";

import React, { createContext, useContext, useState } from "react";

export type Locale = "hi" | "en";

export interface LocalizedString {
  hi: string;
  en: string;
}

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (value: LocalizedString | string) => string;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(
  undefined
);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>("hi");

  const t = (value: LocalizedString | string): string => {
    if (typeof value === "string") return value;
    return value[locale] || value.hi || value.en || "";
  };

  return (
    <LanguageContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}