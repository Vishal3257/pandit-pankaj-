﻿"use client";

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
  fallbackLabel = "à¥",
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
    icon: "à¥",
    title: {
      hi: "à¤µà¥ˆà¤¦à¤¿à¤• à¤œà¥à¤žà¤¾à¤¨ à¤®à¥‡à¤‚ à¤¨à¤¿à¤ªà¥à¤£à¤¤à¤¾",
      en: "Mastery in Vedic Knowledge",
    },
  },
  {
    icon: "ðŸ™",
    title: {
      hi: "à¤­à¤•à¥à¤¤à¥‹à¤‚ à¤•à¥‡ à¤ªà¥à¤°à¤¤à¤¿ à¤¸à¤®à¤°à¥à¤ªà¤£ à¤­à¤¾à¤µ",
      en: "Devotion Towards Devotees",
    },
  },
  {
    icon: "ðŸ“œ",
    title: {
      hi: "à¤¶à¤¾à¤¸à¥à¤¤à¥à¤°à¥‹à¤‚ à¤…à¤¨à¥à¤¸à¤¾à¤° à¤¸à¤Ÿà¥€à¤• à¤®à¤¾à¤°à¥à¤—à¤¦à¤°à¥à¤¶à¤¨",
      en: "Accurate Shastra Guidance",
    },
  },
  {
    icon: "âœ¨",
    title: {
      hi: "à¤¸à¤•à¤¾à¤°à¤¾à¤¤à¥à¤®à¤• à¤Šà¤°à¥à¤œà¤¾ à¤•à¤¾ à¤¸à¤‚à¤šà¤¾à¤°",
      en: "Spread of Positive Energy",
    },
  },
  {
    icon: "ðŸª”",
    title: {
      hi: "à¤¸à¤¦à¥ˆà¤µ à¤¸à¥‡à¤µà¤¾ à¤•à¥‡ à¤²à¤¿à¤ à¤¤à¤¤à¥à¤ªà¤°",
      en: "Always Ready for Service",
    },
  },
  {
    icon: "ðŸ”¥",
    title: {
      hi: "à¤¹à¤µà¤¨ à¤à¤µà¤‚ à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨ à¤®à¥‡à¤‚ à¤¦à¤•à¥à¤·à¤¤à¤¾",
      en: "Expertise in Havan & Rituals",
    },
  },
];

const SHIKSHA_ANUBHAV: {
  icon: string;
  text: LocalizedString;
}[] = [
  {
    icon: "ðŸ“–",
    text: {
      hi: "à¤‰à¤œà¥à¤œà¥ˆà¤¨ à¤¸à¥‡ à¤µà¥ˆà¤¦à¤¿à¤• à¤•à¤°à¥à¤®à¤•à¤¾à¤‚à¤¡ à¤à¤µà¤‚ à¤¶à¤¾à¤¸à¥à¤¤à¥à¤° à¤…à¤§à¥à¤¯à¤¯à¤¨",
      en: "Vedic Karmakand & Shastra Study from Ujjain",
    },
  },
  {
    icon: "â³",
    text: {
      hi: "7+ à¤µà¤°à¥à¤·à¥‹à¤‚ à¤•à¤¾ à¤§à¤¾à¤°à¥à¤®à¤¿à¤• à¤à¤µà¤‚ à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨ à¤…à¤¨à¥à¤­à¤µ",
      en: "7+ Years of Religious & Ritual Experience",
    },
  },
  {
    icon: "ðŸ”¥",
    text: {
      hi: "à¤¹à¤µà¤¨, à¤²à¤¾à¤² à¤®à¤¿à¤°à¥à¤š à¤¹à¤µà¤¨ à¤à¤µà¤‚ à¤µà¤¿à¤¶à¥‡à¤· à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨ à¤µà¤¿à¤¶à¥‡à¤·à¤œà¥à¤ž",
      en: "Specialist in Havan, Mirchi Havan & Special Rituals",
    },
  },
  {
    icon: "ðŸª",
    text: {
      hi: "à¤œà¤¨à¥à¤®à¤•à¥à¤‚à¤¡à¤²à¥€ à¤µà¤¿à¤¶à¥à¤²à¥‡à¤·à¤£ à¤à¤µà¤‚ à¤¶à¥à¤­ à¤®à¥à¤¹à¥‚à¤°à¥à¤¤ à¤®à¤¾à¤°à¥à¤—à¤¦à¤°à¥à¤¶à¤¨",
      en: "Kundli Analysis & Auspicious Muhurat Guidance",
    },
  },
  {
    icon: "ðŸª·",
    text: {
      hi: "à¤­à¤•à¥à¤¤à¤¿ à¤à¤µà¤‚ à¤¸à¤¨à¤¾à¤¤à¤¨ à¤¸à¥‡à¤µà¤¾ à¤®à¥‡à¤‚ à¤¸à¤®à¤°à¥à¤ªà¤¿à¤¤ à¤œà¥€à¤µà¤¨",
      en: "Life Dedicated to Devotion & Sanatan Service",
    },
  },
];

