﻿"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO, UI_LABELS } from "@/data/templeData";
import { HavanPricingCards } from "@/components/havan/HavanPricingCards";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

export default function ServicesPage() {
  const { locale, t } = useLanguage();
  const whatsappUrl = getWhatsAppBookingUrl(locale);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="rounded-3xl border-2 border-temple-gold bg-gradient-to-br from-[#FFFDF7] via-[#FFF6DC] to-[#FFEAB8] p-6 text-center shadow-xs sm:p-8">
        <p className="font-hindi text-xs font-bold text-temple-saffron-dark sm:text-sm">
          {t(UI_LABELS.jaiMataDi)} • {t(PANDIT_INFO.templeName)}
        </p>
        <h1 className="mt-2 font-hindi text-2xl font-bold text-temple-maroon sm:text-4xl">
          {t({
            hi: "पूजा एवं हवन सेवाएँ",
            en: "Puja & Havan Services",
          })}
        </h1>
        <p className="mx-auto mt-2 max-w-2xl font-hindi text-xs text-temple-text/85 sm:text-base">
          {t({
            hi: "नलखेड़ा में माँ बगलामुखी पूजा, सामान्य हवन, विशेष हवन, 41 औषधीय हवन, लाल मिर्च तांत्रोक्त हवन एवं ललिता त्रिपुरसुंदरी महाविशेष हवन की विस्तृत जानकारी।",
            en: "Details for Maa Baglamukhi Puja, Samanya Havan, Vishesh Havan, 41 Herbs Havan, Lal Mirch Tantrokt Havan, and Lalita Tripurasundari Mahavishesh Havan in Nalkheda.",
          })}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl bg-temple-whatsapp px-5 py-2.5 font-hindi text-xs font-bold text-white shadow-2xs transition hover:brightness-95 sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>{t(UI_LABELS.whatsappConnect)}</span>
          </a>

          <a
            href={`tel:${PANDIT_INFO.primaryPhone}`}
            className="inline-flex items-center gap-1.5 rounded-2xl border-2 border-temple-saffron bg-white px-5 py-2.5 font-hindi text-xs font-bold text-temple-maroon transition hover:bg-temple-surface sm:text-sm"
          >
            <span>📞</span>
            <span>{t(UI_LABELS.callNow)}</span>
          </a>
        </div>
      </div>

      <section className="mt-8">
        <HavanPricingCards />
      </section>
    </main>
  );
}