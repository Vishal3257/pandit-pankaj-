"use client";

import React from "react";
import { LocalizedString, useLanguage } from "@/context/LanguageContext";
import { PANDIT_INFO } from "@/data/templeData";
import { getWhatsAppBookingUrl } from "@/utils/whatsapp";
import { WhatsAppIcon } from "@/components/shared/SocialIcons";

interface HavanPackageItem {
  id: string;
  tag: LocalizedString;
  featuredBadge?: LocalizedString;
  title: LocalizedString;
  subtitle: LocalizedString;
  dakshinaLabel: LocalizedString;
  dakshinaValue: LocalizedString;
  duration: LocalizedString;
  highlights: LocalizedString[];
  bookButtonText: LocalizedString;
  fullWidth?: boolean;
}

const HAVAN_PACKAGES: HavanPackageItem[] = [
  {
    id: "samanya-havan",
    tag: { hi: "शांति एवं शुभ आरंभ", en: "Peace & Auspicious Start" },
    title: { hi: "सामान्य हवन", en: "Samanya Havan" },
    subtitle: {
      hi: "सुख-शांति, सकारात्मक ऊर्जा एवं माँ की कृपा हेतु",
      en: "For peace, positive energy, and divine blessings",
    },
    dakshinaLabel: { hi: "कुल हवन दक्षिणा", en: "Total Havan Dakshina" },
    dakshinaValue: { hi: "₹2,850", en: "₹2,850" },
    duration: { hi: "लगभग 1 घंटा", en: "Approx. 1 Hour" },
    highlights: [
      {
        hi: "कुल हवन दक्षिणा ₹2,850 (संकल्प एवं सामान्य हवन सहित)",
        en: "Total Havan Dakshina ₹2,850 (including Sankalp & Samanya Havan)",
      },
      {
        hi: "वैदिक मंत्रोच्चार के साथ विधिवत पूजन व आहुति",
        en: "Traditional worship and offerings with Vedic chanting",
      },
    ],
    bookButtonText: {
      hi: "सामान्य हवन — अभी बुक करें",
      en: "Samanya Havan — Book Now",
    },
  },
  {
    id: "vishesh-havan",
    tag: { hi: "कष्ट व बाधा निवारण", en: "Obstacle & Relief" },
    title: { hi: "विशेष हवन", en: "Vishesh Havan" },
    subtitle: {
      hi: "कार्य सिद्धि, उन्नति एवं बाधा निवारण हेतु",
      en: "For task accomplishment, growth, and obstacle removal",
    },
    dakshinaLabel: { hi: "कुल हवन दक्षिणा", en: "Total Havan Dakshina" },
    dakshinaValue: { hi: "₹5,600", en: "₹5,600" },
    duration: { hi: "लगभग 1.5 घंटे", en: "Approx. 1.5 Hours" },
    highlights: [
      {
        hi: "कुल हवन दक्षिणा ₹5,600 (विशेष संकल्प एवं हवन सहित)",
        en: "Total Havan Dakshina ₹5,600 (including special Sankalp & Havan)",
      },
      {
        hi: "शास्त्रानुसार आहुति एवं वैदिक पूजन",
        en: "Vedic offerings and traditional worship",
      },
    ],
    bookButtonText: {
      hi: "विशेष हवन — अभी बुक करें",
      en: "Vishesh Havan — Book Now",
    },
  },
  {
    id: "mahavishesh-41-aushadhi",
    tag: { hi: "41 औषधीय विशेष", en: "41 Medicinal Herbs" },
    featuredBadge: { hi: "विशेष अनुशंसित", en: "Recommended" },
    title: {
      hi: "महाविशेष हवन (41 औषधीय हवन)",
      en: "Mahavishesh Havan (41 Medicinal Herbs)",
    },
    subtitle: {
      hi: "2 घंटे का 41 औषधीय महाविशेष हवन",
      en: "2-hour Mahavishesh Havan with 41 medicinal herbs",
    },
    dakshinaLabel: { hi: "कुल हवन दक्षिणा", en: "Total Havan Dakshina" },
    dakshinaValue: { hi: "₹11,700", en: "₹11,700" },
    duration: { hi: "2 घंटे का विशेष हवन", en: "2 Hours Special Havan" },
    highlights: [
      {
        hi: "2 घंटे 41 औषधीय महाविशेष हवन — कुल दक्षिणा ₹11,700",
        en: "2 Hours 41 Medicinal Herbs Havan — Total Dakshina ₹11,700",
      },
      {
        hi: "सर्वकल्याण, ऐश्वर्य एवं विशेष कृपा हेतु",
        en: "For overall prosperity, well-being, and divine grace",
      },
    ],
    bookButtonText: {
      hi: "महाविशेष हवन (41 औषधीय) — अभी बुक करें",
      en: "Mahavishesh Havan (41 Herbs) — Book Now",
    },
  },
  {
    id: "lal-mirch-tantrokt",
    tag: { hi: "51 जड़ी-बूटी • विशेष तांत्रोक्त हवन", en: "51 Herbs • Special Tantrokt Havan" },
    featuredBadge: { hi: "विशेष अनुशंसित", en: "Recommended" },
    title: {
      hi: "लाल मिर्च तांत्रोक्त हवन",
      en: "Lal Mirch Tantrokt Havan",
    },
    subtitle: {
      hi: "51 जड़ी-बूटी एवं सामान्य हवन सहित विशेष लाल मिर्च तांत्रोक्त हवन",
      en: "Special Lal Mirch Tantrokt Havan with 51 herbs & Samanya Havan",
    },
    dakshinaLabel: { hi: "कुल हवन दक्षिणा", en: "Total Havan Dakshina" },
    dakshinaValue: { hi: "₹11,700", en: "₹11,700" },
    duration: { hi: "लगभग 2 घंटे", en: "Approx. 2 Hours" },
    highlights: [
      {
        hi: "51 जड़ी-बूटी व सामान्य हवन सहित विशेष लाल मिर्च तांत्रोक्त हवन",
        en: "Special Lal Mirch Tantrokt Havan with 51 herbs & Samanya Havan",
      },
      {
        hi: "कुल हवन दक्षिणा ₹11,700",
        en: "Total Havan Dakshina ₹11,700",
      },
    ],
    bookButtonText: {
      hi: "लाल मिर्च तांत्रोक्त हवन — अभी बुक करें",
      en: "Lal Mirch Tantrokt Havan — Book Now",
    },
  },
  {
    id: "lalita-tripursundari-mahavishesh",
    tag: { hi: "108 जड़ी-बूटी युक्त", en: "With 108 Herbs" },
    featuredBadge: { hi: "महाविशेष अनुष्ठान", en: "Grand Ritual" },
    title: {
      hi: "ललिता त्रिपुरसुंदरी महाविशेष हवन",
      en: "Lalita Tripurasundari Mahavishesh Havan",
    },
    subtitle: {
      hi: "108 जड़ी-बूटी के साथ वैदिक महाविशेष हवन",
      en: "Vedic Mahavishesh Havan with 108 sacred herbs",
    },
    dakshinaLabel: { hi: "दक्षिणा एवं विधि", en: "Dakshina & Details" },
    dakshinaValue: {
      hi: "कॉल पर जानकारी लें",
      en: "Enquire on Call",
    },
    duration: { hi: "2 घंटा / ढाई घंटे", en: "2 Hours / 2.5 Hours" },
    highlights: [
      {
        hi: "108 जड़ी-बूटी के साथ वैदिक विधि से सम्पन्न",
        en: "Performed traditionally with 108 sacred herbs",
      },
      {
        hi: "अवधि: 2 घंटा / ढाई घंटे — अन्य हवन से अंतर व विधि जानने हेतु कॉल पर बात करें",
        en: "Duration: 2 to 2.5 Hours — Call to understand full ritual details & differences",
      },
    ],
    bookButtonText: {
      hi: "ललिता त्रिपुरसुंदरी महाविशेष हवन — परामर्श लें",
      en: "Lalita Tripurasundari Havan — Enquire Now",
    },
    fullWidth: true,
  },
];

