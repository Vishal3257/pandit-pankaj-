"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LocalizedString, useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO, UI_LABELS } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

function SafeMandirMedia({
  src,
  alt,
  className = "",
  fallbackLabel = "ॐ माँ बगलामुखी",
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
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FFE5A8] via-[#FFF4DC] to-[#FFD275] p-4 text-center font-hindi text-xl font-bold text-temple-maroon ${className}`}
      >
        <span>{fallbackLabel}</span>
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

const MANDIR_KHOOBIYA: {
  icon: string;
  title: LocalizedString;
}[] = [
  {
    icon: "🪷",
    title: {
      hi: "सिद्ध शक्तिपीठ की दिव्यता",
      en: "Divinity of Sacred Siddhapeeth",
    },
  },
  {
    icon: "🔥",
    title: {
      hi: "हवन एवं महायज्ञ परंपरा",
      en: "Ancient Havan & Yagya Tradition",
    },
  },
  {
    icon: "📜",
    title: {
      hi: "वैदिक कर्मकांड साधना",
      en: "Authentic Vedic Karmakand",
    },
  },
  {
    icon: "✨",
    title: {
      hi: "सकारात्मक एवं शांत वातावरण",
      en: "Peaceful & Uplifting Atmosphere",
    },
  },
  {
    icon: "🙏",
    title: {
      hi: "भक्तों की अटूट आस्था",
      en: "Unshakable Devotee Faith",
    },
  },
  {
    icon: "🪔",
    title: {
      hi: "शुभ मुहूर्त में विशेष अनुष्ठान",
      en: "Special Rituals on Muhurat",
    },
  },
];

const TRAVEL_ROUTES: {
  icon: string;
  title: LocalizedString;
  desc: LocalizedString;
}[] = [
  {
    icon: "🛣️",
    title: {
      hi: "उज्जैन व आगर मालवा से मार्ग",
      en: "Route from Ujjain & Agar Malwa",
    },
    desc: {
      hi: "उज्जैन से आगर मालवा होते हुए नलखेड़ा के लिए नियमित बस व टैक्सी सुविधा उपलब्ध है।",
      en: "Regular buses and cabs connect Nalkheda via Ujjain and Agar Malwa.",
    },
  },
  {
    icon: "🧭",
    title: {
      hi: "कोटा, झालावाड़ व सुसनेर से मार्ग",
      en: "Route from Kota, Jhalawar & Susner",
    },
    desc: {
      hi: "सुसनेर व आगर रोड के माध्यम से सड़क मार्ग से सरलता से नलखेड़ा माँ बगलामुखी मंदिर पहुंचा जा सकता है।",
      en: "Easily accessible by road via Susner and regional highway routes.",
    },
  },
  {
    icon: "🚆",
    title: {
      hi: "निकटतम रेलवे स्टेशन व मार्ग",
      en: "Nearest Rail & Road Connectivity",
    },
    desc: {
      hi: "उज्जैन जंक्शन प्रमुख रेल केंद्र है; वहाँ से सड़क मार्ग द्वारा मंदिर तक यात्रा की जा सकती है।",
      en: "Ujjain Junction is the major nearby rail hub connected by road to Nalkheda.",
    },
  },
];

export default function MandirPage() {
  const { locale, t } = useLanguage();

  const mapQuery = encodeURIComponent(
    "Maa Baglamukhi Temple Nalkheda Agar Malwa Madhya Pradesh"
  );
  const mapEmbedSrc = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
  const mapOpenUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  return (
    <div className="w-full max-w-full overflow-x-hidden bg-temple-bg">
      {/* 1. HERO BANNER (Matching Editorial Warm Golden-Saffron Look) */}
      <section className="relative overflow-hidden border-b-2 border-temple-gold bg-gradient-to-r from-[#FFFDF7] via-[#FFF6DC] to-[#FFE7B0] py-7 sm:py-12">
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 sm:px-6 lg:grid-cols-12">
          <div className="text-center lg:col-span-7 lg:text-left">
            <p className="font-hindi text-xs font-bold text-temple-saffron-dark sm:text-sm">
              {t({
                hi: "— ॥ श्री माँ बगलामुखी धाम ॥ —",
                en: "— || Shri Maa Baglamukhi Dham || —",
              })}
            </p>

            <h1 className="mt-1 font-hindi text-3xl font-bold leading-normal text-temple-maroon sm:text-5xl">
              {t(PANDIT_INFO.templeName)}
            </h1>

            <p className="mt-1.5 font-hindi text-xs font-bold leading-relaxed text-temple-text/90 sm:text-base">
              {t({
                hi: "नलखेड़ा (जिला आगर मालवा, म.प्र.) स्थित प्राचीन सिद्ध शक्तिपीठ — आस्था, तप और दिव्य कृपा का पावन केंद्र।",
                en: "Ancient Siddha Shaktipeeth in Nalkheda (Dist. Agar Malwa, M.P.) — a sacred center of faith and grace.",
              })}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-4 py-1 text-xs font-bold text-white shadow-2xs sm:text-sm">
                <span>
                  {t({
                    hi: "सिद्धपीठ • नलखेड़ा, आगर मालवा",
                    en: "Siddhapeeth • Nalkheda, Agar Malwa",
                  })}
                </span>
              </span>
              <Link
                href="/puja-havan"
                className="inline-flex items-center gap-1.5 rounded-full border border-temple-saffron bg-white px-4 py-1 text-xs font-bold text-temple-maroon transition hover:bg-temple-card sm:text-sm"
              >
                <span>🔥</span>
                <span>
                  {t({ hi: "पूजा एवं हवन देखें →", en: "Puja & Havan →" })}
                </span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border-2 border-temple-gold bg-white shadow-md">
              <SafeMandirMedia
                src={PANDIT_INFO.media.mandirBanner}
                alt={t(PANDIT_INFO.templeName)}
                className="aspect-[16/10] w-full object-cover object-center saturate-110 contrast-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#5C1D0C]/75 via-[#5C1D0C]/25 to-transparent px-4 py-2 text-left">
                <p className="font-hindi text-xs font-bold text-[#FFE59E] sm:text-sm">
                  📍 {t(PANDIT_INFO.location)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-3 py-8 sm:px-6 sm:py-10">
        {/* 2. MANDIR KATHA & PAURANIK RAHASYA */}
        <section className="grid gap-6 lg:grid-cols-12">
          {/* Pauranik Katha */}
          <div className="rounded-2xl border border-temple-border bg-temple-surface p-5 shadow-2xs sm:p-6 lg:col-span-6">
            <div className="flex items-center gap-2">
              <span className="text-xl text-temple-saffron">📖</span>
              <h2 className="font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-2xl">
                {t({
                  hi: "मंदिर की पौराणिक कथा",
                  en: "Sacred Mythological Story",
                })}
              </h2>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-temple-text/90 sm:text-sm">
              {t({
                hi: "मान्यता के अनुसार, द्वापर युग में कुरुक्षेत्र के धर्मयुद्ध से पूर्व भगवान श्रीकृष्ण और अर्जुन ने विजय, रणनीतिक बल तथा प्रतिकूल परिस्थितियों के शमन के लिए माँ बगलामुखी की आराधना की थी। माँ की कृपा और स्तंभन शक्ति से धर्म की विजय का मार्ग प्रशस्त हुआ।",
                en: "According to sacred tradition, prior to the Kurukshetra war in the Dwapar era, Lord Krishna and Arjuna invoked Maa Baglamukhi for strength, clarity, and victory of Dharma.",
              })}
            </p>

            <p className="mt-2.5 text-xs leading-relaxed text-temple-text/90 sm:text-sm">
              {t({
                hi: "नलखेड़ा की यह पावन भूमि प्राचीन काल से तप, हवन और साधना का केंद्र रही है। यहाँ श्रद्धालु सत्य, न्याय, शांति और जीवन की बाधाओं से मुक्ति की प्रार्थना के साथ माँ के दरबार में आते हैं।",
                en: "This sacred land of Nalkheda has long been a center of penance, Havan, and devotion where devotees seek peace, clarity, and protection.",
              })}
            </p>
          </div>

          {/* Pauranik Rahasya & Siddhapeeth Tatva */}
          <div className="rounded-2xl border border-temple-border bg-temple-card p-5 shadow-2xs sm:p-6 lg:col-span-6">
            <div className="flex items-center gap-2">
              <span className="text-xl text-temple-saffron">🔱</span>
              <h2 className="font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-2xl">
                {t({
                  hi: "पौराणिक रहस्य एवं सिद्धपीठ महत्व",
                  en: "Mystic Lore & Siddhapeeth Essence",
                })}
              </h2>
            </div>

            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-temple-text/90 sm:text-sm">
              <li className="rounded-xl bg-temple-bg/95 px-3.5 py-2.5 shadow-2xs">
                <p className="font-hindi font-bold text-temple-maroon">
                  {t({
                    hi: "पीत (पीला) स्वरूप की विशेषता:",
                    en: "Significance of the Golden-Yellow Form:",
                  })}
                </p>
                <p className="mt-0.5">
                  {t({
                    hi: "माँ बगलामुखी को पीतांबरा भी कहा जाता है—पीला रंग ज्ञान, तेज, स्थिरता और आध्यात्मिक ऊर्जा का प्रतीक माना जाता है।",
                    en: "Maa Baglamukhi is also revered as Pitambara—golden-yellow symbolizes radiance, steadiness, and spiritual focus.",
                  })}
                </p>
              </li>

              <li className="rounded-xl bg-temple-bg/95 px-3.5 py-2.5 shadow-2xs">
                <p className="font-hindi font-bold text-temple-maroon">
                  {t({
                    hi: "स्तंभन शक्ति का आध्यात्मिक अर्थ:",
                    en: "Spiritual Meaning of Stambhan:",
                  })}
                </p>
                <p className="mt-0.5">
                  {t({
                    hi: "‘स्तंभन’ का वास्तविक भाव मन की चंचलता, व्यर्थ वाणी, क्रोध और जीवन की अवरोधक ऊर्जाओं को शांत कर संतुलन स्थापित करना है।",
                    en: "In spiritual tradition, Stambhan signifies calming inner restlessness, harsh speech, and obstacles to restore balance.",
                  })}
                </p>
              </li>
            </ul>
          </div>
        </section>

        {/* 3. MANDIR KI KHOOBIYA (6 BOXES GRID) */}
        <section className="mt-12">
          <div className="flex items-center justify-center gap-2 text-center sm:gap-3">
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
            <span className="text-temple-saffron">🪷</span>
            <h2 className="font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-3xl">
              {t({
                hi: "॥ मंदिर की प्रमुख खूबियां ॥",
                en: "|| Key Highlights of the Temple ||",
              })}
            </h2>
            <span className="text-temple-saffron">🪷</span>
            <span className="hidden h-0.5 w-12 bg-temple-gold sm:inline-block" />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
            {MANDIR_KHOOBIYA.map((item, idx) => (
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
        </section>

        {/* 4. MANDIR DARSHAN GALLERY ROW */}
        <section className="mt-12">
          <h2 className="text-center font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-3xl">
            🪷 {t({ hi: "मंदिर परिसर की झलकियां", en: "Temple Darshan Views" })} 🪷
          </h2>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="overflow-hidden rounded-2xl border-2 border-temple-gold bg-temple-card shadow-2xs">
              <SafeMandirMedia
                src="/media/mandir/mandir-1.jpg"
                alt={t(PANDIT_INFO.templeName)}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border-2 border-temple-gold bg-temple-card shadow-2xs">
              <SafeMandirMedia
                src="/media/mandir/mandir-2.jpg"
                alt={t(PANDIT_INFO.templeName)}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border-2 border-temple-gold bg-temple-card shadow-2xs">
              <SafeMandirMedia
                src="/media/mandir/mandir-3.jpg"
                alt={t(PANDIT_INFO.templeName)}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* 5. AANE-JANE KA RASTA + PROPER MAP */}
        <section className="mt-12 rounded-3xl border border-temple-border bg-temple-surface p-5 shadow-2xs sm:p-8">
          <div className="flex items-center justify-center gap-2 text-center">
            <span className="text-temple-saffron">📍</span>
            <h2 className="font-hindi text-xl font-bold leading-normal text-temple-maroon sm:text-3xl">
              {t({
                hi: "मंदिर आने-जाने का रास्ता एवं मानचित्र",
                en: "How to Reach & Temple Map",
              })}
            </h2>
            <span className="text-temple-saffron">📍</span>
          </div>

          <div className="mt-6 grid items-stretch gap-6 lg:grid-cols-12">
            {/* Routes Column */}
            <div className="space-y-3 lg:col-span-5">
              {TRAVEL_ROUTES.map((route, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-temple-border bg-temple-card p-4 shadow-2xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{route.icon}</span>
                    <h3 className="font-hindi text-sm font-bold text-temple-maroon sm:text-base">
                      {t(route.title)}
                    </h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-temple-text/85 sm:text-sm">
                    {t(route.desc)}
                  </p>
                </div>
              ))}

              <div className="rounded-2xl border border-temple-gold bg-white p-4 text-center shadow-2xs">
                <p className="font-hindi text-xs font-bold text-temple-maroon sm:text-sm">
                  {t({
                    hi: "पंडित पंकज शर्मा जी से मार्गदर्शन व बुकिंग के लिए संपर्क करें",
                    en: "Contact Pandit Pankaj Sharma Ji for Guidance & Booking",
                  })}
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
                  <a
                    href={`tel:${PANDIT_INFO.primaryPhone}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-4 py-2 text-xs font-bold text-white shadow-2xs transition hover:brightness-95"
                  >
                    <span>📞</span>
                    <span>{t(UI_LABELS.callNow)}</span>
                  </a>
                  <a
                    href={getWhatsAppBookingUrl(locale)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-temple-saffron bg-temple-card px-4 py-2 text-xs font-bold text-temple-maroon transition hover:bg-temple-gold/20"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-temple-whatsapp" />
                    <span>{t(UI_LABELS.whatsappConnect)}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Proper Embedded Map Column */}
            <div className="flex flex-col justify-between overflow-hidden rounded-2xl border-2 border-temple-gold bg-white shadow-sm lg:col-span-7">
              <div className="relative min-h-[300px] w-full flex-1 sm:min-h-[360px]">
                <iframe
                  title={t(PANDIT_INFO.templeName)}
                  src={mapEmbedSrc}
                  className="h-full min-h-[300px] w-full border-0 sm:min-h-[360px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-temple-border bg-temple-card px-4 py-3">
                <p className="text-xs font-semibold text-temple-maroon">
                  📍 {t(PANDIT_INFO.templeName)} — {t(PANDIT_INFO.location)}
                </p>
                <a
                  href={mapOpenUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-4 py-1.5 text-xs font-bold text-white shadow-2xs transition hover:brightness-95"
                >
                  <span>
                    {t({
                      hi: "Google Maps में खोलें →",
                      en: "Open in Google Maps →",
                    })}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}