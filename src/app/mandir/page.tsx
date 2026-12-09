﻿"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO, UI_LABELS } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

export default function MandirPage() {
  const { locale, t } = useLanguage();
  const whatsappUrl = getWhatsAppBookingUrl(locale);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="overflow-hidden rounded-3xl border-2 border-temple-gold bg-gradient-to-br from-[#FFFDF7] via-[#FFF6DC] to-[#FFEAB8] p-6 shadow-sm sm:p-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="inline-block rounded-full border border-temple-gold bg-white/90 px-4 py-1 font-hindi text-xs font-bold text-temple-saffron-dark sm:text-sm">
              {t(UI_LABELS.jaiMataDi)} • {t(PANDIT_INFO.location)}
            </p>

            <h1 className="mt-3 font-hindi text-2xl font-bold leading-snug text-temple-maroon sm:text-4xl">
              {t(PANDIT_INFO.templeName)}
            </h1>

            <p className="mt-3 font-hindi text-sm leading-relaxed text-temple-text/90 sm:text-base">
              {t({
                hi: "नलखेड़ा (जिला आगर मालवा, मध्य प्रदेश) स्थित माँ बगलामुखी मंदिर प्राचीन सिद्ध शक्तिपीठों में विशेष महत्व रखता है। यहाँ देश-विदेश से श्रद्धालु दर्शन, वैदिक हवन एवं विशेष अनुष्ठानों के लिए पधारते हैं।",
                en: "Located in Nalkheda (Dist. Agar Malwa, Madhya Pradesh), Maa Baglamukhi Temple holds deep spiritual significance where devotees visit for darshan, Vedic havans, and sacred rituals.",
              })}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/services"
                className="rounded-2xl bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-5 py-3 font-hindi text-xs font-bold text-white shadow-sm transition hover:brightness-95 sm:text-sm"
              >
                {t({ hi: "हवन व पूजा सेवाएँ", en: "Puja & Havan Services" })}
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
                alt={t(PANDIT_INFO.templeName)}
                className="h-64 w-full object-cover sm:h-80"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="rounded-3xl border-2 border-temple-gold bg-temple-card p-6 shadow-xs">
          <h2 className="font-hindi text-xl font-bold text-temple-maroon">
            {t({ hi: "दर्शन एवं अनुष्ठान मार्गदर्शन", en: "Darshan & Ritual Guidance" })}
          </h2>
          <p className="mt-2 font-hindi text-sm leading-relaxed text-temple-text/85">
            {t({
              hi: "अनुष्ठान की तिथि, समय एवं आवश्यक सामग्री से जुड़ी सही जानकारी के लिए पंडित पंकज शर्मा जी से कॉल या WhatsApp के माध्यम से संपर्क करें।",
              en: "Contact Pandit Pankaj Sharma by call or WhatsApp for guidance on ritual dates, timings, and preparations.",
            })}
          </p>
          <p className="mt-3 font-hindi text-sm font-bold text-temple-maroon">
            {t(PANDIT_INFO.name)} • {PANDIT_INFO.displayPrimaryPhone}
          </p>
        </div>

        <div className="rounded-3xl border-2 border-temple-gold bg-temple-card p-6 shadow-xs">
          <h2 className="font-hindi text-xl font-bold text-temple-maroon">
            {t({ hi: "स्थान व पता", en: "Location & Address" })}
          </h2>
          <p className="mt-2 font-hindi text-sm leading-relaxed text-temple-text/85">
            {t({
              hi: "माँ बगलामुखी मंदिर परिसर, नलखेड़ा, जिला आगर मालवा, मध्य प्रदेश।",
              en: "Maa Baglamukhi Temple Area, Nalkheda, District Agar Malwa, Madhya Pradesh.",
            })}
          </p>
          <div className="mt-4">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-xl border border-temple-saffron bg-white px-4 py-2 font-hindi text-xs font-bold text-temple-maroon transition hover:bg-temple-surface sm:text-sm"
            >
              {t({ hi: "संपर्क पृष्ठ पर जाएँ", en: "Go to Contact Page" })}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}