export function HavanPricingCards() {
  const { locale, t } = useLanguage();
  const whatsappUrl = getWhatsAppBookingUrl(locale);

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {HAVAN_PACKAGES.map((pkg) => (
        <div
          key={pkg.id}
          className={`flex flex-col justify-between rounded-3xl border-2 border-temple-gold bg-temple-card p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-6 ${
            pkg.fullWidth ? "md:col-span-2" : ""
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full border border-temple-gold/80 bg-[#FFF3D1] px-3 py-1 font-hindi text-xs font-bold text-temple-maroon">
                {t(pkg.tag)}
              </span>

              {pkg.featuredBadge && (
                <span className="rounded-full bg-gradient-to-r from-[#E57C0E] to-temple-saffron px-3 py-1 font-hindi text-xs font-bold text-white shadow-2xs">
                  {t(pkg.featuredBadge)}
                </span>
              )}
            </div>

            <h3 className="mt-3 font-hindi text-xl font-bold leading-snug text-temple-maroon sm:text-2xl">
              {t(pkg.title)}
            </h3>
            <p className="mt-1 font-hindi text-xs font-medium text-temple-text/80 sm:text-sm">
              {t(pkg.subtitle)}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-temple-border bg-[#FFF6DC] px-4 py-3">
              <div>
                <p className="text-[11px] font-semibold text-temple-text/75">
                  {t(pkg.dakshinaLabel)}
                </p>
                <p className="mt-0.5 font-hindi text-xl font-bold text-temple-maroon sm:text-2xl">
                  {t(pkg.dakshinaValue)}
                </p>
              </div>

              <div className="text-left sm:text-right">
                <p className="text-[11px] font-semibold text-temple-saffron-dark">
                  🕒 {t({ hi: "अनुमानित समय", en: "Estimated Time" })}
                </p>
                <p className="mt-0.5 font-hindi text-xs font-bold text-temple-maroon sm:text-sm">
                  {t(pkg.duration)}
                </p>
              </div>
            </div>

            <ul className="mt-4 space-y-2 text-xs text-temple-text/90 sm:text-sm">
              {pkg.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-0.5 font-bold text-temple-saffron-dark">
                    ✓
                  </span>
                  <span>{t(item)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-5 space-y-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#E57C0E] via-temple-saffron to-temple-gold px-4 py-3 text-center font-hindi text-xs font-bold text-white shadow-sm transition hover:brightness-95 sm:text-sm"
            >
              <span>🪔</span>
              <span>{t(pkg.bookButtonText)}</span>
            </a>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <a
                href={`tel:${PANDIT_INFO.primaryPhone}`}
                className="flex w-full items-center justify-center gap-1.5 rounded-2xl border-2 border-temple-saffron bg-white px-3 py-2.5 font-hindi text-xs font-bold text-temple-maroon transition hover:bg-temple-surface sm:text-sm"
              >
                <span>📞</span>
                <span>
                  {t({
                    hi: "कॉल पर परामर्श करें",
                    en: "Call for Guidance",
                  })}
                </span>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-1.5 rounded-2xl border border-temple-border bg-white px-3 py-2.5 font-hindi text-xs font-bold text-temple-maroon transition hover:bg-temple-surface sm:text-sm"
              >
                <WhatsAppIcon className="h-4 w-4 text-temple-whatsapp" />
                <span>
                  {t({
                    hi: "WhatsApp परामर्श",
                    en: "WhatsApp Chat",
                  })}
                </span>
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}