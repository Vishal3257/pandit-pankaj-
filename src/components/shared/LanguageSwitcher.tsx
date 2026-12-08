"use client";

import { useLanguage } from "@/context/LanguageContext";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      className="inline-flex items-center rounded-full border border-temple-border bg-temple-card p-0.5 text-xs font-semibold shadow-sm"
      role="group"
      aria-label="Language switcher"
    >
      <button
        type="button"
        onClick={() => setLocale("hi")}
        className={`rounded-full px-2.5 py-1 transition-colors ${
          locale === "hi"
            ? "bg-temple-saffron text-white"
            : "text-temple-maroon hover:bg-temple-surface"
        }`}
      >
        हिन्दी
      </button>
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={`rounded-full px-2.5 py-1 transition-colors ${
          locale === "en"
            ? "bg-temple-saffron text-white"
            : "text-temple-maroon hover:bg-temple-surface"
        }`}
      >
        English
      </button>
    </div>
  );
}