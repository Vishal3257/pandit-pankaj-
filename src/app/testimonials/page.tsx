"use client";

import React, { useState } from "react";
import { LocalizedString, useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO, UI_LABELS } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

interface DevoteeReview {
  id: string;
  initials: string;
  name: LocalizedString;
  city: LocalizedString;
  quote: LocalizedString;
}

const DEVOTEE_REVIEWS: DevoteeReview[] = [
  {
    id: "rev-1",
    initials: "AS",
    name: { hi: "Amit Sharma", en: "Amit Sharma" },
    city: { hi: "कोटा", en: "Kota" },
    quote: {
      hi: "“माँ बगलामुखी मंदिर में पूजा कराना एक अद्भुत अनुभव रहा। पंडित जी की सेवा और मार्गदर्शन बहुत ही श्रेष्ठ है।”",
      en: "“Performing Puja at Maa Baglamukhi Temple was a deeply uplifting experience. Pandit Ji's guidance is truly dedicated.”",
    },
  },
  {
    id: "rev-2",
    initials: "PM",
    name: { hi: "Priya Meena", en: "Priya Meena" },
    city: { hi: "नलखेड़ा", en: "Nalkheda" },
    quote: {
      hi: "“हवन और अनुष्ठान के दौरान सकारात्मक ऊर्जा और शांति का अनुभव हुआ। मार्गदर्शन अत्यंत स्पष्ट और श्रद्धापूर्ण रहा।”",
      en: "“We felt calm and positive energy throughout the Havan and ritual. Every step was explained with devotion.”",
    },
  },
  {
    id: "rev-3",
    initials: "RV",
    name: { hi: "Rahul Verma", en: "Rahul Verma" },
    city: { hi: "उज्जैन", en: "Ujjain" },
    quote: {
      hi: "“बुकिंग से लेकर संकल्प और पूर्णाहुति तक पूरी व्यवस्था बहुत सहज और पारदर्शी रही। सभी श्रद्धालुओं के लिए उत्तम सेवा है।”",
      en: "“From booking to Sankalp and Purnahuti, everything was smooth, clear, and well-organized.”",
    },
  },
  {
    id: "rev-4",
    initials: "NJ",
    name: { hi: "Neha Joshi", en: "Neha Joshi" },
    city: { hi: "इंदौर", en: "Indore" },
    quote: {
      hi: "“बगलामुखी पूजन के बाद मन में विश्वास और सकारात्मकता का अनुभव हुआ। पंडित पंकज शर्मा जी का हृदय से आभार।”",
      en: "“After the Baglamukhi puja, we felt renewed peace and positivity. Heartfelt gratitude to Pandit Pankaj Sharma Ji.”",
    },
  },
  {
    id: "rev-5",
    initials: "SP",
    name: { hi: "Sandeep Patidar", en: "Sandeep Patidar" },
    city: { hi: "देवास", en: "Dewas" },
    quote: {
      hi: "“बहुत ही अनुभवी और विद्वान पंडित जी हैं। उनकी पूजा व हवन विधि से मन को शांति और आस्था मिलती है।”",
      en: "“Very knowledgeable and experienced Pandit Ji. The Vedic chanting brings peace and devotion.”",
    },
  },
  {
    id: "rev-6",
    initials: "RS",
    name: { hi: "Ritu Sharma", en: "Ritu Sharma" },
    city: { hi: "भोपाल", en: "Bhopal" },
    quote: {
      hi: "“नलखेड़ा धाम का वातावरण और पंडित जी की वैदिक सेवा दोनों ही अत्यंत पावन हैं। परिवार सहित दर्शन व पूजन श्रेष्ठ रहा।”",
      en: "“The sacred atmosphere of Nalkheda and Pandit Ji's guidance made our family visit truly memorable.”",
    },
  },
];

