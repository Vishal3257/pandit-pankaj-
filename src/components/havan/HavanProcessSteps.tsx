"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

const STEPS = [
  {
    step: "1",
    title: { hi: "संकल्प एवं परामर्श", en: "Sankalp & Consultation" },
    desc: {
      hi: "अपनी आवश्यकता, नाम, गोत्र व शुभ समय के अनुसार अनुष्ठान की रूपरेखा तय करें।",
      en: "Clarify your sankalp, details, and preferred timing for the ritual.",
    },
  },
  {
    step: "2",
    title: { hi: "विधि एवं सामग्री तैयारी", en: "Procedure & Preparation" },
    desc: {
      hi: "शास्त्रोक्त हवन, पूजन एवं निर्धारित जड़ी-बूटी सामग्री की व्यवस्था की जाती है।",
      en: "Arrangements are made as per traditional puja, havan, and herb guidelines.",
    },
  },
  {
    step: "3",
    title: { hi: "वैदिक पूजन व आहुति", en: "Vedic Puja & Offerings" },
    desc: {
      hi: "मंत्रोच्चार के साथ विधिवत पूजन, हवन आहुति एवं पूर्णाहुति संपन्न होती है।",
      en: "Worship, havan offerings, and purnahuti are performed with Vedic chanting.",
    },
  },
];

export function HavanProcessSteps() {
  const { t } = useLanguage();

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {STEPS.map((item) => (
        <div
          key={item.step}
          className="rounded-3xl border-2 border-temple-gold bg-temple-card p-6 shadow-xs"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-temple-maroon font-bold text-white">
            {item.step}
          </span>
          <h3 className="mt-3 font-hindi text-lg font-bold text-temple-maroon">
            {t(item.title)}
          </h3>
          <p className="mt-1.5 font-hindi text-xs leading-relaxed text-temple-text/85 sm:text-sm">
            {t(item.desc)}
          </p>
        </div>
      ))}
    </div>
  );
}