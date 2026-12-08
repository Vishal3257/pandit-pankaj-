"use client";

import React, { useState } from "react";
import { LocalizedString, useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO, UI_LABELS } from "@/data/templeData";
import { HavanPricingCards } from "@/components/havan/HavanPricingCards";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

interface PujaCardItem {
  id: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  image: string;
  whatsappText: LocalizedString;
}

const EIGHT_PUJA_SERVICES: PujaCardItem[] = [
  {
    id: "baglamukhi-puja",
    title: { hi: "बगलामुखी पूजा", en: "Baglamukhi Puja" },
    subtitle: {
      hi: "शत्रु नाश, विजय और संकट निवारण के लिए।",
      en: "For victory, strength & obstacle relief.",
    },
    image: "/media/services/mata-baglamukhi.jpg",
    whatsappText: {
      hi: "नमस्ते पंडित जी, मुझे बगलामुखी पूजा के बारे में जानकारी व बुकिंग चाहिए।",
      en: "Namaste Pandit Ji, I need details and booking for Baglamukhi Puja.",
    },
  },
  {
    id: "havan-yagya",
    title: { hi: "हवन एवं यज्ञ", en: "Havan & Yagya" },
    subtitle: {
      hi: "सर्वकल्याण और सकारात्मक ऊर्जा के लिए।",
      en: "For well-being & positive energy.",
    },
    image: "/media/havan/havan-1.jpg",
    whatsappText: {
      hi: "नमस्ते पंडित जी, मुझे हवन एवं यज्ञ के बारे में जानकारी व बुकिंग चाहिए।",
      en: "Namaste Pandit Ji, I need details and booking for Havan & Yagya.",
    },
  },
  {
    id: "vishesh-anushthan",
    title: { hi: "विशेष अनुष्ठान", en: "Special Anushthan" },
    subtitle: {
      hi: "विभिन्न धार्मिक अनुष्ठान के लिए।",
      en: "For dedicated sacred rituals.",
    },
    image: "/media/services/vishesh-anushthan.jpg",
    whatsappText: {
      hi: "नमस्ते पंडित जी, मुझे विशेष अनुष्ठान के बारे में जानकारी व बुकिंग चाहिए।",
      en: "Namaste Pandit Ji, I need details and booking for Special Anushthan.",
    },
  },
  {
    id: "puja-samagri",
    title: { hi: "पूजा सामग्री", en: "Puja Samagri" },
    subtitle: {
      hi: "पूजा की संपूर्ण सामग्री एक ही स्थान पर।",
      en: "Pure & complete sacred items.",
    },
    image: "/media/services/puja-samagri.jpg",
    whatsappText: {
      hi: "नमस्ते पंडित जी, मुझे शुद्ध पूजा सामग्री के बारे में जानकारी चाहिए।",
      en: "Namaste Pandit Ji, I need details about pure Puja Samagri.",
    },
  },
  {
    id: "kundli-vishleshan",
    title: { hi: "जन्मकुंडली विश्लेषण", en: "Kundli Analysis" },
    subtitle: {
      hi: "जीवन की समस्याओं का ज्योतिषीय समाधान।",
      en: "Astrological guidance & Muhurat.",
    },
    image: "/media/services/kundli-vishleshan.jpg",
    whatsappText: {
      hi: "नमस्ते पंडित जी, मुझे जन्मकुंडली विश्लेषण एवं मुहूर्त मार्गदर्शन चाहिए।",
      en: "Namaste Pandit Ji, I need Kundli analysis and Muhurat guidance.",
    },
  },
  {
    id: "mahamantra-sadhna",
    title: { hi: "सवा लाख महामंत्र साधना", en: "Sawa Lakh Mahamantra Sadhna" },
    subtitle: {
      hi: "आध्यात्मिक उन्नति और मन की शांति के लिए।",
      en: "For spiritual growth & inner peace.",
    },
    image: "/media/services/mahamantra-sadhna.jpg",
    whatsappText: {
      hi: "नमस्ते पंडित जी, मुझे सवा लाख महामंत्र साधना के बारे में जानकारी चाहिए।",
      en: "Namaste Pandit Ji, I need details about Sawa Lakh Mahamantra Sadhna.",
    },
  },
  {
    id: "ashtak-havan",
    title: { hi: "माँ बगलामुखी अष्टक हवन", en: "Baglamukhi Ashtak Havan" },
    subtitle: {
      hi: "सिद्धि, सुरक्षा और कष्ट निवारण हेतु।",
      en: "For protection, Siddhi & relief.",
    },
    image: "/media/havan/havan-2.jpg",
    whatsappText: {
      hi: "नमस्ते पंडित जी, मुझे माँ बगलामुखी अष्टक हवन के बारे में जानकारी चाहिए।",
      en: "Namaste Pandit Ji, I need details about Baglamukhi Ashtak Havan.",
    },
  },
  {
    id: "rudraksha-ratna",
    title: { hi: "रुद्राक्ष एवं रत्न संग्रह", en: "Rudraksha & Ratna" },
    subtitle: {
      hi: "शक्ति, शांति और समृद्धि के लिए उत्तम रत्न।",
      en: "Sacred Rudraksha & gemstones.",
    },
    image: "/media/services/rudraksha-ratna.jpg",
    whatsappText: {
      hi: "नमस्ते पंडित जी, मुझे रुद्राक्ष एवं रत्न संग्रह के बारे में जानकारी चाहिए।",
      en: "Namaste Pandit Ji, I need details about Rudraksha & Ratna.",
    },
  },
];

