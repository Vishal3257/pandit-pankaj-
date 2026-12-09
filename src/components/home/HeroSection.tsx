"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO, UI_LABELS } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

export function HeroSection() {
  const { locale, t } = useLanguage();

  return (
    <section className="relative mx-auto mt-4 max-w-7xl px-4 sm:mt-6 sm:px-6">
      <div className="overflow-hidden rounded-3xl border-2 border-temple-gold bg-gradient-to-br from-[#FFFDF7] via-[#FFF6DC] to-[#FFEAB8] p-5 shadow-sm sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Left Content */}
          <div className="lg:col-span-7">
            <p className="inline-block rounded-full border border-temple-gold bg-white/90 px-4 py-1 font-hindi text-xs font-bold text-temple-saffron-dark sm:text-sm">
              {t(UI_LABELS.jaiMataDi)} • {t(PANDIT_INFO.templeName)}
            </p>

            <h1 className="mt-4 font-hindi text-2xl font-bold leading-snug text-temple-maroon sm:text-4xl lg:text-[42px]">
              {t({
                hi: "वैदिक विधि-विधान से माँ बगलामुखी पूजा, हवन एवं विशेष अनुष्ठान",
                en: "Traditional Vedic Baglamukhi Puja, Havan & Special Rituals",
              })}
            </h1>

            <p className="mt-3 font-hindi text-sm leading-relaxed text-temple-text/90 sm:text-base">
              {t({
                hi: "नलखेड़ा (जिला आगर मालवा, मध्य प्रदेश) स्थित पवित्र माँ बगलामुखी मंदिर में पंडित पंकज शर्मा द्वारा शास्त्रोक्त विधि से पूजा, हवन, जड़ी-बूटी अनुष्ठान एवं शुभ मुहूर्त मार्गदर्शन।",
                en: "Authentic Vedic puja, havan, herbal rituals, and muhurat guidance by Pandit Pankaj Sharma at Maa Baglamukhi Temple, Nalkheda (Dist. Agar Malwa, M.P.).",
              })}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-5 py-3 font-hindi text-sm font-bold text-white shadow-sm transition hover:brightness-95"
              >
                <span>🪔</span>
                <span>
                  {t({
                    hi: "पूजा एवं हवन देखें",
                    en: "Explore Puja & Havan",
                  })}
                </span>
              </Link>

              <a
                href={getWhatsAppBookingUrl(locale)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-temple-saffron bg-white px-5 py-3 font-hindi text-sm font-bold text-temple-maroon transition hover:bg-temple-surface"
              >
                <WhatsAppIcon className="h-4 w-4 text-temple-whatsapp" />
                <span>{t(UI_LABELS.whatsappConnect)}</span>
              </a>

              <a
                href={`tel:${PANDIT_INFO.primaryPhone}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-temple-border bg-white/90 px-4 py-3 font-hindi text-sm font-bold text-temple-maroon transition hover:bg-temple-surface"
              >
                <span>📞</span>
                <span>{t(UI_LABELS.callNow)}</span>
              </a>
            </div>
          </div>

          {/* Right Mandir Image */}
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
    </section>
  );
}