function SafeMandirHeroImg({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FFE5A8] via-[#FFF4DC] to-[#FFD275] p-4 text-center text-temple-maroon ${className}`}
      >
        <span className="font-hindi text-2xl font-bold text-temple-saffron-dark">
          ॐ माँ बगलामुखी
        </span>
        <span className="mt-1 text-xs font-semibold">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function TestimonialsPage() {
  const { locale, t } = useLanguage();

  return (
    <div className="w-full max-w-full overflow-x-hidden bg-temple-bg">
      {/* 1. REFERENCE-INSPIRED HERO BANNER */}
      <section className="relative overflow-hidden border-b-2 border-temple-gold bg-gradient-to-r from-[#FFFDF7] via-[#FFF6DC] to-[#FFE7B0] py-7 sm:py-12">
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-12">
          <div className="text-center lg:col-span-7 lg:text-left">
            <p className="font-hindi text-xs font-bold text-temple-saffron-dark sm:text-sm">
              {t({
                hi: "— ॥ भक्तों के अनुभव ॥ —",
                en: "— || Devotee Testimonials || —",
              })}
            </p>

            <h1 className="mt-1 font-hindi text-3xl font-bold leading-normal text-temple-maroon sm:text-5xl">
              {t({
                hi: "भक्तों के अनुभव",
                en: "Testimonials",
              })}
            </h1>

            <p className="mt-1.5 font-hindi text-xs font-bold leading-relaxed text-temple-text/90 sm:text-base">
              {t({
                hi: "हमारे भक्तों के अनुभव और विश्वास ही हमारी सेवा की सच्ची पहचान हैं।",
                en: "Devotees' faith and experiences are the true reflection of our Vedic service.",
              })}
            </p>

            <div className="mt-4 inline-flex items-center rounded-full border border-temple-gold bg-white/95 px-4 py-1.5 text-xs font-bold text-temple-maroon shadow-2xs sm:text-sm">
              <span>
                {t({
                  hi: "“माँ बगलामुखी की कृपा से ही हमें यह सेवा करने की शक्ति मिलती है।”",
                  en: "“By Maa Baglamukhi's grace alone do we receive the strength for this service.”",
                })}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border-2 border-temple-gold bg-white shadow-md">
              <SafeMandirHeroImg
                src={PANDIT_INFO.media.mandirBanner}
                alt={t(PANDIT_INFO.templeName)}
                className="h-52 w-full object-cover object-center saturate-110 contrast-105 sm:h-64"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#5C1D0C]/80 via-[#5C1D0C]/30 to-transparent px-4 py-2 text-left">
                <p className="font-hindi text-xs font-bold text-[#FFE59E] sm:text-sm">
                  {t(PANDIT_INFO.templeName)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-3 py-8 sm:px-6 sm:py-10">
        {/* 2. TRUST STATS BAR */}
        <section className="grid grid-cols-1 gap-3 rounded-3xl border-2 border-temple-gold bg-temple-surface p-4 text-center shadow-2xs sm:grid-cols-3 sm:gap-4 sm:p-6">
          <div className="rounded-2xl border border-temple-border bg-temple-card p-4">
            <p className="font-hindi text-2xl font-bold text-temple-maroon sm:text-4xl">
              4.9 / 5
            </p>
            <p className="mt-1 text-xs font-bold text-temple-saffron">
              ★★★★★
            </p>
            <p className="mt-1 text-xs font-semibold text-temple-text/80 sm:text-sm">
              {t({ hi: "भक्तों की रेटिंग", en: "Devotee Rating" })}
            </p>
          </div>

          <div className="rounded-2xl border border-temple-border bg-temple-card p-4">
            <p className="font-hindi text-2xl font-bold text-temple-maroon sm:text-4xl">
              98%
            </p>
            <p className="mt-1 text-xs font-bold text-temple-saffron-dark">
              🪷 {t({ hi: "श्रद्धा व संतुष्टि", en: "Faith & Care" })}
            </p>
            <p className="mt-1 text-xs font-semibold text-temple-text/80 sm:text-sm">
              {t({ hi: "भक्तों की संतुष्टि", en: "Devotee Satisfaction" })}
            </p>
          </div>

          <div className="rounded-2xl border border-temple-border bg-temple-card p-4">
            <p className="font-hindi text-2xl font-bold text-temple-maroon sm:text-4xl">
              1,250+
            </p>
            <p className="mt-1 text-xs font-bold text-temple-saffron-dark">
              🙏 {t({ hi: "पूजा व हवन सेवा", en: "Puja & Havan" })}
            </p>
            <p className="mt-1 text-xs font-semibold text-temple-text/80 sm:text-sm">
              {t({ hi: "संतुष्ट श्रद्धालु", en: "Happy Devotees" })}
            </p>
          </div>
        </section>

        {/* 3. DEVOTEE REVIEWS GRID (6 CARDS) */}
        <section className="mt-12">
          <div className="flex items-center justify-center gap-2 text-center sm:gap-3">
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
            <span className="text-temple-saffron">🪷</span>
            <h2 className="font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-3xl">
              {t({ hi: "॥ भक्तों की राय ॥", en: "|| Words from Devotees ||" })}
            </h2>
            <span className="text-temple-saffron">🪷</span>
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DEVOTEE_REVIEWS.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border-2 border-temple-border bg-temple-card p-5 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-temple-gold hover:shadow-md"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-2 border-temple-gold bg-gradient-to-br from-temple-saffron to-temple-gold font-hindi text-sm font-bold text-white shadow-2xs">
                      {item.initials}
                    </div>
                    <div>
                      <h3 className="font-hindi text-base font-bold text-temple-maroon sm:text-lg">
                        {t(item.name)}
                      </h3>
                      <p className="text-xs font-semibold text-temple-saffron-dark">
                        📍 {t(item.city)}
                      </p>
                    </div>
                  </div>

                  <p className="mt-2.5 text-xs font-bold text-temple-saffron sm:text-sm">
                    ★★★★★
                  </p>

                  <p className="mt-2.5 text-xs leading-relaxed text-temple-text/90 sm:text-sm">
                    {t(item.quote)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. SHARE EXPERIENCE GOLDEN CTA SECTION */}
        <section className="mt-12 rounded-3xl border-2 border-temple-gold bg-gradient-to-r from-[#FFF3D1] via-[#FFF9EA] to-[#FFE9BA] p-5 text-center shadow-xs sm:flex sm:items-center sm:justify-between sm:px-8 sm:py-6 sm:text-left">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:text-left">
            <span className="text-3xl">🙏</span>
            <div>
              <h2 className="font-hindi text-lg font-bold text-temple-maroon sm:text-2xl">
                {t({
                  hi: "आपका अनुभव भी हमारे लिए महत्वपूर्ण है!",
                  en: "Your Experience Matters to Us!",
                })}
              </h2>
              <p className="mt-0.5 text-xs font-medium text-temple-text/85 sm:text-sm">
                {t({
                  hi: "यदि आपने हमारी सेवा का लाभ लिया है, तो कृपया अपना अनुभव साझा करें।",
                  en: "If you have taken part in our Puja or Havan service, feel free to share your feedback.",
                })}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 sm:mt-0">
            <a
              href={getWhatsAppBookingUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:brightness-95 sm:text-sm"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>
                {t({
                  hi: "WhatsApp पर अनुभव साझा करें →",
                  en: "Share on WhatsApp →",
                })}
              </span>
            </a>

            <a
              href={`tel:${PANDIT_INFO.primaryPhone}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-temple-saffron bg-white px-4 py-2.5 text-xs font-bold text-temple-maroon transition hover:bg-temple-card sm:text-sm"
            >
              <span>📞</span>
              <span>{t(UI_LABELS.callNow)}</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}