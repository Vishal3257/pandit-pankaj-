"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const FEATURED = [
  {
    title: { hi: "माँ बगलामुखी पूजा एवं हवन", en: "Maa Baglamukhi Puja & Havan" },
    desc: {
      hi: "वैदिक मंत्रोच्चार एवं शास्त्रोक्त विधि से विशेष संकल्प व आहुति।",
      en: "Traditional Vedic worship, sankalp, and offerings.",
    },
    href: "/services",
    cta: { hi: "विवरण देखें", en: "View Details" },
  },
  {
    title: { hi: "41 एवं 108 जड़ी-बूटी अनुष्ठान", en: "41 & 108 Herbs Rituals" },
    desc: {
      hi: "औषधीय एवं तांत्रोक्त हवन के माध्यम से विशेष कृपा व शुभ फल।",
      en: "Special medicinal and tantrokt havan rituals for divine grace.",
    },
    href: "/services",
    cta: { hi: "हवन देखें", en: "View Havans" },
  },
  {
    title: { hi: "मुहूर्त एवं व्यक्तिगत परामर्श", en: "Muhurat & Guidance" },
    desc: {
      hi: "पूजा, हवन एवं मंदिर दर्शन से जुड़े सभी प्रश्नों के लिए सीधा मार्गदर्शन।",
      en: "Direct guidance for puja, havan, and temple darshan queries.",
    },
    href: "/contact",
    cta: { hi: "संपर्क करें", en: "Contact Us" },
  },
];

export function FeaturedServices() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto mt-8 max-w-7xl px-4 sm:px-6">
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {FEATURED.map((item, index) => (
          <div
            key={index}
            className="flex flex-col justify-between rounded-3xl border-2 border-temple-gold bg-temple-card p-6 shadow-xs"
          >
            <div>
              <h3 className="font-hindi text-xl font-bold text-temple-maroon">
                {t(item.title)}
              </h3>
              <p className="mt-2 font-hindi text-sm leading-relaxed text-temple-text/85">
                {t(item.desc)}
              </p>
            </div>

            <div className="mt-5">
              <Link
                href={item.href}
                className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-4 py-2.5 font-hindi text-xs font-bold text-white shadow-2xs transition hover:brightness-95 sm:text-sm"
              >
                {t(item.cta)}
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}