const VISHWAS_POINTS: {
  icon: string;
  title: LocalizedString;
}[] = [
  {
    icon: "ðŸ›¡ï¸",
    title: {
      hi: "à¤¸à¤šà¥à¤šà¥€ à¤†à¤¸à¥à¤¥à¤¾ à¤”à¤° à¤ªà¤¾à¤°à¤¦à¤°à¥à¤¶à¤¿à¤¤à¤¾",
      en: "True Faith & Transparency",
    },
  },
  {
    icon: "ðŸŒŸ",
    title: {
      hi: "à¤…à¤¨à¥à¤­à¤µ à¤”à¤° à¤µà¤¿à¤¶à¥‡à¤·à¤œà¥à¤žà¤¤à¤¾",
      en: "Experience & Expertise",
    },
  },
  {
    icon: "ðŸ¤",
    title: {
      hi: "à¤µà¥à¤¯à¤•à¥à¤¤à¤¿à¤—à¤¤ à¤®à¤¾à¤°à¥à¤—à¤¦à¤°à¥à¤¶à¤¨ à¤”à¤° à¤¸à¤¹à¤¯à¥‹à¤—",
      en: "Personal Guidance & Support",
    },
  },
  {
    icon: "ðŸ›ï¸",
    title: {
      hi: "à¤ªà¥à¤°à¤¾à¤šà¥€à¤¨ à¤ªà¤°à¤‚à¤ªà¤°à¤¾ à¤•à¤¾ à¤¨à¤¿à¤°à¥à¤µà¤¾à¤¹",
      en: "Upholding Ancient Tradition",
    },
  },
  {
    icon: "ðŸ’›",
    title: {
      hi: "à¤­à¤•à¥à¤¤à¥‹à¤‚ à¤•à¥€ à¤¸à¤‚à¤¤à¥à¤·à¥à¤Ÿà¤¿ à¤¹à¥€ à¤¹à¤®à¤¾à¤°à¥€ à¤ªà¤¹à¤šà¤¾à¤¨",
      en: "Devotee Satisfaction is Our Identity",
    },
  },
  {
    icon: "ðŸŒº",
    title: {
      hi: "à¤¶à¥à¤¦à¥à¤§ à¤µà¤¿à¤§à¤¿-à¤µà¤¿à¤§à¤¾à¤¨ à¤¸à¥‡ à¤ªà¥‚à¤°à¥à¤£ à¤ªà¥‚à¤œà¤¾",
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
                hi: "à¥¥ à¤¹à¤®à¤¾à¤°à¥‡ à¤ªà¥‚à¤œà¥à¤¯ à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€ à¥¥",
                en: "|| Our Revered Pandit Ji ||",
              })}
            </p>

            <h1 className="mt-1 font-hindi text-3xl font-bold leading-normal text-temple-maroon sm:text-5xl">
              {t({
                hi: "à¤ªà¤‚à¤¡à¤¿à¤¤ à¤ªà¤‚à¤•à¤œ à¤¶à¤°à¥à¤®à¤¾ à¤œà¥€",
                en: "About Pandit Ji",
              })}
            </h1>

            <p className="mt-1.5 font-hindi text-sm font-bold leading-normal text-temple-maroon/90 sm:text-xl">
              {t({
                hi: "à¤†à¤§à¥à¤¯à¤¾à¤¤à¥à¤®à¤¿à¤• à¤œà¥à¤žà¤¾à¤¨, à¤­à¤•à¥à¤¤à¤¿ à¤”à¤° à¤¸à¥‡à¤µà¤¾ à¤•à¤¾ à¤ªà¥à¤°à¤¤à¥€à¤• â€” à¤ªà¤‚à¤¡à¤¿à¤¤ à¤ªà¤‚à¤•à¤œ à¤¶à¤°à¥à¤®à¤¾ à¤œà¥€",
                en: "A Symbol of Spiritual Knowledge, Devotion & Service â€” Pandit Pankaj Sharma Ji",
              })}
            </p>

            <div className="mt-3.5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-4 py-1 text-xs font-bold text-white shadow-2xs sm:text-sm">
              <span>
                {t({
                  hi: "à¤§à¤°à¥à¤®, à¤¸à¤‚à¤¸à¥à¤•à¥ƒà¤¤à¤¿ à¤”à¤° à¤†à¤¸à¥à¤¥à¤¾ à¤•à¥‡ à¤¸à¤šà¥à¤šà¥‡ à¤¸à¤¾à¤§à¤•",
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
                fallbackLabel="à¥ à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤®à¤‚à¤¦à¤¿à¤°"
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
                fallbackLabel="à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€"
                className="h-72 w-full object-cover object-top lg:h-full"
              />
            </div>
          </div>

          <div className="flex flex-col justify-center rounded-2xl border border-temple-border bg-temple-surface p-5 text-center shadow-2xs sm:p-6 lg:col-span-5">
            <div className="flex items-center justify-center gap-2">
              <span className="text-temple-saffron">ðŸª·</span>
              <h2 className="font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-2xl">
                {t(PANDIT_INFO.name)}
              </h2>
              <span className="text-temple-saffron">ðŸª·</span>
            </div>

            <p className="mt-1 text-xs font-bold text-temple-saffron-dark sm:text-sm">
              {t({ hi: "à¤ªà¤¿à¤¤à¤¾ à¤œà¥€ à¤•à¤¾ à¤¨à¤¾à¤®:", en: "Father's Name:" })}{" "}
              <span className="text-temple-maroon">
                {t(PANDIT_INFO.fatherName)}
              </span>
            </p>
            <p className="mt-0.5 text-xs font-semibold text-temple-text/80">
              {t(PANDIT_INFO.templeName)} ({t(PANDIT_INFO.location)})
            </p>

            <p className="mt-3 text-xs leading-relaxed text-temple-text/90 sm:text-sm">
              {t({
                hi: "à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤®à¤‚à¤¦à¤¿à¤°, à¤¨à¤²à¤–à¥‡à¤¡à¤¼à¤¾ à¤•à¥‡ à¤ªà¥‚à¤œà¥à¤¯ à¤ªà¤‚à¤¡à¤¿à¤¤ à¤ªà¤‚à¤•à¤œ à¤¶à¤°à¥à¤®à¤¾ à¤œà¥€ (à¤ªà¤¿à¤¤à¤¾: à¤¶à¥à¤°à¥€ à¤µà¤¿à¤·à¥à¤£à¥ à¤ªà¥à¤°à¤¸à¤¾à¤¦ à¤¶à¤°à¥à¤®à¤¾) à¤µà¥ˆà¤¦à¤¿à¤• à¤µà¤¿à¤§à¤¿-à¤µà¤¿à¤§à¤¾à¤¨ à¤®à¥‡à¤‚ à¤¨à¤¿à¤ªà¥à¤£, à¤…à¤¨à¥à¤­à¤µà¥€ à¤”à¤° à¤¶à¥à¤°à¤¦à¥à¤§à¤¾à¤²à¥à¤“à¤‚ à¤•à¥‡ à¤•à¤²à¥à¤¯à¤¾à¤£ à¤•à¥‡ à¤²à¤¿à¤ à¤¸à¤¦à¥ˆà¤µ à¤¤à¤¤à¥à¤ªà¤° à¤¹à¥ˆà¤‚à¥¤ à¤‰à¤œà¥à¤œà¥ˆà¤¨ à¤•à¤°à¥à¤®à¤•à¤¾à¤‚à¤¡ à¤ªà¥à¤°à¤¶à¤¿à¤•à¥à¤·à¤£ à¤à¤µà¤‚ 7+ à¤µà¤°à¥à¤·à¥‹à¤‚ à¤•à¥‡ à¤…à¤¨à¥à¤­à¤µ à¤¸à¥‡ à¤µà¥‡ à¤­à¤•à¥à¤¤à¥‹à¤‚ à¤•à¥‡ à¤œà¥€à¤µà¤¨ à¤®à¥‡à¤‚ à¤¸à¤•à¤¾à¤°à¤¾à¤¤à¥à¤®à¤• à¤Šà¤°à¥à¤œà¤¾ à¤•à¤¾ à¤¸à¤‚à¤šà¤¾à¤° à¤•à¤°à¤¤à¥‡ à¤¹à¥ˆà¤‚à¥¤",
                en: "Pandit Pankaj Sharma Ji (son of Shri Vishnu Prasad Sharma) at Maa Baglamukhi Temple, Nalkheda is trained in Vedic Karmakand with 7+ years of experience guiding devotees with devotion and care.",
              })}
            </p>

            <blockquote className="mt-4 rounded-xl border border-temple-border bg-temple-card px-3.5 py-2.5 font-hindi text-xs font-bold text-temple-maroon sm:text-sm">
              {t({
                hi: "â€œà¤§à¤°à¥à¤® à¤¹à¥€ à¤œà¥€à¤µà¤¨ à¤•à¤¾ à¤†à¤§à¤¾à¤° à¤¹à¥ˆ, à¤”à¤° à¤¸à¥‡à¤µà¤¾ à¤¹à¥€ à¤¹à¤®à¤¾à¤°à¤¾ à¤¸à¤‚à¤•à¤²à¥à¤ªâ€ â€” à¤ªà¤‚à¤¡à¤¿à¤¤ à¤ªà¤‚à¤•à¤œ à¤¶à¤°à¥à¤®à¤¾ à¤œà¥€",
                en: "â€œDharma is the foundation of life, and service is our resolveâ€ â€” Pandit Pankaj Sharma Ji",
              })}
            </blockquote>
          </div>

          <div className="rounded-2xl border border-temple-border bg-temple-card p-5 shadow-2xs lg:col-span-4">
            <h3 className="text-center font-hindi text-lg font-bold leading-normal text-temple-maroon">
              ðŸª· {t({ hi: "à¤¶à¤¿à¤•à¥à¤·à¤¾ à¤à¤µà¤‚ à¤…à¤¨à¥à¤­à¤µ", en: "Education & Experience" })} ðŸª·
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
            <span className="text-temple-saffron">ðŸª·</span>
            <h2 className="font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-3xl">
              {t({
                hi: "à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€ à¤•à¥€ à¤µà¤¿à¤¶à¥‡à¤·à¤¤à¤¾à¤à¤‚",
                en: "Key Qualities of Pandit Ji",
              })}
            </h2>
            <span className="text-temple-saffron">ðŸª·</span>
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
            <span className="text-temple-saffron">ðŸª·</span>
            <h2 className="font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-3xl">
              {t({ hi: "à¤¹à¤®à¤¾à¤°à¤¾ à¤¸à¤‚à¤•à¤²à¥à¤ª", en: "Our Sacred Resolve" })}
            </h2>
            <span className="text-temple-saffron">ðŸª·</span>
          </div>

          <div className="mt-6 grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs leading-relaxed text-temple-text/90 sm:text-sm md:text-base">
                {t({
                  hi: "à¤¹à¤®à¤¾à¤°à¤¾ à¤‰à¤¦à¥à¤¦à¥‡à¤¶à¥à¤¯ à¤¹à¥ˆ à¤•à¤¿ à¤¹à¤° à¤­à¤•à¥à¤¤ à¤¤à¤• à¤µà¥ˆà¤¦à¤¿à¤• à¤œà¥à¤žà¤¾à¤¨, à¤§à¤¾à¤°à¥à¤®à¤¿à¤• à¤†à¤¸à¥à¤¥à¤¾ à¤”à¤° à¤¸à¤•à¤¾à¤°à¤¾à¤¤à¥à¤®à¤• à¤Šà¤°à¥à¤œà¤¾ à¤ªà¤¹à¥à¤‚à¤šà¥‡à¥¤ à¤¹à¤® à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤•à¥€ à¤•à¥ƒà¤ªà¤¾ à¤¸à¥‡ à¤¸à¤­à¥€ à¤•à¥‡ à¤œà¥€à¤µà¤¨ à¤®à¥‡à¤‚ à¤¸à¥à¤–, à¤¶à¤¾à¤‚à¤¤à¤¿ à¤”à¤° à¤¸à¤®à¥ƒà¤¦à¥à¤§à¤¿ à¤²à¤¾à¤¨à¥‡ à¤•à¥‡ à¤²à¤¿à¤ à¤¸à¤¦à¥ˆà¤µ à¤ªà¥à¤°à¤¤à¤¿à¤¬à¤¦à¥à¤§ à¤¹à¥ˆà¤‚à¥¤",
                  en: "Our aim is to bring Vedic wisdom, devotion, and positive energy to every devotee, committed to peace, harmony, and blessings by Maa Baglamukhi's grace.",
                })}
              </p>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {EIGHT_SANKALP.map((sankalp, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 rounded-xl border border-temple-border/70 bg-temple-card px-3 py-2 text-xs font-semibold text-temple-maroon"
                  >
                    <span className="text-temple-saffron">âœ”</span>
                    <span>{t(sankalp)}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center text-center lg:col-span-5">
              <blockquote className="w-full rounded-2xl border border-temple-gold bg-white px-4 py-3 font-hindi text-sm font-bold text-temple-maroon shadow-2xs sm:text-base">
                {t({
                  hi: "â€œà¤†à¤¸à¥à¤¥à¤¾, à¤µà¤¿à¤¶à¥à¤µà¤¾à¤¸ à¤”à¤° à¤¸à¥‡à¤µà¤¾ â€” à¤¯à¤¹à¥€ à¤¹à¥ˆ à¤¹à¤®à¤¾à¤°à¤¾ à¤¸à¤‚à¤•à¤²à¥à¤ªâ€",
                  en: "â€œFaith, Trust & Service â€” That is Our Resolveâ€",
                })}
              </blockquote>

              <div className="mt-4 w-full overflow-hidden rounded-2xl border-2 border-temple-gold bg-temple-card shadow-sm">
                <SafeMediaImage
                  src="/media/services/mata-baglamukhi.jpg"
                  alt={t(PANDIT_INFO.templeName)}
                  fallbackLabel="à¥ à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€"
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
            <span className="text-temple-saffron">ðŸª·</span>
            <h2 className="font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-3xl">
              {t({
                hi: "à¤¹à¤® à¤ªà¤° à¤•à¥à¤¯à¥‹à¤‚ à¤•à¤°à¥‡à¤‚ à¤µà¤¿à¤¶à¥à¤µà¤¾à¤¸?",
                en: "Why Trust Us?",
              })}
            </h2>
            <span className="text-temple-saffron">ðŸª·</span>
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
              <span>ðŸ“ž</span>
              <span>{t(UI_LABELS.callNow)}</span>
            </a>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 rounded-full border border-temple-saffron bg-white px-6 py-3 text-sm font-bold text-temple-maroon shadow-2xs transition hover:bg-temple-card"
            >
              <span>ðŸ”¥</span>
              <span>
                {t({
                  hi: "à¤ªà¥‚à¤œà¤¾ à¤à¤µà¤‚ à¤¹à¤µà¤¨ à¤ªà¥ˆà¤•à¥‡à¤œ à¤¦à¥‡à¤–à¥‡à¤‚ â†’",
                  en: "View Puja & Havan â†’",
                })}
              </span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}