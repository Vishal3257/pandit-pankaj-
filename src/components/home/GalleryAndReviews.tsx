"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO, UI_LABELS } from "@/data/templeData";

const REVIEWS = [
  {
    name: { hi: "राजेश शर्मा", en: "Rajesh Sharma" },
    place: { hi: "इंदौर", en: "Indore" },
    text: {
      hi: "नलखेड़ा आकर माँ बगलामुखी के दर्शन और हवन का अनुभव अत्यंत शांतिपूर्ण व श्रद्धापूर्ण रहा।",
      en: "Visiting Nalkheda for Maa Baglamukhi darshan and havan was a deeply peaceful and sacred experience.",
    },
  },
  {
    name: { hi: "सुनीता वर्मा", en: "Sunita Verma" },
    place: { hi: "भोपाल", en: "Bhopal" },
    text: {
      hi: "विधि-विधान और समय की स्पष्ट जानकारी पहले ही मिल गई, जिससे पूरा अनुष्ठान सुगमता से संपन्न हुआ।",
      en: "Clear guidance on procedure and timing beforehand made the entire ritual smooth and reassuring.",
    },
  },
  {
    name: { hi: "अमित जोशी", en: "Amit Joshi" },
    place: { hi: "जयपुर", en: "Jaipur" },
    text: {
      hi: "वैदिक मंत्रोच्चार और आध्यात्मिक वातावरण ने मन को सकारात्मक ऊर्जा और विश्वास प्रदान किया।",
      en: "The Vedic chanting and temple atmosphere brought calm, clarity, and devotion.",
    },
  },
];

export function GalleryAndReviews() {
  const { t } = useLanguage();

  return (
    <section className="mx-auto mt-10 max-w-7xl px-4 sm:px-6">
      <div className="mb-6 text-center">
        <p className="font-hindi text-xs font-bold text-temple-saffron-dark sm:text-sm">
          {t(UI_LABELS.jaiMataDi)} • {t(PANDIT_INFO.templeName)}
        </p>
        <h2 className="mt-1 font-hindi text-2xl font-bold text-temple-maroon sm:text-3xl">
          {t({ hi: "श्रद्धालुओं के अनुभव", en: "Devotee Experiences" })}
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {REVIEWS.map((rev, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-between rounded-3xl border-2 border-temple-gold bg-temple-card p-6 shadow-xs"
          >
            <p className="font-hindi text-sm leading-relaxed text-temple-text/90">
              “{t(rev.text)}”
            </p>
            <div className="mt-4 border-t border-temple-border pt-3">
              <p className="font-hindi text-sm font-bold text-temple-maroon">
                {t(rev.name)}
              </p>
              <p className="font-hindi text-xs text-temple-text/75">
                {t(rev.place)}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-center">
        <Link
          href="/gallery"
          className="inline-flex items-center justify-center rounded-2xl border-2 border-temple-saffron bg-white px-5 py-2.5 font-hindi text-xs font-bold text-temple-maroon transition hover:bg-temple-surface sm:text-sm"
        >
          {t({ hi: "मंदिर गैलरी देखें", en: "View Mandir Gallery" })}
        </Link>
      </div>
    </section>
  );
}