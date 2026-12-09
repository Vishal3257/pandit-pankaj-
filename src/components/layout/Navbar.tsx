﻿"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import { NAV_ITEMS, PANDIT_INFO, UI_LABELS } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

export function Navbar() {
  const pathname = usePathname();
  const { locale, setLocale, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const whatsappUrl = getWhatsAppBookingUrl(locale);

  return (
    <header className="sticky top-0 z-40 w-full border-b-2 border-temple-gold bg-[#FFFDF7]/95 backdrop-blur-xs">
      {/* Top Mantra & Language Bar */}
      <div className="border-b border-temple-border bg-[#FFF6DC]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6">
          <p className="truncate font-hindi text-[11px] font-bold text-temple-maroon sm:text-xs">
            {t(UI_LABELS.mantraStrip[0])}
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

      {/* Main Nav */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex flex-col">
          <span className="font-hindi text-lg font-bold leading-tight text-temple-maroon sm:text-xl">
            {t(PANDIT_INFO.name)}
          </span>
          <span className="font-hindi text-[11px] font-medium text-temple-text/80 sm:text-xs">
            {t(PANDIT_INFO.templeName)}
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-xl px-3 py-2 font-hindi text-sm font-bold transition ${
                  isActive
                    ? "bg-temple-maroon text-white"
                    : "text-temple-maroon hover:bg-[#FFF3D1]"
                }`}
              >
                {t(item.label)}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-xl bg-temple-whatsapp px-3.5 py-2 font-hindi text-xs font-bold text-white shadow-2xs transition hover:brightness-95 sm:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>{t(UI_LABELS.whatsappConnect)}</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="inline-flex items-center justify-center rounded-xl border border-temple-gold bg-white p-2 text-temple-maroon lg:hidden"
          >
            <span className="text-base font-bold">{menuOpen ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="border-t border-temple-border bg-[#FFFDF7] px-4 py-3 lg:hidden">
          <div className="mb-3 flex items-center justify-between rounded-xl border border-temple-border bg-[#FFF6DC] px-3 py-2">
            <span className="font-hindi text-xs font-bold text-temple-maroon">
              {t({ hi: "भाषा / Language:", en: "Language / भाषा:" })}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setLocale("hi")}
                className={`rounded-lg px-2.5 py-1 font-hindi text-xs font-bold ${
                  locale === "hi"
                    ? "bg-temple-maroon text-white"
                    : "bg-white text-temple-maroon"
                }`}
              >
                हिन्दी
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold ${
                  locale === "en"
                    ? "bg-temple-maroon text-white"
                    : "bg-white text-temple-maroon"
                }`}
              >
                English
              </button>
            </div>
          </div>

          <nav className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`rounded-xl px-3 py-2 font-hindi text-sm font-bold ${
                    isActive
                      ? "bg-temple-saffron text-white"
                      : "text-temple-maroon hover:bg-[#FFF3D1]"
                  }`}
                >
                  {t(item.label)}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}