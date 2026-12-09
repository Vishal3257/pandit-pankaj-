"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO, UI_LABELS } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

export function AboutPreview() {
  const { locale, t } = useLanguage();
  const whatsappUrl = getWhatsAppBookingUrl(locale);

  return (
    <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6">
      <div className="overflow-hidden rounded-3xl border-2 border-temple-gold bg-temple-card p-6 shadow-xs sm:p-8">
        <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="overflow-hidden rounded-2xl border-2 border-temple-gold bg-white shadow-xs">
              <img
                src="/media/mandir/mandir-banner.jpg"
                alt={t(PANDIT_INFO.name)}
                className="h-60 w-full object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-8">
            <p className="font-hindi text-xs font-bold text-temple-saffron-dark sm:text-sm">
              {t(UI_LABELS.jaiMataDi)} • {t(PANDIT_INFO.location)}
            </p>

            <h2 className="mt-1 font-hindi text-2xl font-bold text-temple-maroon sm:text-3xl">
              {t(PANDIT_INFO.name)}
            </h2>

            <p className="mt-3 font-hindi text-sm leading-relaxed text-temple-text/90 sm:text-base">
              {t({
                hi: "नलखेड़ा स्थित माँ बगलामुखी धाम में वैदिक परंपरा, शुद्ध संकल्प एवं शास्त्रोक्त विधि से पूजा, हवन तथा जड़ी-बूटी अनुष्ठान संपन्न कराए जाते हैं। अपनी आवश्यकता एवं समय के अनुसार उचित अनुष्ठान या परामर्श हेतु संपर्क करें।",
                en: "Vedic rituals, pure sankalp, and scriptural puja, havan, and herbal ceremonies are performed at Maa Baglamukhi Dham in Nalkheda. Reach out for guidance or ritual details.",
              })}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                href="/about"
                className="rounded-2xl bg-temple-maroon px-5 py-2.5 font-hindi text-xs font-bold text-white transition hover:brightness-110 sm:text-sm"
              >
                {t({ hi: "पंडित जी के बारे में जानें", en: "About Pandit Ji" })}
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-temple-saffron bg-white px-5 py-2.5 font-hindi text-xs font-bold text-temple-maroon transition hover:bg-temple-surface sm:text-sm"
              >
                <WhatsAppIcon className="h-4 w-4 text-temple-whatsapp" />
                <span>{t(UI_LABELS.whatsappConnect)}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}