const BOOKING_STEPS: {
  step: string;
  icon: string;
  title: LocalizedString;
  desc: LocalizedString;
}[] = [
  {
    step: "1",
    icon: "📅",
    title: { hi: "सेवा का चयन करें", en: "Select Service" },
    desc: {
      hi: "अपनी पसंद की पूजा या हवन सेवा चुनें",
      en: "Choose your desired Puja or Havan",
    },
  },
  {
    step: "2",
    icon: "📞",
    title: { hi: "हमसे संपर्क करें", en: "Contact Pandit Ji" },
    desc: {
      hi: "Call / WhatsApp के माध्यम से जुड़ें",
      en: "Connect via Call or WhatsApp",
    },
  },
  {
    step: "3",
    icon: "✅",
    title: { hi: "पूजा की पुष्टि करें", en: "Confirm Booking" },
    desc: {
      hi: "शुभ मुहूर्त में पूजा / हवन संपन्न कराएं",
      en: "Perform ritual on auspicious Muhurat",
    },
  },
];

const WHY_CHOOSE_ITEMS: {
  icon: string;
  title: LocalizedString;
}[] = [
  {
    icon: "🛡️",
    title: {
      hi: "अनुभवी पंडित जी द्वारा विधि-विधान",
      en: "Vedic Vidhi by Experienced Pandit Ji",
    },
  },
  {
    icon: "🏛️",
    title: {
      hi: "प्राचीन एवं सिद्ध मंदिर परिसर",
      en: "Ancient Sacred Temple Premises",
    },
  },
  {
    icon: "🙏",
    title: {
      hi: "संपूर्ण श्रद्धा और समर्पण भावना",
      en: "Complete Faith & Devotion",
    },
  },
  {
    icon: "✨",
    title: {
      hi: "सुलभ एवं सरल बुकिंग प्रक्रिया",
      en: "Simple & Transparent Booking",
    },
  },
  {
    icon: "ॐ",
    title: {
      hi: "सभी के लिए समर्पित सेवा",
      en: "Dedicated Service for All",
    },
  },
];

