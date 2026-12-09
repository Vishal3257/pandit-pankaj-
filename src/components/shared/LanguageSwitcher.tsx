"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export function LanguageSwitcher() {
  const { locale, setLocale } = useLanguage();

  return (
    <div className="inline-flex items-center gap-1 rounded-xl border border-temple-gold bg-white p-1">
      <button
        type="button"
        onClick={() => setLocale("hi")}
        className={`rounded-lg px-2.5 py-1 font-hindi text-xs font-bold transition ${
          locale === "hi"
            ? "bg-temple-maroon text-white"
            : "text-temple-maroon hover:bg-[#FFF3D1]"
        }`}
      >
        हिन्दी
      </button>
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
          locale === "en"
            ? "bg-temple-maroon text-white"
            : "text-temple-maroon hover:bg-[#FFF3D1]"
        }`}
      >
        English
      </button>
    </div>
  );
}