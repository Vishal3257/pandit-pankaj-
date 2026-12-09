﻿"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO, UI_LABELS } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

interface GalleryItem {
  id: string;
  category: "mandir" | "havan" | "puja";
  src: string;
  title: { hi: string; en: string };
  caption: { hi: string; en: string };
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "mandir-1",
    category: "mandir",
    src: "/media/mandir/mandir-banner.jpg",
    title: {
      hi: "माँ बगलामुखी मंदिर, नलखेड़ा",
      en: "Maa Baglamukhi Temple, Nalkheda",
    },
    caption: {
      hi: "नलखेड़ा स्थित पवित्र मंदिर परिसर एवं आध्यात्मिक वातावरण।",
      en: "Sacred temple premises and devotional atmosphere in Nalkheda.",
    },
  },
  {
    id: "havan-1",
    category: "havan",
    src: "/media/mandir/mandir-banner.jpg",
    title: {
      hi: "वैदिक हवन एवं आहुति अनुष्ठान",
      en: "Vedic Havan & Offering Ritual",
    },
    caption: {
      hi: "शास्त्रोक्त मंत्रोच्चार एवं जड़ी-बूटी सामग्री के साथ हवन।",
      en: "Havan performed with Vedic mantras and sacred herbs.",
    },
  },
  {
    id: "puja-1",
    category: "puja",
    src: "/media/mandir/mandir-banner.jpg",
    title: {
      hi: "विशेष पूजा एवं संकल्प दर्शन",
      en: "Special Puja & Sankalp Darshan",
    },
    caption: {
      hi: "भक्तों के कल्याण एवं शुभ संकल्प हेतु विधिवत पूजन।",
      en: "Traditional worship for devotees' well-being and sankalp.",
    },
  },
];

export default function GalleryPage() {
  const { locale, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | "mandir" | "havan" | "puja"
  >("all");
  const whatsappUrl = getWhatsAppBookingUrl(locale);

  const filteredItems =
    selectedCategory === "all"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <div className="rounded-3xl border-2 border-temple-gold bg-gradient-to-br from-[#FFFDF7] via-[#FFF6DC] to-[#FFEAB8] p-6 text-center shadow-xs sm:p-8">
        <p className="font-hindi text-xs font-bold text-temple-saffron-dark sm:text-sm">
          {t(UI_LABELS.jaiMataDi)} • {t(PANDIT_INFO.templeName)}
        </p>
        <h1 className="mt-2 font-hindi text-2xl font-bold text-temple-maroon sm:text-4xl">
          {t({
            hi: "मंदिर, पूजा एवं हवन गैलरी",
            en: "Mandir, Puja & Havan Gallery",
          })}
        </h1>
        <p className="mx-auto mt-2 max-w-2xl font-hindi text-xs text-temple-text/85 sm:text-base">
          {t({
            hi: "नलखेड़ा स्थित माँ बगलामुखी धाम, वैदिक हवन एवं विशेष अनुष्ठानों की झलक।",
            en: "Glimpses of Maa Baglamukhi Dham in Nalkheda, Vedic havans, and sacred rituals.",
          })}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          {(
            [
              { key: "all", hi: "सभी", en: "All" },
              { key: "mandir", hi: "मंदिर", en: "Mandir" },
              { key: "havan", hi: "हवन", en: "Havan" },
              { key: "puja", hi: "पूजा", en: "Puja" },
            ] as const
          ).map((tab) => {
            const active = selectedCategory === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setSelectedCategory(tab.key)}
                className={`rounded-full px-4 py-1.5 font-hindi text-xs font-bold transition sm:text-sm ${
                  active
                    ? "bg-temple-maroon text-white shadow-2xs"
                    : "border border-temple-gold bg-white text-temple-maroon hover:bg-[#FFF3D1]"
                }`}
              >
                {t({ hi: tab.hi, en: tab.en })}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="overflow-hidden rounded-3xl border-2 border-temple-gold bg-temple-card shadow-xs transition hover:-translate-y-1 hover:shadow-md"
          >
            <img
              src={item.src}
              alt={t(item.title)}
              className="h-52 w-full object-cover"
            />
            <div className="p-5">
              <h2 className="font-hindi text-lg font-bold text-temple-maroon">
                {t(item.title)}
              </h2>
              <p className="mt-1.5 font-hindi text-xs leading-relaxed text-temple-text/85 sm:text-sm">
                {t(item.caption)}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-3 rounded-3xl border border-temple-gold bg-[#FFF6DC] p-6 text-center">
        <Link
          href="/services"
          className="rounded-2xl bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-5 py-2.5 font-hindi text-xs font-bold text-white shadow-2xs transition hover:brightness-95 sm:text-sm"
        >
          {t({ hi: "पूजा एवं हवन पैकेज देखें", en: "View Puja & Havan Packages" })}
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
    </main>
  );
}