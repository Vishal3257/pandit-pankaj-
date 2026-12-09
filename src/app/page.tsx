﻿"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LocalizedString, useLanguage } from "@/context/LanguageContext";
import {
  EIGHT_SANKALP,
  PANDIT_INFO,
  UI_LABELS,
} from "@/data/templeData";
import { HavanPricingCards } from "@/components/havan/HavanPricingCards";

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
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FFE5A8] via-[#FFF4DC] to-[#FFD275] p-3 text-center text-temple-maroon ${className}`}
      >
        <span className="font-hindi text-2xl font-bold text-temple-saffron-dark">
          {fallbackLabel}
        </span>
        <span className="mt-0.5 line-clamp-1 text-[10px] font-semibold opacity-80">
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

const QUICK_STRIP: { icon: string; label: LocalizedString; href: string }[] = [
  {
    icon: "ðŸ™",
    label: { hi: "à¤ªà¥‚à¤œà¤¾ à¤¸à¥‡à¤µà¤¾à¤à¤‚", en: "Puja" },
    href: "/services",
  },
  {
    icon: "ðŸ”¥",
    label: { hi: "à¤¹à¤µà¤¨ à¤¯à¤œà¥à¤ž", en: "Havan" },
    href: "/services",
  },
  {
    icon: "ðŸª”",
    label: { hi: "à¤µà¤¿à¤¶à¥‡à¤· à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨", en: "Rituals" },
    href: "/services",
  },
  {
    icon: "ðŸ“œ",
    label: { hi: "à¤œà¤¨à¥à¤®à¤•à¥à¤‚à¤¡à¤²à¥€", en: "Kundli" },
    href: "/services",
  },
  {
    icon: "ðŸª·",
    label: { hi: "à¤ªà¥‚à¤œà¤¾ à¤¸à¤¾à¤®à¤—à¥à¤°à¥€", en: "Samagri" },
    href: "/services",
  },
  {
    icon: "âœ¨",
    label: { hi: "à¤†à¤§à¥à¤¯à¤¾à¤¤à¥à¤®à¤¿à¤• à¤®à¤¾à¤°à¥à¤—à¤¦à¤°à¥à¤¶à¤¨", en: "Guidance" },
    href: "/about",
  },
];

const FIVE_MAJOR_PUJAS: {
  title: LocalizedString;
  sub: LocalizedString;
  image: string;
}[] = [
  {
    title: { hi: "à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤ªà¥‚à¤œà¤¾", en: "Baglamukhi Puja" },
    sub: { hi: "à¤¶à¤•à¥à¤¤à¤¿ à¤”à¤° à¤¸à¤¿à¤¦à¥à¤§à¤¿ à¤•à¥‡ à¤²à¤¿à¤", en: "Strength & victory" },
    image: "/media/services/mata-baglamukhi.jpg",
  },
  {
    title: { hi: "à¤¹à¤µà¤¨ à¤à¤µà¤‚ à¤¯à¤œà¥à¤ž", en: "Havan & Yagya" },
    sub: { hi: "à¤¸à¥à¤µà¤¾à¤¸à¥à¤¥à¥à¤¯ à¤”à¤° à¤¸à¤®à¥ƒà¤¦à¥à¤§à¤¿ à¤•à¥‡ à¤²à¤¿à¤", en: "Peace & energy" },
    image: "/media/havan/havan-1.jpg",
  },
  {
    title: { hi: "à¤µà¤¿à¤¶à¥‡à¤· à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨", en: "Special Rituals" },
    sub: { hi: "à¤µà¤¿à¤µà¤¾à¤¹, à¤—à¥à¤°à¤¹à¤¶à¤¾à¤‚à¤¤à¤¿ à¤•à¥‡ à¤²à¤¿à¤", en: "Sacred Sankalp" },
    image: "/media/services/vishesh-anushthan.jpg",
  },
  {
    title: { hi: "à¤ªà¥‚à¤œà¤¾ à¤¸à¤¾à¤®à¤—à¥à¤°à¥€", en: "Puja Samagri" },
    sub: { hi: "à¤¶à¥à¤¦à¥à¤§ à¤”à¤° à¤ªà¤µà¤¿à¤¤à¥à¤° à¤¸à¤¾à¤®à¤—à¥à¤°à¥€", en: "Pure sacred items" },
    image: "/media/services/puja-samagri.jpg",
  },
  {
    title: { hi: "à¤œà¤¨à¥à¤®à¤•à¥à¤‚à¤¡à¤²à¥€ à¤µà¤¿à¤¶à¥à¤²à¥‡à¤·à¤£", en: "Kundli Analysis" },
    sub: { hi: "à¤­à¤µà¤¿à¤·à¥à¤¯ à¤®à¤¾à¤°à¥à¤—à¤¦à¤°à¥à¤¶à¤¨ à¤•à¥‡ à¤²à¤¿à¤", en: "Life guidance" },
    image: "/media/services/kundli-vishleshan.jpg",
  },
  {
  title: { hi: "à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤…à¤·à¥à¤Ÿà¤• à¤¹à¤µà¤¨", en: "Baglamukhi Ashtak Havan" },
  sub: { hi: "à¤¸à¤¿à¤¦à¥à¤§à¤¿ à¤”à¤° à¤¸à¥à¤°à¤•à¥à¤·à¤¾ à¤•à¥‡ à¤²à¤¿à¤", en: "Protection & blessings" },
  image: "/media/services/ashtak-havan.jpg",
},
];

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <div className="w-full max-w-full overflow-x-hidden bg-temple-bg">
      {/* 1. MOBILE-FIRST HERO BANNER */}
      <section className="relative overflow-hidden border-b-2 border-temple-gold bg-gradient-to-b from-[#FFEAA9] via-[#FFF6DC] to-temple-bg pt-4 pb-6 sm:py-12">
        <div className="mx-auto max-w-7xl px-3 sm:px-6">
          <div className="grid items-center gap-4 lg:grid-cols-12 lg:gap-8">
            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border-2 border-temple-gold bg-white shadow-md sm:rounded-3xl sm:border-4">
                <SafeMediaImage
                  src={PANDIT_INFO.media.mandirBanner}
                  alt={t(PANDIT_INFO.templeName)}
                  fallbackLabel="à¥ à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤®à¤‚à¤¦à¤¿à¤°"
                  className="aspect-[16/9] w-full object-cover sm:aspect-[16/10]"
                />
              </div>
            </div>

            <div className="order-2 text-center lg:order-1 lg:col-span-6 lg:text-left">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-temple-gold bg-white/95 px-3 py-0.5 text-[11px] font-bold text-temple-saffron-dark shadow-2xs sm:px-4 sm:py-1 sm:text-sm">
                <span>ðŸª·</span>
                <span className="font-hindi">{t(UI_LABELS.jaiMataDi)}</span>
                <span>ðŸª·</span>
              </div>

              <h1 className="mt-2 font-hindi text-2xl font-bold leading-normal text-temple-maroon sm:text-4xl xl:text-[44px]">
                {t(PANDIT_INFO.templeName)}
              </h1>

              <p className="mt-1 font-hindi text-sm font-bold leading-normal text-temple-saffron-dark sm:text-xl">
                â€œ{t(PANDIT_INFO.tagline)}â€
              </p>

              <p className="mx-auto mt-1.5 max-w-xl text-xs leading-relaxed text-temple-text sm:text-sm md:text-base lg:mx-0">
                {t({
                  hi: "à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤•à¥€ à¤•à¥ƒà¤ªà¤¾ à¤¸à¥‡ à¤œà¥€à¤µà¤¨ à¤®à¥‡à¤‚ à¤¸à¥à¤–, à¤¶à¤¾à¤‚à¤¤à¤¿ à¤”à¤° à¤¸à¤«à¤²à¤¤à¤¾ à¤ªà¥à¤°à¤¾à¤ªà¥à¤¤ à¤•à¤°à¥‡à¤‚ â€” à¤ªà¤‚à¤¡à¤¿à¤¤ à¤ªà¤‚à¤•à¤œ à¤¶à¤°à¥à¤®à¤¾ à¤œà¥€ (7+ à¤µà¤°à¥à¤· à¤…à¤¨à¥à¤­à¤µ, à¤‰à¤œà¥à¤œà¥ˆà¤¨ à¤•à¤°à¥à¤®à¤•à¤¾à¤‚à¤¡)à¥¤",
                  en: "Receive peace, harmony, and blessings with Pandit Pankaj Sharma Ji (7+ yrs experience, Ujjain Karmakand) at Nalkheda.",
                })}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3 lg:justify-start">
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-1 rounded-full bg-gradient-to-r from-temple-saffron to-temple-gold px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:brightness-95 sm:px-6 sm:py-3 sm:text-sm"
                >
                  <span>ðŸª”</span>
                  <span>{t({ hi: "à¤ªà¥‚à¤œà¤¾ à¤¬à¥à¤• à¤•à¤°à¥‡à¤‚ â†’", en: "Book Puja â†’" })}</span>
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-1 rounded-full border border-temple-saffron bg-white px-5 py-2.5 text-xs font-bold text-temple-maroon shadow-2xs transition hover:bg-temple-card sm:px-6 sm:py-3 sm:text-sm"
                >
                  <span>
                    {t({ hi: "à¤¹à¤®à¤¾à¤°à¥‡ à¤¬à¤¾à¤°à¥‡ à¤®à¥‡à¤‚ à¤œà¤¾à¤¨à¥‡à¤‚ â†’", en: "About Pandit Ji â†’" })}
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. QUICK 6-ICON PILL STRIP */}
      <section className="w-full border-b border-temple-border bg-temple-surface py-2.5 sm:py-3">
        <div className="mx-auto grid max-w-7xl grid-cols-3 gap-1.5 px-3 sm:grid-cols-6 sm:gap-2.5 sm:px-6">
          {QUICK_STRIP.map((item, idx) => (
            <Link
              key={idx}
              href={item.href}
              className="flex min-w-0 items-center justify-center gap-1 rounded-xl border border-temple-border/80 bg-temple-card px-2 py-2 text-[11px] font-bold text-temple-maroon shadow-2xs transition hover:bg-temple-gold/25 sm:text-xs"
            >
              <span className="shrink-0 text-sm">{item.icon}</span>
              <span className="truncate font-hindi">{t(item.label)}</span>
            </Link>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-3 py-6 sm:px-6 sm:py-10">
        {/* 3. PANDIT JI + BIO + 8 SANKALP */}
        <section className="grid gap-4 lg:grid-cols-12 lg:gap-6">
          <div className="grid grid-cols-12 gap-3 lg:col-span-8 lg:grid-cols-12 lg:gap-6">
            <div className="col-span-5 sm:col-span-4">
              <div className="h-full overflow-hidden rounded-2xl border-2 border-temple-gold bg-temple-card shadow-xs">
                <SafeMediaImage
                  src={PANDIT_INFO.media.panditPortrait}
                  alt={t(PANDIT_INFO.name)}
                  fallbackLabel="à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€"
                  className="h-full min-h-[190px] w-full object-cover object-top"
                />
              </div>
            </div>

            <div className="col-span-7 flex flex-col justify-center rounded-2xl border border-temple-border bg-temple-surface p-3.5 text-center shadow-2xs sm:col-span-8 sm:p-6">
              <h2 className="font-hindi text-base font-bold leading-normal text-temple-maroon sm:text-2xl">
                ðŸª· {t({ hi: "à¤ªà¤‚à¤¡à¤¿à¤¤ à¤ªà¤‚à¤•à¤œ à¤¶à¤°à¥à¤®à¤¾ à¤œà¥€ à¤•à¥‡ à¤¬à¤¾à¤°à¥‡ à¤®à¥‡à¤‚", en: "About Pandit Ji" })} ðŸª·
              </h2>

              <p className="mt-1 text-[11px] font-bold text-temple-saffron-dark sm:text-sm">
                {t({ hi: "à¤ªà¤¿à¤¤à¤¾:", en: "Father:" })} {t(PANDIT_INFO.fatherName)} â€¢{" "}
                {t(PANDIT_INFO.experience)}
              </p>
              <p className="mt-0.5 text-[10px] font-semibold text-temple-text/80 sm:text-xs">
                {t(PANDIT_INFO.education)}
              </p>

              <p className="mt-2 line-clamp-4 text-[11px] leading-relaxed text-temple-text/90 sm:line-clamp-none sm:text-sm">
                {t({
                  hi: "à¤†à¤§à¥à¤¯à¤¾à¤¤à¥à¤®à¤¿à¤• à¤œà¥à¤žà¤¾à¤¨, à¤µà¥ˆà¤¦à¤¿à¤• à¤ªà¤°à¤‚à¤ªà¤°à¤¾ à¤”à¤° à¤µà¤°à¥à¤·à¥‹à¤‚ à¤•à¥‡ à¤…à¤¨à¥à¤­à¤µ à¤•à¥‡ à¤¸à¤¾à¤¥, à¤ªà¤‚à¤¡à¤¿à¤¤ à¤ªà¤‚à¤•à¤œ à¤¶à¤°à¥à¤®à¤¾ à¤œà¥€ à¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤•à¥€ à¤‰à¤ªà¤¾à¤¸à¤¨à¤¾ à¤”à¤° à¤µà¥ˆà¤¦à¤¿à¤• à¤•à¤°à¥à¤®à¤•à¤¾à¤‚à¤¡ à¤•à¥‡ à¤®à¤¾à¤§à¥à¤¯à¤® à¤¸à¥‡ à¤­à¤•à¥à¤¤à¥‹à¤‚ à¤•à¥‡ à¤œà¥€à¤µà¤¨ à¤®à¥‡à¤‚ à¤¸à¤•à¤¾à¤°à¤¾à¤¤à¥à¤®à¤• à¤Šà¤°à¥à¤œà¤¾ à¤•à¤¾ à¤¸à¤‚à¤šà¤¾à¤° à¤•à¤°à¤¤à¥‡ à¤¹à¥ˆà¤‚à¥¤",
                  en: "With Vedic knowledge, sacred tradition, and 7+ years of experience, Pandit Pankaj Sharma Ji guides devotees at Nalkheda.",
                })}
              </p>

              <div className="mt-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-temple-saffron to-temple-gold px-4 py-1.5 text-[11px] font-bold text-white shadow-2xs transition hover:brightness-95 sm:px-5 sm:py-2 sm:text-sm"
                >
                  <span>{t({ hi: "à¤”à¤° à¤ªà¤¢à¤¼à¥‡à¤‚ â†’", en: "Read More â†’" })}</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-temple-border bg-temple-card p-4 shadow-2xs sm:p-5 lg:col-span-4">
            <h3 className="text-center font-hindi text-base font-bold leading-normal text-temple-maroon sm:text-lg">
              {t({ hi: "à¤¹à¤®à¤¾à¤°à¥‡ 8 à¤¸à¤‚à¤•à¤²à¥à¤ª", en: "Our 8 Resolves" })}
            </h3>
            <ul className="mt-2.5 space-y-1 text-[11px] sm:text-[13px]">
              {EIGHT_SANKALP.map((sankalp, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2 rounded-lg bg-temple-bg/90 px-2.5 py-1 font-medium text-temple-maroon"
                >
                  <span className="mt-0.5 text-temple-saffron">âœ”</span>
                  <span>{t(sankalp)}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 4. MAJOR PUJA SERVICES ROW */}
        <section className="mt-10 sm:mt-12">
          <div className="flex items-center justify-center gap-2 text-center sm:gap-3">
            <span className="hidden h-0.5 w-10 bg-temple-gold sm:inline-block" />
            <span className="text-temple-saffron">ðŸª·</span>
            <h2 className="font-hindi text-lg font-bold leading-normal text-temple-maroon sm:text-3xl">
              {t({ hi: "à¤¹à¤®à¤¾à¤°à¥€ à¤ªà¥à¤°à¤®à¥à¤– à¤ªà¥‚à¤œà¤¾ à¤¸à¥‡à¤µà¤¾à¤à¤‚", en: "Major Puja Services" })}
            </h2>
            <span className="text-temple-saffron">ðŸª·</span>
            <span className="hidden h-0.5 w-10 bg-temple-gold sm:inline-block" />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
            {FIVE_MAJOR_PUJAS.map((item, idx) => (
              <Link
                key={idx}
                href="/services"
                className="group overflow-hidden rounded-2xl border border-temple-border bg-temple-card text-center shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <SafeMediaImage
                  src={item.image}
                  alt={t(item.title)}
                  fallbackLabel="à¥"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="p-2.5 sm:p-3">
                  <h3 className="font-hindi text-xs font-bold leading-normal text-temple-maroon sm:text-base">
                    {t(item.title)}
                  </h3>
                  <p className="mt-0.5 text-[10px] text-temple-text/80 sm:text-[11px]">
                    {t(item.sub)}
                  </p>
                  <span className="mt-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-temple-saffron/15 text-xs font-bold text-temple-saffron-dark group-hover:bg-temple-saffron group-hover:text-white">
                    â†’
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 5. HAVAN PACKAGES SECTION */}
        <section className="mt-12 sm:mt-14">
          <div className="flex items-center justify-center gap-2 text-center sm:gap-3">
            <span className="hidden h-0.5 w-10 bg-temple-gold sm:inline-block" />
            <span className="text-temple-saffron">ðŸ”¥</span>
            <h2 className="font-hindi text-lg font-bold leading-normal text-temple-maroon sm:text-3xl">
              {t({ hi: "à¤¹à¤µà¤¨ à¤¸à¥‡à¤µà¤¾à¤à¤‚ à¤à¤µà¤‚ à¤ªà¥ˆà¤•à¥‡à¤œ", en: "Havan Packages" })}
            </h2>
            <span className="text-temple-saffron">ðŸ”¥</span>
            <span className="hidden h-0.5 w-10 bg-temple-gold sm:inline-block" />
          </div>

          <div className="mt-5 sm:mt-6">
            <HavanPricingCards />
          </div>
        </section>

        {/* 6. SPLIT GALLERY + TESTIMONIALS ROW */}
        <section className="mt-12 grid gap-5 lg:mt-14 lg:grid-cols-12 lg:gap-6">
          <div className="rounded-2xl border border-temple-border bg-temple-surface p-4 shadow-2xs sm:p-5 lg:col-span-7">
            <h3 className="text-center font-hindi text-lg font-bold leading-normal text-temple-maroon sm:text-xl">
              ðŸª· {t({ hi: "à¤¹à¤®à¤¾à¤°à¥€ Gallery", en: "Our Gallery" })} ðŸª·
            </h3>

            <div className="mt-3 grid grid-cols-3 gap-2 sm:mt-4 sm:gap-3">
              <SafeMediaImage
                src="/media/mandir/mandir-1.jpg"
                alt={t({ hi: "à¤®à¤‚à¤¦à¤¿à¤° à¤¦à¤°à¥à¤¶à¤¨", en: "Temple Darshan" })}
                fallbackLabel="à¤®à¤‚à¤¦à¤¿à¤°"
                className="aspect-[4/3] w-full rounded-xl border border-temple-border object-cover"
              />
              <SafeMediaImage
                src="/media/havan/havan-1.jpg"
                alt={t({ hi: "à¤¹à¤µà¤¨ à¤•à¥à¤‚à¤¡", en: "Havan Kund" })}
                fallbackLabel="à¤¹à¤µà¤¨"
                className="aspect-[4/3] w-full rounded-xl border border-temple-border object-cover"
              />
              <SafeMediaImage
                src="/media/pandit/pandit-2.jpg"
                alt={t({ hi: "à¤ªà¥‚à¤œà¤¾ à¤…à¤¨à¥à¤·à¥à¤ à¤¾à¤¨", en: "Puja Ritual" })}
                fallbackLabel="à¤ªà¥‚à¤œà¤¾"
                className="aspect-[4/3] w-full rounded-xl border border-temple-border object-cover"
              />
            </div>

            <div className="mt-3 text-center sm:mt-4">
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1 rounded-full bg-temple-saffron px-4 py-1.5 text-xs font-bold text-white transition hover:bg-temple-saffron-dark"
              >
                <span>
                  {t({
                    hi: "à¤¸à¤­à¥€ à¤«à¥‹à¤Ÿà¥‹ à¤µ à¤µà¥€à¤¡à¤¿à¤¯à¥‹ à¤¦à¥‡à¤–à¥‡à¤‚ â†’",
                    en: "View All Photos & Videos â†’",
                  })}
                </span>
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-temple-border bg-temple-card p-4 text-center shadow-2xs sm:p-5 lg:col-span-5">
            <div>
              <h3 className="font-hindi text-lg font-bold leading-normal text-temple-maroon sm:text-xl">
                ðŸª· {t({ hi: "à¤­à¤•à¥à¤¤à¥‹à¤‚ à¤•à¥‡ à¤…à¤¨à¥à¤­à¤µ", en: "Devotee Reviews" })} ðŸª·
              </h3>
              <p className="mt-1.5 text-sm text-temple-gold">â˜…â˜…â˜…â˜…â˜…</p>
              <p className="mt-1.5 text-xs leading-relaxed text-temple-text/90 sm:text-sm">
                {t({
                  hi: "â€œà¤®à¤¾à¤ à¤¬à¤—à¤²à¤¾à¤®à¥à¤–à¥€ à¤®à¤‚à¤¦à¤¿à¤° à¤¨à¤²à¤–à¥‡à¤¡à¤¼à¤¾ à¤®à¥‡à¤‚ à¤ªà¤‚à¤¡à¤¿à¤¤ à¤œà¥€ à¤¦à¥à¤µà¤¾à¤°à¤¾ à¤ªà¥‚à¤œà¤¾ à¤”à¤° à¤¹à¤µà¤¨ à¤•à¤°à¤¾à¤¨à¥‡ à¤•à¥‡ à¤¬à¤¾à¤¦ à¤œà¥€à¤µà¤¨ à¤®à¥‡à¤‚ à¤¸à¤•à¤¾à¤°à¤¾à¤¤à¥à¤®à¤• à¤Šà¤°à¥à¤œà¤¾ à¤”à¤° à¤¶à¤¾à¤‚à¤¤à¤¿ à¤•à¤¾ à¤…à¤¨à¥à¤­à¤µ à¤¹à¥à¤†à¥¤â€",
                  en: "â€œAfter performing Puja and Havan with Pandit Ji at Maa Baglamukhi Temple Nalkheda, we experienced peace and positive energy.â€",
                })}
              </p>
              <p className="mt-2 text-xs font-bold text-temple-maroon">
                â€”{" "}
                {t({
                  hi: "à¤­à¤•à¥à¤¤ à¤ªà¤°à¤¿à¤µà¤¾à¤°, à¤¨à¤²à¤–à¥‡à¤¡à¤¼à¤¾ / à¤•à¥‹à¤Ÿà¤¾",
                  en: "Devotee Family, Nalkheda / Kota",
                })}
              </p>
            </div>

            <div className="mt-3 sm:mt-4">
              <Link
                href="/testimonials"
                className="text-xs font-bold text-temple-saffron-dark underline hover:text-temple-maroon"
              >
                {t({ hi: "à¤¸à¤­à¥€ à¤…à¤¨à¥à¤­à¤µ à¤ªà¤¢à¤¼à¥‡à¤‚ â†’", en: "Read All Reviews â†’" })}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}