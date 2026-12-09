"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const QUICK_ITEMS = [
  { href: "/services", hi: "सामान्य हवन", en: "Samanya Havan" },
  { href: "/services", hi: "विशेष हवन", en: "Vishesh Havan" },
  { href: "/services", hi: "41 औषधीय हवन", en: "41 Herbs Havan" },
  { href: "/services", hi: "लाल मिर्च तांत्रोक्त हवन", en: "Lal Mirch Tantrokt" },
  { href: "/services", hi: "ललिता त्रिपुरसुंदरी हवन", en: "Lalita Tripursundari" },
  { href: "/mandir", hi: "मंदिर दर्शन", en: "Mandir Darshan" },
  { href: "/contact", hi: "संपर्क व परामर्श", en: "Contact & Guidance" },
];

export function QuickServiceStrip() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto mt-5 max-w-7xl px-4 sm:px-6">
      <div className="flex flex-wrap items-center justify-center gap-2 rounded-2xl border border-temple-gold bg-white/90 p-3 shadow-2xs">
        {QUICK_ITEMS.map((item, index) => (
          <Link
            key={index}
            href={item.href}
            className="rounded-full border border-temple-gold/80 bg-[#FFF6DC] px-3.5 py-1.5 font-hindi text-xs font-bold text-temple-maroon transition hover:bg-temple-saffron hover:text-white sm:text-sm"
          >
            {t({ hi: item.hi, en: item.en })}
          </Link>
        ))}
      </div>
    </section>
  );
}