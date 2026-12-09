"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO, UI_LABELS } from "@/data/templeData";

export function TopBar() {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div className="w-full border-b border-temple-border bg-[#FFF6DC] text-temple-maroon">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6">
        <p className="truncate font-hindi text-[11px] font-bold sm:text-xs">
          {t(UI_LABELS.mantraStrip[0])} • {t(PANDIT_INFO.location)}
        </p>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setLocale("hi")}
            className={`rounded-lg px-2.5 py-0.5 font-hindi text-xs font-bold transition ${
              locale === "hi"
                ? "bg-temple-maroon text-white"
                : "bg-white text-temple-maroon hover:bg-[#FFF3D1]"
            }`}
          >
            हिन्दी
          </button>
          <button
            type="button"
            onClick={() => setLocale("en")}
            className={`rounded-lg px-2.5 py-0.5 text-xs font-bold transition ${
              locale === "en"
                ? "bg-temple-maroon text-white"
                : "bg-white text-temple-maroon hover:bg-[#FFF3D1]"
            }`}
          >
            English
          </button>
        </div>
      </div>
    </div>
  );
}