"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LocalizedString, useLanguage } from "@/context/LanguageContext";
import {
  EIGHT_SANKALP,
  PANDIT_INFO,
  UI_LABELS,
} from "@/data/templeData";

function SafeMediaImage({
  src,
  alt,
  className = "",
  fallbackLabel = "ॐ",
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FFE5A8] via-[#FFF4DC] to-[#FFD275] p-4 text-center text-temple-maroon ${className}`}
      >
        <span className="font-hindi text-2xl font-bold text-temple-saffron-dark">
          {fallbackLabel}
        </span>
        <span className="mt-1 text-xs font-semibold opacity-80">{alt}</span>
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

const VISHESHTAYEIN: {
  icon: string;
  title: LocalizedString;
}[] = [
  {
    icon: "ॐ",
    title: {
      hi: "वैदिक ज्ञान में निपुणता",
      en: "Mastery in Vedic Knowledge",
    },
  },
  {
    icon: "🙏",
    title: {
      hi: "भक्तों के प्रति समर्पण भाव",
      en: "Devotion Towards Devotees",
    },
  },
  {
    icon: "📜",
    title: {
      hi: "शास्त्रों अनुसार सटीक मार्गदर्शन",
      en: "Accurate Shastra Guidance",
    },
  },
  {
    icon: "✨",
    title: {
      hi: "सकारात्मक ऊर्जा का संचार",
      en: "Spread of Positive Energy",
    },
  },
  {
    icon: "🪔",
    title: {
      hi: "सदैव सेवा के लिए तत्पर",
      en: "Always Ready for Service",
    },
  },
  {
    icon: "🔥",
    title: {
      hi: "हवन एवं अनुष्ठान में दक्षता",
      en: "Expertise in Havan & Rituals",
    },
  },
];

const SHIKSHA_ANUBHAV: {
  icon: string;
  text: LocalizedString;
}[] = [
  {
    icon: "📖",
    text: {
      hi: "उज्जैन से वैदिक कर्मकांड एवं शास्त्र अध्ययन",
      en: "Vedic Karmakand & Shastra Study from Ujjain",
    },
  },
  {
    icon: "⏳",
    text: {
      hi: "7+ वर्षों का धार्मिक एवं अनुष्ठान अनुभव",
      en: "7+ Years of Religious & Ritual Experience",
    },
  },
  {
    icon: "🔥",
    text: {
      hi: "हवन, लाल मिर्च हवन एवं विशेष अनुष्ठान विशेषज्ञ",
      en: "Specialist in Havan, Mirchi Havan & Special Rituals",
    },
  },
  {
    icon: "🪐",
    text: {
      hi: "जन्मकुंडली विश्लेषण एवं शुभ मुहूर्त मार्गदर्शन",
      en: "Kundli Analysis & Auspicious Muhurat Guidance",
    },
  },
  {
    icon: "🪷",
    text: {
      hi: "भक्ति एवं सनातन सेवा में समर्पित जीवन",
      en: "Life Dedicated to Devotion & Sanatan Service",
    },
  },
];

const VISHWAS_POINTS: {
  icon: string;
  title: LocalizedString;
}[] = [
  {
    icon: "🛡️",
    title: {
      hi: "सच्ची आस्था और पारदर्शिता",
      en: "True Faith & Transparency",
    },
  },
  {
    icon: "🌟",
    title: {
      hi: "अनुभव और विशेषज्ञता",
      en: "Experience & Expertise",
    },
  },
  {
    icon: "🤝",
    title: {
      hi: "व्यक्तिगत मार्गदर्शन और सहयोग",
      en: "Personal Guidance & Support",
    },
  },
  {
    icon: "🏛️",
    title: {
      hi: "प्राचीन परंपरा का निर्वाह",
      en: "Upholding Ancient Tradition",
    },
  },
  {
    icon: "💛",
    title: {
      hi: "भक्तों की संतुष्टि ही हमारी पहचान",
      en: "Devotee Satisfaction is Our Identity",
    },
  },
  {
    icon: "🌺",
    title: {
      hi: "शुद्ध विधि-विधान से पूर्ण पूजा",
      en: "Complete Puja with Pure Vidhi",
    },
  },
];

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="w-full max-w-full overflow-x-hidden bg-temple-bg">
      {/* 1. REFERENCE-INSPIRED HERO BANNER */}
      <section className="relative overflow-hidden border-b-2 border-temple-gold bg-gradient-to-r from-[#FFFDF7] via-[#FFF6DC] to-[#FFE7B0] py-7 sm:py-12">
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-12">
          <div className="text-center lg:col-span-7 lg:text-left">
            <p className="font-hindi text-xs font-bold text-temple-saffron-dark sm:text-sm">
              {t({
                hi: "॥ हमारे पूज्य पंडित जी ॥",
                en: "|| Our Revered Pandit Ji ||",
              })}
            </p>

            <h1 className="mt-1 font-hindi text-3xl font-bold leading-normal text-temple-maroon sm:text-5xl">
              {t({
                hi: "पंडित पंकज शर्मा जी",
                en: "About Pandit Ji",
              })}
            </h1>

            <p className="mt-1.5 font-hindi text-sm font-bold leading-normal text-temple-maroon/90 sm:text-xl">
              {t({
                hi: "आध्यात्मिक ज्ञान, भक्ति और सेवा का प्रतीक — पंडित पंकज शर्मा जी",
                en: "A Symbol of Spiritual Knowledge, Devotion & Service — Pandit Pankaj Sharma Ji",
              })}
            </p>

            <div className="mt-3.5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-4 py-1 text-xs font-bold text-white shadow-2xs sm:text-sm">
              <span>
                {t({
                  hi: "धर्म, संस्कृति और आस्था के सच्चे साधक",
                  en: "True Practitioner of Dharma, Culture & Faith",
                })}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border-2 border-temple-gold bg-white shadow-md">
              <SafeMediaImage
                src={PANDIT_INFO.media.mandirBanner}
                alt={t(PANDIT_INFO.templeName)}
                fallbackLabel="ॐ माँ बगलामुखी मंदिर"
                className="aspect-[16/10] w-full object-cover object-center saturate-110 contrast-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#5C1D0C]/75 via-[#5C1D0C]/25 to-transparent px-4 py-2.5 text-left">
                <p className="font-hindi text-xs font-bold text-[#FFE59E] sm:text-sm">
                  {t(PANDIT_INFO.templeName)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-3 py-8 sm:px-6 sm:py-10">
        {/* 2. THREE-COLUMN PANDIT JI BIO + SHIKSHA & ANUBHAV */}
        <section className="grid items-stretch gap-6 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <div className="h-full overflow-hidden rounded-2xl border-2 border-temple-gold bg-temple-card shadow-xs">
              <SafeMediaImage
                src={PANDIT_INFO.media.panditPortrait}
                alt={t(PANDIT_INFO.name)}
                fallbackLabel="पंडित जी"
                className="h-72 w-full object-cover object-top lg:h-full"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-2xl border border-temple-border bg-temple-surface p-5 text-center shadow-2xs sm:p-6 lg:col-span-5">
            <div className="flex items-center justify-center gap-2">
              <span className="text-temple-saffron">🪷</span>
              <h2 className="font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-2xl">
                {t(PANDIT_INFO.name)}
              </h2>
              <span className="text-temple-saffron">🪷</span>
            </div>

            <p className="mt-1 text-xs font-bold text-temple-saffron-dark sm:text-sm">
              {t({ hi: "पिता जी का नाम:", en: "Father's Name:" })}{" "}
              <span className="text-temple-maroon">
                {t(PANDIT_INFO.fatherName)}
              </span>
            </p>
            <p className="mt-0.5 text-xs font-semibold text-temple-text/80">
              {t(PANDIT_INFO.templeName)} ({t(PANDIT_INFO.location)})
            </p>

            <p className="mt-3 text-xs leading-relaxed text-temple-text/90 sm:text-sm">
              {t({
                hi: "माँ बगलामुखी मंदिर, नलखेड़ा के पूज्य पंडित पंकज शर्मा जी (पिता: श्री विष्णु प्रसाद शर्मा) वैदिक विधि-विधान में निपुण, अनुभवी और श्रद्धालुओं के कल्याण के लिए सदैव तत्पर हैं। उज्जैन कर्मकांड प्रशिक्षण एवं 7+ वर्षों के अनुभव से वे भक्तों के जीवन में सकारात्मक ऊर्जा का संचार करते हैं।",
                en: "Pandit Pankaj Sharma Ji (son of Shri Vishnu Prasad Sharma) at Maa Baglamukhi Temple, Nalkheda is trained in Vedic Karmakand with 7+ years of experience guiding devotees with devotion and care.",
              })}
            </p>

            <blockquote className="mt-4 rounded-xl border border-temple-border bg-temple-card px-3.5 py-2.5 font-hindi text-xs font-bold text-temple-maroon sm:text-sm">
              {t({
                hi: "“धर्म ही जीवन का आधार है, और सेवा ही हमारा संकल्प” — पंडित पंकज शर्मा जी",
                en: "“Dharma is the foundation of life, and service is our resolve” — Pandit Pankaj Sharma Ji",
              })}
            </blockquote>
          </div>

          <div className="rounded-2xl border border-temple-border bg-temple-card p-5 shadow-2xs lg:col-span-4">
            <h3 className="text-center font-hindi text-lg font-bold leading-normal text-temple-maroon">
              🪷 {t({ hi: "शिक्षा एवं अनुभव", en: "Education & Experience" })} 🪷
            </h3>

            <ul className="mt-3 space-y-2 text-xs sm:text-[13px]">
              {SHIKSHA_ANUBHAV.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-xl bg-temple-bg/95 px-3 py-2 font-medium text-temple-maroon shadow-2xs"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-temple-saffron/15 text-xs">
                    {item.icon}
                  </span>
                  <span>{t(item.text)}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. PANDIT JI KI VISHESHTAYEIN (6 Boxes Grid) */}
        <section className="mt-12">
          <div className="flex items-center justify-center gap-2 text-center sm:gap-3">
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
            <span className="text-temple-saffron">🪷</span>
            <h2 className="font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-3xl">
              {t({
                hi: "पंडित जी की विशेषताएं",
                en: "Key Qualities of Pandit Ji",
              })}
            </h2>
            <span className="text-temple-saffron">🪷</span>
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {VISHESHTAYEIN.map((item, idx) => (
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
        </section>

        {/* 4. HAMARA SANKALP + 8 SANKALP */}
        <section className="mt-12 rounded-3xl border border-temple-border bg-temple-surface p-5 shadow-2xs sm:p-8">
          <div className="flex items-center justify-center gap-2 text-center">
            <span className="text-temple-saffron">🪷</span>
            <h2 className="font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-3xl">
              {t({ hi: "हमारा संकल्प", en: "Our Sacred Resolve" })}
            </h2>
            <span className="text-temple-saffron">🪷</span>
          </div>

          <div className="mt-6 grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs leading-relaxed text-temple-text/90 sm:text-sm md:text-base">
                {t({
                  hi: "हमारा उद्देश्य है कि हर भक्त तक वैदिक ज्ञान, धार्मिक आस्था और सकारात्मक ऊर्जा पहुंचे। हम माँ बगलामुखी की कृपा से सभी के जीवन में सुख, शांति और समृद्धि लाने के लिए सदैव प्रतिबद्ध हैं।",
                  en: "Our aim is to bring Vedic wisdom, devotion, and positive energy to every devotee, committed to peace, harmony, and blessings by Maa Baglamukhi's grace.",
                })}
              </p>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {EIGHT_SANKALP.map((sankalp, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 rounded-xl border border-temple-border/70 bg-temple-card px-3 py-2 text-xs font-semibold text-temple-maroon"
                  >
                    <span className="text-temple-saffron">✔</span>
                    <span>{t(sankalp)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center text-center lg:col-span-5">
              <blockquote className="w-full rounded-2xl border border-temple-gold bg-white px-4 py-3 font-hindi text-sm font-bold text-temple-maroon shadow-2xs sm:text-base">
                {t({
                  hi: "“आस्था, विश्वास और सेवा — यही है हमारा संकल्प”",
                  en: "“Faith, Trust & Service — That is Our Resolve”",
                })}
              </blockquote>

              <div className="mt-4 w-full overflow-hidden rounded-2xl border-2 border-temple-gold bg-temple-card shadow-sm">
                <SafeMediaImage
                  src="/media/services/mata-baglamukhi.jpg"
                  alt={t(PANDIT_INFO.templeName)}
                  fallbackLabel="ॐ माँ बगलामुखी"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 5. HUM PAR KYON KAREN VISHWAS? (6 Boxes Grid + Call Button) */}
        <section className="mt-12">
          <div className="flex items-center justify-center gap-2 text-center sm:gap-3">
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
            <span className="text-temple-saffron">🪷</span>
            <h2 className="font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-3xl">
              {t({
                hi: "हम पर क्यों करें विश्वास?",
                en: "Why Trust Us?",
              })}
            </h2>
            <span className="text-temple-saffron">🪷</span>
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {VISHWAS_POINTS.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center justify-center rounded-2xl border border-temple-border bg-temple-card p-4 text-center shadow-2xs transition hover:-translate-y-0.5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full border border-temple-gold bg-white text-2xl shadow-2xs">
                  {item.icon}
                </div>
                <p className="mt-3 font-hindi text-xs font-bold leading-snug text-temple-maroon sm:text-sm">
                  {t(item.title)}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`tel:${PANDIT_INFO.primaryPhone}`}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-95"
            >
              <span>📞</span>
              <span>{t(UI_LABELS.callNow)}</span>
            </a>
            <Link
              href="/puja-havan"
              className="inline-flex items-center gap-2 rounded-full border border-temple-saffron bg-white px-6 py-3 text-sm font-bold text-temple-maroon shadow-2xs transition hover:bg-temple-card"
            >
              <span>🔥</span>
              <span>
                {t({
                  hi: "पूजा एवं हवन पैकेज देखें →",
                  en: "View Puja & Havan →",
                })}
              </span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}