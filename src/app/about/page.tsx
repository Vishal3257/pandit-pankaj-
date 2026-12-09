﻿"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { EIGHT_SANKALP, PANDIT_INFO, UI_LABELS } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

export default function AboutPage() {
  const { locale, t } = useLanguage();
  const whatsappUrl = getWhatsAppBookingUrl(locale);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="overflow-hidden rounded-3xl border-2 border-temple-gold bg-gradient-to-br from-[#FFFDF7] via-[#FFF6DC] to-[#FFEAB8] p-6 shadow-xs sm:p-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="inline-block rounded-full border border-temple-gold bg-white/90 px-4 py-1 font-hindi text-xs font-bold text-temple-saffron-dark sm:text-sm">
              {t(UI_LABELS.jaiMataDi)} • {t(PANDIT_INFO.location)}
            </p>

            <h1 className="mt-3 font-hindi text-2xl font-bold leading-snug text-temple-maroon sm:text-4xl">
              {t(PANDIT_INFO.name)}
            </h1>

            <p className="mt-2 font-hindi text-sm font-semibold text-temple-saffron-dark sm:text-base">
              {t(PANDIT_INFO.templeName)}
            </p>

            <p className="mt-3 font-hindi text-sm leading-relaxed text-temple-text/90 sm:text-base">
              {t({
                hi: "नलखेड़ा (जिला आगर मालवा, मध्य प्रदेश) स्थित माँ बगलामुखी धाम में वैदिक परंपरा, शुद्ध संकल्प एवं शास्त्रोक्त विधि से पूजा, हवन तथा जड़ी-बूटी अनुष्ठान संपन्न कराए जाते हैं। श्रद्धालुओं को विधि, समय एवं संकल्प से जुड़ा स्पष्ट मार्गदर्शन प्रदान किया जाता है।",
                en: "Traditional Vedic puja, havan, and herbal rituals are performed with pure sankalp and scriptural discipline at Maa Baglamukhi Dham in Nalkheda (Dist. Agar Malwa, M.P.).",
              })}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/services"
                className="rounded-2xl bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-5 py-3 font-hindi text-xs font-bold text-white shadow-sm transition hover:brightness-95 sm:text-sm"
              >
                {t({ hi: "पूजा एवं हवन देखें", en: "Explore Puja & Havan" })}
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-temple-saffron bg-white px-5 py-3 font-hindi text-xs font-bold text-temple-maroon transition hover:bg-temple-surface sm:text-sm"
              >
                <WhatsAppIcon className="h-4 w-4 text-temple-whatsapp" />
                <span>{t(UI_LABELS.whatsappConnect)}</span>
              </a>

              <a
                href={`tel:${PANDIT_INFO.primaryPhone}`}
                className="inline-flex items-center gap-1.5 rounded-2xl border border-temple-border bg-white/90 px-4 py-3 font-hindi text-xs font-bold text-temple-maroon transition hover:bg-temple-surface sm:text-sm"
              >
                <span>📞</span>
                <span>{t(UI_LABELS.callNow)}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border-2 border-temple-gold bg-white shadow-md">
              <img
                src="/media/mandir/mandir-banner.jpg"
                alt={t(PANDIT_INFO.name)}
                className="h-64 w-full object-cover sm:h-80"
              />
            </div>
          </div>
        </div>
      </div>

      <section className="mt-10">
        <div className="mb-6 text-center">
          <h2 className="font-hindi text-2xl font-bold text-temple-maroon sm:text-3xl">
            {t({ hi: "प्रमुख संकल्प क्षेत्र", en: "Key Sankalp Areas" })}
          </h2>
          <p className="mt-1 font-hindi text-xs text-temple-text/80 sm:text-sm">
            {t({
              hi: "श्रद्धालुओं की आवश्यकता एवं विधि के अनुसार किए जाने वाले संकल्प",
              en: "Traditional sankalp areas guided according to devotional intent",
            })}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {EIGHT_SANKALP.map((item, idx: number) => (
            <div
              key={idx}
              className="rounded-3xl border-2 border-temple-gold bg-temple-card p-5 shadow-xs"
            >
              <h3 className="font-hindi text-lg font-bold text-temple-maroon">
                {t(item.title)}
              </h3>
              <p className="mt-2 font-hindi text-xs leading-relaxed text-temple-text/85 sm:text-sm">
                {t(item.description)}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}