function SafePujaThumb({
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
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FFE5A8] via-[#FFF4DC] to-[#FFD275] p-3 text-center text-temple-maroon ${className}`}
      >
        <span className="font-hindi text-2xl font-bold text-temple-saffron-dark">
          ॐ
        </span>
        <span className="mt-1 line-clamp-1 text-[11px] font-semibold">
          {alt}
        </span>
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

export default function PujaAndHavanPage() {
  const { locale, t } = useLanguage();

  const getCustomWhatsAppUrl = (text: string) =>
    `https://wa.me/${PANDIT_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;

  return (
    <div className="w-full max-w-full overflow-x-hidden bg-temple-bg">
      {/* 1. HERO BANNER */}
      <section className="relative overflow-hidden border-b-2 border-temple-gold bg-gradient-to-r from-[#FFFDF7] via-[#FFF6DC] to-[#FFE7B0] py-7 sm:py-12">
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-12">
          <div className="text-center lg:col-span-7 lg:text-left">
            <p className="font-hindi text-xs font-bold text-temple-saffron-dark sm:text-sm">
              {t({
                hi: "— ॥ पूजा एवं सेवाएं ॥ —",
                en: "— || Puja & Havan Services || —",
              })}
            </p>

            <h1 className="mt-1 font-hindi text-3xl font-bold leading-normal text-temple-maroon sm:text-5xl">
              {t({
                hi: "हमारी पूजा सेवाएं",
                en: "Puja Services & Havan Packages",
              })}
            </h1>

            <p className="mt-1.5 font-hindi text-xs font-bold leading-relaxed text-temple-text/90 sm:text-base">
              {t({
                hi: "माँ बगलामुखी की कृपा से सभी पूजा-अनुष्ठान एवं हवन विधि-विधान के साथ संपन्न कराए जाते हैं।",
                en: "All Puja rituals and Havans at Maa Baglamukhi Temple, Nalkheda are performed with traditional Vedic vidhi.",
              })}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
              <a
                href="#puja-seva"
                className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-5 py-2 text-xs font-bold text-white shadow-2xs transition hover:brightness-95 sm:text-sm"
              >
                <span>
                  {t({
                    hi: "प्रमुख पूजा सेवाएं →",
                    en: "Major Puja Services →",
                  })}
                </span>
              </a>
              <a
                href="#havan-package"
                className="inline-flex items-center gap-1.5 rounded-full border border-temple-saffron bg-white px-5 py-2 text-xs font-bold text-temple-maroon transition hover:bg-temple-card sm:text-sm"
              >
                <span>🔥</span>
                <span>{t({ hi: "हवन पैकेज", en: "Havan Packages" })}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border-2 border-temple-gold bg-white shadow-md">
              <SafePujaThumb
                src={PANDIT_INFO.media.mandirBanner}
                alt={t(PANDIT_INFO.templeName)}
                className="aspect-[16/10] w-full object-cover object-center saturate-110 contrast-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#5C1D0C]/75 via-[#5C1D0C]/25 to-transparent px-4 py-2 text-left">
                <p className="font-hindi text-xs font-bold text-[#FFE59E] sm:text-sm">
                  {t(PANDIT_INFO.templeName)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-3 py-8 sm:px-6 sm:py-10">
        {/* 2. MAJOR PUJA SERVICES (8 CARDS GRID) */}
        <section id="puja-seva" className="scroll-mt-24">
          <div className="flex items-center justify-center gap-2 text-center sm:gap-3">
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
            <span className="text-temple-saffron">🪷</span>
            <h2 className="font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-3xl">
              {t({
                hi: "॥ हमारी प्रमुख पूजा सेवाएं ॥",
                en: "|| Major Puja Services ||",
              })}
            </h2>
            <span className="text-temple-saffron">🪷</span>
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {EIGHT_PUJA_SERVICES.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-temple-border bg-temple-card text-center shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <SafePujaThumb
                    src={item.image}
                    alt={t(item.title)}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="p-3 sm:p-4">
                    <h3 className="font-hindi text-sm font-bold leading-snug text-temple-maroon sm:text-lg">
                      {t(item.title)}
                    </h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-temple-text/85 sm:text-xs">
                      {t(item.subtitle)}
                    </p>
                  </div>
                </div>

                <div className="px-3 pb-3.5 sm:px-4 sm:pb-4">
                  <a
                    href={getCustomWhatsAppUrl(t(item.whatsappText))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1 rounded-full bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-4 py-1.5 text-xs font-bold text-white shadow-2xs transition hover:brightness-95 sm:px-5 sm:py-2"
                  >
                    <span>
                      {t({ hi: "बुक करें →", en: "Book Now →" })}
                    </span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. HAVAN PACKAGES SECTION */}
        <section id="havan-package" className="mt-14 scroll-mt-24">
          <div className="flex items-center justify-center gap-2 text-center sm:gap-3">
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
            <span className="text-temple-saffron">🔥</span>
            <h2 className="font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-3xl">
              {t({
                hi: "॥ हवन सेवाएं एवं पैकेज ॥",
                en: "|| Havan Packages ||",
              })}
            </h2>
            <span className="text-temple-saffron">🔥</span>
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
          </div>

          <div className="mt-6">
            <HavanPricingCards />
          </div>
        </section>

        {/* 4. BOOKING PROCESS (3 STEPS) */}
        <section className="mt-14">
          <div className="flex items-center justify-center gap-2 text-center sm:gap-3">
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
            <span className="text-temple-saffron">🪷</span>
            <h2 className="font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-3xl">
              {t({
                hi: "॥ पूजा बुकिंग की आसान प्रक्रिया ॥",
                en: "|| Simple Booking Process ||",
              })}
            </h2>
            <span className="text-temple-saffron">🪷</span>
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {BOOKING_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative flex flex-col items-center rounded-2xl border border-temple-border bg-temple-surface p-5 text-center shadow-2xs"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-temple-saffron text-xs font-bold text-white">
                    {item.step}
                  </span>
                  <span className="text-2xl">{item.icon}</span>
                </div>
                <h3 className="mt-2.5 font-hindi text-base font-bold text-temple-maroon sm:text-lg">
                  {t(item.title)}
                </h3>
                <p className="mt-1 text-xs text-temple-text/85 sm:text-sm">
                  {t(item.desc)}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. WHY CHOOSE OUR SERVICES (5 CARDS + CTA) */}
        <section className="mt-14">
          <div className="flex items-center justify-center gap-2 text-center sm:gap-3">
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
            <span className="text-temple-saffron">🪷</span>
            <h2 className="font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-3xl">
              {t({
                hi: "॥ हमारी सेवाएं क्यों चुनें? ॥",
                en: "|| Why Choose Our Services? ||",
              })}
            </h2>
            <span className="text-temple-saffron">🪷</span>
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {WHY_CHOOSE_ITEMS.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center rounded-2xl border border-temple-border bg-temple-card p-4 text-center shadow-2xs transition hover:-translate-y-0.5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-temple-gold bg-white text-2xl text-temple-saffron-dark shadow-2xs">
                  {item.icon}
                </div>
                <p className="mt-3 font-hindi text-xs font-bold leading-snug text-temple-maroon sm:text-sm">
                  {t(item.title)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 text-center">
            <a
              href={getWhatsAppBookingUrl(locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-95"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>
                {t({
                  hi: "WhatsApp से अभी बुक करें →",
                  en: "Book Now on WhatsApp →",
                })}
              </span>
            </a>

            <a
              href={`tel:${PANDIT_INFO.primaryPhone}`}
              className="text-xs font-bold text-temple-maroon hover:text-temple-saffron-dark sm:text-sm"
            >
              📞 {t(UI_LABELS.callNow)}: {PANDIT_INFO.displayPrimaryPhone}
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}